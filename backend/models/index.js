const { Sequelize } = require('sequelize')
const config = require('../config/database')

const env = process.env.NODE_ENV || 'development'
const dbConfig = config[env]

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
  }
)

const User = require('./User')(sequelize)
const Deprivation = require('./Deprivation')(sequelize)
const AirQuality = require('./AirQuality')(sequelize)
const GPPractice = require('./GPPractice')(sequelize)

module.exports = {
  sequelize,
  User,
  Deprivation,
  AirQuality,
  GPPractice,
}
