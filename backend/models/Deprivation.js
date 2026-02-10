const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const Deprivation = sequelize.define('Deprivation', {
    lsoaCode: {
      type: DataTypes.STRING,
      primaryKey: true,
      field: 'lsoa_code',
    },
    lsoaName: {
      type: DataTypes.STRING,
      field: 'lsoa_name',
    },
    localAuthorityCode: {
      type: DataTypes.STRING,
      field: 'la_code',
    },
    localAuthorityName: {
      type: DataTypes.STRING,
      field: 'la_name',
    },
    imdScore: {
      type: DataTypes.FLOAT,
      field: 'imd_score',
    },
    imdRank: {
      type: DataTypes.INTEGER,
      field: 'imd_rank',
    },
    imdDecile: {
      type: DataTypes.INTEGER,
      field: 'imd_decile',
    },
    incomeScore: {
      type: DataTypes.FLOAT,
      field: 'income_score',
    },
    employmentScore: {
      type: DataTypes.FLOAT,
      field: 'employment_score',
    },
    healthScore: {
      type: DataTypes.FLOAT,
      field: 'health_score',
    },
    crimeScore: {
      type: DataTypes.FLOAT,
      field: 'crime_score',
    },
    livingEnvironmentScore: {
      type: DataTypes.FLOAT,
      field: 'living_environment_score',
    },
    totalPopulation: {
      type: DataTypes.INTEGER,
      field: 'total_population',
    },
  }, {
    tableName: 'deprivation',
    timestamps: false,
  })

  return Deprivation
}
