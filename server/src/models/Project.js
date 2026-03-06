module.exports = (sequelize, DataTypes) => {
  const Project = sequelize.define('Project', {

    title: DataTypes.STRING,

    thumbnail: DataTypes.STRING,

    pictures: DataTypes.TEXT,

    content: DataTypes.TEXT,

    category: DataTypes.STRING,

    status: DataTypes.STRING

  })

  return Project
}