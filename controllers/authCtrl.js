const { User, Profile } = require("../models");
const bcrypt = require("bcryptjs");

class AuthCtrl {

    // ==========================
    // LOGIN PAGE
    // ==========================
    static async authentikasi(req, res) {
        try {
            res.render("landingPage");
        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

    // ==========================
    // TEACHER LOGIN
    // ==========================
    static async getTeacherLogin(req, res) {
        try {

            const { error } = req.query;

            res.render("teacherLog", { error });

        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

    static async postTeacherLogin(req, res) {
        try {

            const { email, password } = req.body;

            // Validasi input
            if (!email && !password) {
                throw new Error("Email and Password are required");
            }

            if (!email) {
                throw new Error("Email is required");
            }

            if (!password) {
                throw new Error("Password is required");
            }

            const teacher = await User.findOne({
                where: {
                    email,
                    role: "teacher"
                }
            });

            if (!teacher) {
                throw new Error("Teacher account not found");
            }

            const validPassword = bcrypt.compareSync(password, teacher.password);

            if (!validPassword) {
                throw new Error("Invalid email or password");
            }

            req.session.userId = teacher.id;
            req.session.role = teacher.role;

            res.redirect("/teacher");

        } catch (error) {

            res.render("teacherLog", {
                error: error.message
            });

        }
    }

    static async getStudentLogin(req, res) {
        try {

            const { error } = req.query;

            res.render("studentLog", { error });

        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

    static async postStudentLogin(req, res) {
        try {

            const { email, password } = req.body;

            if (!email && !password) {
                throw new Error("Email and Password are required");
            }

            if (!email) {
                throw new Error("Email is required");
            }

            if (!password) {
                throw new Error("Password is required");
            }

            const student = await User.findOne({
                where: {
                    email,
                    role: "student"
                }
            });

            if (!student) {
                throw new Error("Student account not found");
            }

            const validPassword = bcrypt.compareSync(
                password,
                student.password
            );

            if (!validPassword) {
                throw new Error("Invalid email or password");
            }

            req.session.userId = student.id;
            req.session.role = student.role;

            res.redirect("/student");

        } catch (error) {

            res.render("studentLog", {
                error: error.message
            });

        }
    }

    static async getRegistStudent(req, res) {
        try {

            const { error } = req.query;

            res.render("register", { error });

        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

    static async postRegistStudent(req, res) {
        try {
            const {
                fullName,
                username,
                email,
                password,
                confirmPassword
            } = req.body;

            if (password !== confirmPassword) {
                throw new Error("Password and Confirm Password must be the same");
            }

            const student = await User.create({
                username,
                email,
                password,
                role: "student",
                isActive: true
            });

            await Profile.create({
                UserId: student.id,
                fullName
            });

            res.redirect("/login/student");

        } catch (error) {

            if (
                error.name === "SequelizeValidationError" ||
                error.name === "SequelizeUniqueConstraintError"
            ) {

                const errors = error.errors.map(el => el.message);

                return res.render("register", {
                    error: errors.join(",")
                });
            }

            return res.render("register", {
                error: error.message
            });

        }
    }

    static async logout(req, res) {
        try {

            req.session.destroy((err) => {

                if (err) {
                    return res.send(err);
                }

                res.clearCookie("connect.sid");

                res.redirect("/login");
            });

        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

}

module.exports = AuthCtrl;