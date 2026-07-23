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

    get displayName() {
        return `${this.role.charAt(0).toUpperCase() + this.role.slice(1)} ${this.username}`;
    }
  }
  User.init({
    email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: {
      msg: "Email already exists"
    },
    validate: {
      notNull: {
        msg: "Email is required"
      },
      notEmpty: {
        msg: "Email is required"
      },
      isEmail: {
        msg: "Invalid email format"
      },
      isStudentEmail(value) {
        if (this.role === "student" && !value.endsWith("@student.com")) {
          throw new Error("Student email must end with @student.com");
        }
      },
      isTeacherEmail(value) {
        if (this.role === "teacher" && !value.endsWith("@teacher.com")) {
          throw new Error("Teacher email must end with @teacher.com");
        }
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
      allowNull: false,
      validate: {
        notNull: {
          msg: "Role is required"
        },
        isIn: {
          args: [["teacher", "student"]],
          msg: "Invalid role"
        }
      }
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
            msg: "Username already exists"
        },
        validate: {
            notNull: {
                msg: "Username is required"
            },
            notEmpty: {
                msg: "Username is required"
            }
        }
    }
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