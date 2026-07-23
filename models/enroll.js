'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Enroll extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Enroll.belongsTo(models.User, {
        foreignKey: "StudentId"
      });

      Enroll.belongsTo(models.Course, {
        foreignKey: "CourseId"
      });

      Enroll.hasOne(models.ReportCard, {
        foreignKey: "EnrollmentId"
      });
    }
  }
  Enroll.init({
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
    },
    StudentId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    CourseId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Enroll',
  });
  return Enroll;
};