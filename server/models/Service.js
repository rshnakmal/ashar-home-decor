import { DataTypes } from 'sequelize'
import sequelize from '../db.js'

const Service = sequelize.define('Service', {
  title:       { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  icon:        { type: DataTypes.STRING, defaultValue: 'design_services' },
  imageUrl:    { type: DataTypes.STRING, allowNull: true },
  sortOrder:   { type: DataTypes.INTEGER, defaultValue: 0 },
  isActive:    { type: DataTypes.BOOLEAN, defaultValue: true },
})

export default Service
