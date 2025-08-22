import { DataTypes } from 'sequelize'
import { sequelize } from '../db/mysql.db.js'

export const CmsPost = sequelize.define('cms_posts', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false
  }
})
