const sequelize = require('../config/database');
const User = require('./User');
const Professional = require('./Professional');
const Scope = require('./Scope');
const ProjectScope = require('./ProjectScope');
const AccessUsers = require('./AccessUsers');
const Lead = require('./Lead');
const Room = require('./Room');
const ProjectRoom = require('./projectRoomModel');
const Project = require('./Project');
const DesignImage = require('./DesignImage');
const Article = require('./Article');
const Review = require('./Review');
const Message = require('./Message');
const ShowcaseProject = require('./ShowcaseProject');
const Elements = require('./elementsModel');
const Stage = require('./stageModel');
const Task = require('./taskModel');
const Material = require('./materialModel');
const TaskCost = require('./taskCostModel');
const Labour = require('./labourModel');

// Define associations
User.hasMany(Review, { foreignKey: 'user_id', as: 'reviews' });
Review.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

Professional.hasMany(Review, { foreignKey: 'professional_id', as: 'reviews' });
Review.belongsTo(Professional, { foreignKey: 'professional_id', as: 'professional' });

Professional.hasMany(DesignImage, { foreignKey: 'professional_id', as: 'designImages' });
DesignImage.belongsTo(Professional, { foreignKey: 'professional_id', as: 'professional' });

// Showcase projects associations
ShowcaseProject.belongsTo(Project, { foreignKey: 'project_id', as: 'project' });
Project.hasMany(ShowcaseProject, { foreignKey: 'project_id', as: 'showcases' });

// Project-Scope many-to-many association
Project.belongsToMany(Scope, {
  through: { model: ProjectScope, unique: false },
  foreignKey: "projectId",
  onDelete: "CASCADE",
});
Scope.belongsToMany(Project, {
  through: { model: ProjectScope, unique: false },
  foreignKey: "scopeId",
  onDelete: "CASCADE",
});

// Project-User access many-to-many association
Project.belongsToMany(User, {
  through: { model: AccessUsers, unique: false },
  foreignKey: "projectId",
  targetKey: "email",
  onDelete: "CASCADE",
  as: "accessUsers",
});
User.belongsToMany(Project, {
  through: { model: AccessUsers, unique: false },
  foreignKey: "userEmail",
  sourceKey: "email",
  onDelete: "CASCADE",
  as: "accessUsers",
});

// Project owner/creator associations
User.hasMany(Project, {
  foreignKey: "createdFrom",
  sourceKey: "email",
  onDelete: "CASCADE",
  as: "owner",
});
Project.belongsTo(User, {
  foreignKey: "createdFrom",
  targetKey: "email",
  as: "owner",
});

// Project-Lead associations
Lead.hasMany(Project, {
  foreignKey: "createdFor",
  sourceKey: "email",
  onDelete: "CASCADE",
  as: "client",
});
Project.belongsTo(Lead, {
  foreignKey: "createdFor",
  targetKey: "email",
  as: "client",
});

// Lead-User associations
Lead.belongsTo(User, {
  foreignKey: "manager",
  targetKey: "email",
  as: "managerDetails",
});
User.hasMany(Lead, {
  foreignKey: "manager",
  sourceKey: "email",
  as: "managedLeads",
});
Lead.belongsTo(User, {
  foreignKey: "primaryContact",
  targetKey: "email",
  as: "primaryContactDetails",
});
User.hasMany(Lead, {
  foreignKey: "primaryContact",
  sourceKey: "email",
  as: "primaryContactLeads",
});

// Room-Project associations are defined in projectRoomModel.js

// Export models and sequelize instance
module.exports = {
  sequelize,
  User,
  Professional,
  Scope,
  ProjectScope,
  AccessUsers,
  Lead,
  Room,
  ProjectRoom,
  Project,
  DesignImage,
  Article,
  Review,
  Message,
  ShowcaseProject,
  Elements,
  Stage,
  Task,
  Material,
  TaskCost,
  Labour
};
