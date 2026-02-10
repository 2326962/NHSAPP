const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const AirQuality = sequelize.define('AirQuality', {
    laCode: {
      type: DataTypes.STRING,
      primaryKey: true,
      field: 'la_code',
    },
    localAuthority: {
      type: DataTypes.STRING,
      field: 'local_authority',
    },
    pm25Total: {
      type: DataTypes.FLOAT,
      field: 'pm25_total',
    },
    pm25Anthropogenic: {
      type: DataTypes.FLOAT,
      field: 'pm25_anthropogenic',
    },
  }, {
    tableName: 'air_quality',
    timestamps: false,
  })

  return AirQuality
}
