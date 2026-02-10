require('dotenv').config()
const fs = require('fs')
const path = require('path')
const { sequelize, Deprivation, AirQuality, GPPractice } = require('../models')

// London borough LA codes (E09 prefix)
const LONDON_LA_CODES = new Set()

// London postcode prefixes for GP filtering
const LONDON_PREFIXES = [
  'E', 'EC', 'N', 'NW', 'SE', 'SW', 'W', 'WC',
  'BR', 'CR', 'DA', 'EN', 'HA', 'IG', 'KT', 'RM',
  'SM', 'TW', 'UB', 'WD',
]

function isLondonPostcode(postcode) {
  const clean = postcode.replace(/\s+/g, '').toUpperCase()
  return LONDON_PREFIXES.some((p) => clean.startsWith(p))
}

function parseCSVLine(line) {
  const result = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }
  result.push(current.trim())
  return result
}

async function seedDeprivation() {
  console.log('Loading IMD deprivation data (London only)...')
  const filePath = path.join(__dirname, '..', 'data', 'imd2019.csv')
  const content = fs.readFileSync(filePath, 'utf-8')
  const lines = content.split('\n').filter((l) => l.trim())

  // Skip header
  const records = []
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i])
    const laCode = cols[2]

    // Filter for London boroughs (E09 prefix)
    if (!laCode || !laCode.startsWith('E09')) continue

    LONDON_LA_CODES.add(laCode)

    records.push({
      lsoaCode: cols[0],
      lsoaName: cols[1],
      localAuthorityCode: laCode,
      localAuthorityName: cols[3],
      imdScore: parseFloat(cols[4]) || 0,
      imdRank: parseInt(cols[5]) || 0,
      imdDecile: parseInt(cols[6]) || 0,
      incomeScore: parseFloat(cols[7]) || 0,
      employmentScore: parseFloat(cols[10]) || 0,
      healthScore: parseFloat(cols[16]) || 0,
      crimeScore: parseFloat(cols[19]) || 0,
      livingEnvironmentScore: parseFloat(cols[25]) || 0,
      totalPopulation: parseInt(cols[49]) || 0,
    })
  }

  await Deprivation.bulkCreate(records, { ignoreDuplicates: true })
  console.log(`  Loaded ${records.length} London LSOAs`)
}

async function seedAirQuality() {
  console.log('Loading air quality data (London boroughs)...')
  const filePath = path.join(__dirname, '..', 'data', 'air-quality-borough-pm25.csv')
  const content = fs.readFileSync(filePath, 'utf-8')
  const lines = content.split('\n').filter((l) => l.trim())

  // Skip first 3 header rows (metadata + actual header on row 3)
  const records = []
  for (let i = 3; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i])
    const laCode = cols[0]

    // Filter for London boroughs
    if (!laCode || !laCode.startsWith('E09')) continue

    records.push({
      laCode: laCode,
      localAuthority: cols[4] || cols[3],
      pm25Total: parseFloat(cols[1]) || 0,
      pm25Anthropogenic: parseFloat(cols[3]) || 0,
    })
  }

  await AirQuality.bulkCreate(records, { ignoreDuplicates: true })
  console.log(`  Loaded ${records.length} London borough air quality records`)
}

async function seedGPPractices() {
  console.log('Loading GP practices (London, active only)...')
  const filePath = path.join(__dirname, '..', 'data', 'gp-practices.csv')
  const content = fs.readFileSync(filePath, 'utf-8')
  const lines = content.split('\n').filter((l) => l.trim())

  const records = []
  for (let i = 0; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i])

    const status = cols[12]
    const postcode = cols[9]

    // Only active GP practices in London
    if (status !== 'ACTIVE') continue
    if (!postcode || !isLondonPostcode(postcode)) continue

    records.push({
      code: cols[0],
      name: cols[1],
      addressLine1: [cols[4], cols[5]].filter(Boolean).join(', '),
      addressLine2: cols[6] || '',
      city: cols[7] || '',
      postcode: postcode,
      phone: cols[17] || '',
      status: status,
    })
  }

  await GPPractice.bulkCreate(records, { ignoreDuplicates: true })
  console.log(`  Loaded ${records.length} London GP practices`)
}

async function seed() {
  try {
    await sequelize.authenticate()
    console.log('Database connected.\n')

    // Create tables
    await sequelize.sync({ force: true })
    console.log('Tables created.\n')

    await seedDeprivation()
    await seedAirQuality()
    await seedGPPractices()

    console.log('\nSeeding complete!')
    process.exit(0)
  } catch (error) {
    console.error('Seeding failed:', error.message)
    process.exit(1)
  }
}

seed()
