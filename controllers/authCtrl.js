const {Op} = require("sequelize");
const {} = require('../models')
const bcrypt = require('bcryptjs');

class AuthCtrl{
    
    static async home(req, res){
        try {
            res.send("masuk")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async authentikasi(req, res){
        try {
            res.send("masuk")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async getTeacherLogin(req, res){
        try {
            res.send("masuk")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async postTeacherLogin(req, res){
        try {
            res.send("masuk")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async getStudentLogin(req, res){
        try {
            res.send("masuk")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async postStudentLogin(req, res){
        try {
            res.send("masuk")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async getRegistStudent(req, res){
        try {
            res.send("masuk")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async postRegistStudent(req, res){
        try {
            res.send("masuk")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async logout(req, res){
        try {
            res.send("masuk")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

}

module.exports = AuthCtrl