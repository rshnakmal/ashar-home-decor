import { DataTypes } from 'sequelize'
import sequelize from '../db.js'

const PortfolioItem = sequelize.define(
  'PortfolioItem',
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING(200), allowNull: false },
    category: {
      type: DataTypes.ENUM('wallpapers', 'signboards', 'office', 'shop', 'ceiling', 'vehicle'),
      allowNull: false,
    },
    label: { type: DataTypes.STRING(100), allowNull: false },
    imageUrl: { type: DataTypes.STRING(500), allowNull: false },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  { tableName: 'portfolio_items', timestamps: true }
)

export default PortfolioItem
