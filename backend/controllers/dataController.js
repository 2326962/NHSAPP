const { Deprivation, AirQuality, GPPractice } = require('../models')
const { Op, fn, col } = require('sequelize')

// Fetch postcode info from postcodes.io (free, no key needed)
async function lookupPostcode(postcode) {
  const res = await fetch(
    `https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`
  )
  const data = await res.json()
  if (data.status !== 200 || !data.result) return null
  return data.result
}

// Classify PM2.5 levels using WHO guidelines
function classifyAirQuality(pm25) {
  if (pm25 <= 5) return { label: 'Good', level: 'good' }
  if (pm25 <= 10) return { label: 'Moderate', level: 'moderate' }
  return { label: 'Poor', level: 'poor' }
}

// Classify IMD decile into traffic-light
function classifyDeprivation(decile) {
  if (decile <= 3) return { label: 'High Deprivation', level: 'poor' }
  if (decile <= 7) return { label: 'Moderate Deprivation', level: 'moderate' }
  return { label: 'Low Deprivation', level: 'good' }
}

exports.getHealthSummary = async (req, res) => {
  try {
    const { postcode } = req.query
    if (!postcode) {
      return res.status(400).json({ message: 'Postcode is required' })
    }

    // 1. Lookup postcode to get LSOA and borough
    const postcodeData = await lookupPostcode(postcode)
    if (!postcodeData) {
      return res.status(404).json({ message: 'Postcode not found' })
    }

    const lsoaCode = postcodeData.codes?.lsoa
    const laCode = postcodeData.codes?.admin_district

    // 2. Get deprivation data for this LSOA
    //    postcodes.io returns 2021 LSOA codes, but IMD 2019 uses 2011 LSOA codes.
    //    If exact match fails, fall back to borough-level average.
    let deprivationInfo = { label: 'No data', level: 'moderate', decile: null, score: null }
    if (lsoaCode) {
      const dep = await Deprivation.findByPk(lsoaCode)
      if (dep) {
        const classified = classifyDeprivation(dep.imdDecile)
        deprivationInfo = {
          ...classified,
          decile: dep.imdDecile,
          score: dep.imdScore,
          rank: dep.imdRank,
        }
      } else if (laCode) {
        // Fallback: average IMD across all LSOAs in this borough
        const boroughAvg = await Deprivation.findOne({
          attributes: [
            [fn('ROUND', fn('AVG', col('imd_decile'))), 'avgDecile'],
            [fn('AVG', col('imd_score')), 'avgScore'],
          ],
          where: { localAuthorityCode: laCode },
          raw: true,
        })
        if (boroughAvg && boroughAvg.avgDecile) {
          const classified = classifyDeprivation(Number(boroughAvg.avgDecile))
          deprivationInfo = {
            ...classified,
            decile: Number(boroughAvg.avgDecile),
            score: Math.round(Number(boroughAvg.avgScore) * 10) / 10,
            rank: null,
          }
        }
      }
    }

    // 3. Get air quality for this borough
    let airQualityInfo = { label: 'No data', level: 'moderate', pm25: null }
    if (laCode) {
      const aq = await AirQuality.findByPk(laCode)
      if (aq) {
        const classified = classifyAirQuality(aq.pm25Total)
        airQualityInfo = {
          ...classified,
          pm25: aq.pm25Total,
          borough: aq.localAuthority,
        }
      }
    }

    // 4. Find nearby GP practices (same postcode prefix area)
    const postcodePrefix = postcode.trim().split(' ')[0].toUpperCase()
    const nearbyGPs = await GPPractice.findAll({
      where: {
        postcode: { [Op.like]: `${postcodePrefix}%` },
        status: 'ACTIVE',
      },
      limit: 5,
      order: [['name', 'ASC']],
    })

    const nearbyCount = await GPPractice.count({
      where: {
        postcode: { [Op.like]: `${postcodePrefix}%` },
        status: 'ACTIVE',
      },
    })

    res.json({
      postcode: postcode.toUpperCase(),
      borough: postcodeData.admin_district || 'Unknown',
      lsoa: postcodeData.lsoa || 'Unknown',
      latitude: postcodeData.latitude,
      longitude: postcodeData.longitude,
      airQuality: airQualityInfo.label,
      airQualityLevel: airQualityInfo.level,
      airQualityPM25: airQualityInfo.pm25,
      deprivation: deprivationInfo.label,
      deprivationLevel: deprivationInfo.level,
      deprivationDecile: deprivationInfo.decile,
      deprivationScore: deprivationInfo.score,
      nearbyServices: `${nearbyCount} GP practices nearby`,
      nearbyServicesLevel: nearbyCount >= 5 ? 'good' : nearbyCount >= 2 ? 'moderate' : 'poor',
      services: nearbyGPs.map((gp) => ({
        code: gp.code,
        name: gp.name,
        address: [gp.addressLine1, gp.addressLine2, gp.city].filter(Boolean).join(', '),
        postcode: gp.postcode,
        phone: gp.phone,
      })),
    })
  } catch (error) {
    console.error('Health summary error:', error.message)
    res.status(500).json({ message: 'Failed to fetch health summary' })
  }
}

exports.getNearbyServices = async (req, res) => {
  try {
    const { postcode } = req.query
    if (!postcode) {
      return res.status(400).json({ message: 'Postcode is required' })
    }

    const postcodePrefix = postcode.trim().split(' ')[0].toUpperCase()

    const services = await GPPractice.findAll({
      where: {
        postcode: { [Op.like]: `${postcodePrefix}%` },
        status: 'ACTIVE',
      },
      limit: 5,
      order: [['name', 'ASC']],
    })

    res.json({
      postcode: postcode.toUpperCase(),
      count: services.length,
      services: services.map((gp) => ({
        code: gp.code,
        name: gp.name,
        address: [gp.addressLine1, gp.addressLine2, gp.city].filter(Boolean).join(', '),
        postcode: gp.postcode,
        phone: gp.phone,
      })),
    })
  } catch (error) {
    console.error('Nearby services error:', error.message)
    res.status(500).json({ message: 'Failed to fetch nearby services' })
  }
}
