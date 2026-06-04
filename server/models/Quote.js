import { DataTypes } from 'sequelize'
import sequelize from '../db.js'

const Quote = sequelize.define(
  'Quote',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    service: {
      type: DataTypes.ENUM(
        '3d-wallpapers',
        'led-sign-boards',
        'wall-branding',
        'ceiling-designs',
        'vehicle-branding',
        'other'
      ),
      defaultValue: 'other',
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('new', 'contacted', 'quoted', 'completed'),
      defaultValue: 'new',
    },
  },
  {
    tableName: 'quotes',
    timestamps: true,
  }
)

export default Quote
