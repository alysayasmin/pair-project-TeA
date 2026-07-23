'use strict';
const {
  Model,Op
} = require('sequelize');
// const {op} = require('sequelize')
module.exports = (sequelize, DataTypes) => {
  class Course extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Course.belongsTo(models.User, {
        foreignKey: "TeacherId"
      });

      Course.belongsToMany(models.User, {
        through: models.Enroll,
        foreignKey: "CourseId",
        otherKey: "StudentId"
      });

      Course.hasMany(models.Enroll, {
        foreignKey: "CourseId"
      });
    }

    static async getAllCourseByTeacher(teacherId, search) {
      const option = {
        where: {
          TeacherId: teacherId
        },
        include: [
          {
            association: "Enrolls"
          }
        ]
      };

      if (search) {
        option.where.courseName = {
          [Op.iLike]: `%${search}%`
        };
      }

      return await Course.findAll(option);
    }
  }
  Course.init({
    TeacherId: {
      type: DataTypes.INTEGER,
      allowNull: false,

    },
    courseName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Masukkan nama mata pelajaran"
        },
        notEmpty: {
          msg: "Masukkan nama mata pelajaran"
        }
      }
    }
  }, {
    sequelize,
    modelName: 'Course',
  });
  return Course;
};