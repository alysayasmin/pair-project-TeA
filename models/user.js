'use strict';
const {
  Model
} = require('sequelize');
const bcrypt = require("bcryptjs");

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      User.hasOne(models.Profile, {
        foreignKey: "UserId"
      });

      User.hasMany(models.Course, {
        foreignKey: "TeacherId"
      });

      User.belongsToMany(models.Course, {
        through: models.Enroll,
        foreignKey: "StudentId",
        otherKey: "CourseId"
      });
    }
  }
  User.init({
    email: {
      type:DataTypes.STRING,
      allowNull:false,
      validate: {
        notNull: {
          msg: "Email is required"
        },
        notEmpty: {
          msg: "Email is required"
        },
        isEmail: {
          msg: "Invalid email format"
        }
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Password is required"
        },
        notEmpty: {
          msg: "Password is required"
        }
      }
    },
    role: {
      type: DataTypes.STRING,
      validate: {
        isIn: {
          args: [["teacher", "student"]],
          msg: "Invalid role"
        }
      }
    },
    isActive: DataTypes.BOOLEAN,
    username: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
    hooks: {
      beforeCreate(user) {
        user.password = bcrypt.hashSync(user.password, 10);
      }
    }
  });
  return User;
};