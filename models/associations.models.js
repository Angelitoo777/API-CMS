import { User, Roles } from './user.model.js'
import { CmsPost } from './cms.models.js'

User.belongsToMany(Roles, {
  through: 'users_roles',
  foreignKey: 'users_id',
  otherKey: 'roles_id',
  as: 'roles'
})

Roles.belongsToMany(User, {
  through: 'users_roles',
  foreignKey: 'roles_id',
  otherKey: 'users_id',
  as: 'users'
})

User.hasMany(CmsPost, {
  foreignKey: 'authorId'
})

CmsPost.belongsTo(User, {
  foreignKey: 'authorId'
})

export { User, Roles, CmsPost }
