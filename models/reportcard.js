'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ReportCard extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      ReportCard.belongsTo(models.Enroll, {
        foreignKey: "EnrollmentId"
      });
    }

    generateGrade() {
      if (this.score >= 90) {
        return "A";
      }

      if (this.score >= 80) {
        return "B";
      }

      if (this.score >= 70) {
        return "C";
      }

      if (this.score >= 60) {
        return "D";
      }

      return "E";
    }
  }
  ReportCard.init({
    EnrollmentId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    score: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Score is required"
        },
        notEmpty: {
          msg: "Score is required"
        },
        min: {
          args: [0],
          msg: "Score must be at least 0"
        },
        max: {
          args: [100],
          msg: "Score cannot exceed 100"
        }
      }
    },
    grade: {
      type: DataTypes.STRING,
      allowNull: false
    },
    semester: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Semester is required"
        },
        notEmpty: {
          msg: "Semester is required"
        }
      }
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notNull: {
          msg: "Notes is required"
        },
        notEmpty: {
          msg: "Notes is required"
        }
      }
    }
  }, {
    sequelize,
    modelName: 'ReportCard',
  });
  return ReportCard;
};