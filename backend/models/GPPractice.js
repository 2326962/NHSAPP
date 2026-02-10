const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
  const GPPractice = sequelize.define('GPPractice', {
    code: {
      type: DataTypes.STRING,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
    },
    addressLine1: {
      type: DataTypes.STRING,
      field: 'address_line1',
    },
    addressLine2: {
      type: DataTypes.STRING,
      field: 'address_line2',
    },
    city: {
      type: DataTypes.STRING,
    },
    postcode: {
      type: DataTypes.STRING,
    },
    phone: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.STRING,
    },
  }, {
    tableName: 'gp_practices',
    timestamps: false,
  })

  return GPPractice
}
