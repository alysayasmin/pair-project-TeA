const { User, Course, Enroll, ReportCard } = require("../models");
const { Op } = require('sequelize')

class Teacher {

    static async teacherDashboard(req, res) {
        try {
            const { search, message } = req.query;
            const teacher = await User.findByPk(req.session.userId);
            const courses = await Course.getAllCourseByTeacher(req.session.userId, search);

            res.render("dashguru", { teacher, courses, search, message });
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async getCourse(req, res) {
        try {
            const { error } = req.query;
            res.render("addCourse", { error });
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async saveCourse(req, res) {
        try {
            const { courseName } = req.body;
            await Course.create({
                TeacherId: req.session.userId,
                courseName
            });

            res.redirect("/teacher");
        } catch (error) {
            if (error.name === "SequelizeValidationError") {
                const errors = error.errors.map(el => el.message);
                return res.redirect(`/teacher/course/add?error=${errors.join(",")}`);
            }

            console.log(error);
            res.send(error);
        }
    }

    static async courseDetail(req, res) {
        try {
            // console.log(req.params);
            const { id } = req.params;
            const course = await Course.findByPk(id, {
                include: [
                    {
                        model: Enroll,
                        attributes: [
                            "id",
                            "StudentId",
                            "CourseId"
                        ],
                        include: [
                            User
                        ]
                    }
                ]
            });
            res.render("detailCourse", { course });
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async formEditCourse(req, res) {
        try {
            const { id } = req.params;
            const { error } = req.query;
            const course = await Course.findByPk(id);
            res.render("editCourse", { course, error });
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async updateCourse(req, res) {
        try {
            const { id } = req.params;
            const { courseName } = req.body;
            await Course.update(
                {
                    courseName
                },
                {
                    where: {
                        id
                    }
                }
            );
            res.redirect("/teacher");
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async deleteCourse(req, res) {
        try {
            const { id } = req.params;
            const course = await Course.findByPk(id);
            if (!course) {
                return res.redirect("/teacher");
            }
            const message = `Course ${course.courseName} has been deleted`;
            await course.destroy();
            res.redirect(`/teacher?message=${encodeURIComponent(message)}`);
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async formInputReport(req, res) {
        try {
            // console.log("PARAMS:", req.params);


            const { id } = req.params;
            const { error } = req.query;

            

            const enroll = await Enroll.findOne({
                where: {
                    id: req.params.id
                },
                attributes: [
                    "id",
                    "StudentId",
                    "CourseId",
                    "createdAt",
                    "updatedAt"
                ],
                include: [
                    User,
                    Course
                ]
            });

            res.render("formreport", {
                enroll,
                enrollId: req.params.id,
                error
            });
        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

    static async saveReport(req, res) {
        try {
            // console.log(req.body);

            const { score, semester, notes } = req.body;

            // console.log(Object.keys(Enroll.rawAttributes));

            const enroll = await Enroll.findOne({
                where: {
                    id: req.params.id
                }
            });

            if (!enroll) {
                return res.send("Enrollment tidak ditemukan");
            }

            // console.log("Enroll:", enroll);
            // console.log("Enroll ID:", enroll.id);

            const report = ReportCard.build({
                EnrollmentId: enroll.dataValues.id,
                score,
                semester,
                notes
            });

            report.grade = report.generateGrade();

            // console.log("REPORT:", report.toJSON());

            // console.log(report.toJSON());
            // return res.send(report.toJSON());

            await report.save();

            res.redirect(`/teacher/courses/${enroll.CourseId}`);

        } catch (error) {

            if (error.name === "SequelizeValidationError") {

                const errors = error.errors.map(el => el.message);

                return res.redirect(
                    `/teacher/courses/${req.params.id}/report?error=${errors.join(",")}`
                );

            }

            console.log(error);
            res.send(error);

        }
    }

}

module.exports = Teacher