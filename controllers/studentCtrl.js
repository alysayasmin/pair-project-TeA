const { User, Course, Enroll, ReportCard } = require("../models");
const { Op } = require("sequelize");
const { generateOverallGrade,calculateAverage } = require("../helpers/helper");
const PDFDocument = require("pdfkit");

class Student {

    static async studentDashboard(req, res) {
        try {
            // console.log(req.session);
            // console.log(req.session.userId);
            const { search, message } = req.query;
            const student = await User.findByPk(req.session.userId);
            const option = {
                include: [
                    {
                        model: User,
                        attributes: ["id", "username"],
                        where: {
                            role: "teacher"
                        }
                    }
                ]
            };

            if (search) {
                option.where = {
                    courseName: {
                        [Op.iLike]: `%${search}%`
                    }
                };
            }

            const courses = await Course.findAll(option);
            // res.send({student})
            // console.log();
            res.render("dashmurid", {
                student,
                courses,
                search,
                active: "dashboard",
                message
            });

        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

    static async course(req, res) {
        try {

            const student = await User.findByPk(req.session.userId);

            const enrolls = await Enroll.findAll({
                where: {
                    StudentId: req.session.userId
                },
                include: [
                    {
                        model: Course,
                        include: [
                            {
                                model: User,
                                attributes: ["username"]
                            }
                        ]
                    },
                    {
                        model: ReportCard
                    }
                ]
            });

            res.render("courseList", {
                student,
                enrolls
            });

        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

    static async postEnroll(req, res) {
        try {
            await Enroll.create({
                StudentId: req.session.userId,
                CourseId: req.params.id
            });

            res.redirect("/student");
        } catch (error) {
            if (error.name === "SequelizeUniqueConstraintError") {
                return res.redirect(
                    `/student?message=${encodeURIComponent("You have already enrolled in this course.")}`
                );
            }

            console.log(error);
            res.send(error);
        }
    }

    static async reportCard(req, res) {
        try {

            const student = await User.findByPk(req.session.userId);

            const enroll = await Enroll.findOne({
                where: {
                    id: req.params.id,
                    StudentId: req.session.userId
                },
                include: [
                    {
                        model: Course,
                        include: [
                            {
                                model: User,
                                attributes: ["username"]
                            }
                        ]
                    },
                    {
                        model: ReportCard
                    }
                ]
            });

            if (!enroll) {
                return res.redirect("/student/courses");
            }

            if (!enroll.ReportCard) {
                return res.redirect(
                    "/student/courses?message=" +
                    encodeURIComponent("Report card is not available yet.")
                );
            }

            res.render("reportCard", {
                student,
                enroll,
                active: "courses"
            });

        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

    static async transcript(req, res) {
        try {
            const student = await User.findByPk(req.session.userId);
            const enrolls = await Enroll.findAll({
                where: {
                    StudentId: req.session.userId
                },
                include: [
                    {
                        model: Course,
                        include: [
                            {
                                model: User,
                                attributes: ["username"]
                            }
                        ]
                    },
                    {
                        model: ReportCard
                    }
                ]
            });


            const reports = enrolls.filter(enroll => enroll.ReportCard);

            const average = calculateAverage(reports);

            const overallGrades = reports.length
                ? generateOverallGrade(average)
                : "-";

            if (!reports.length) {
                return res.redirect(
                    "/student/courses?message=" +
                    encodeURIComponent("Your transcript is not available yet.")
                );
            }

            res.render("transcript", {
                student,
                reports,
                average,
                overallGrades,
                active: "transcript"
            });

        } catch (error) {
            console.log(error);
            res.send(error);
        }
    }

    static async downloadPDF(req, res) {
        try {

            const student = await User.findByPk(req.session.userId);

            const enrolls = await Enroll.findAll({
                where: {
                    StudentId: req.session.userId
                },
                include: [
                    {
                        model: Course,
                        include: [
                            {
                                model: User,
                                attributes: ["username"]
                            }
                        ]
                    },
                    {
                        model: ReportCard
                    }
                ]
            });

            const reports = enrolls.filter(el => el.ReportCard);

            const average = calculateAverage(reports);

            const overallGrade = generateOverallGrade(average);

            const doc = new PDFDocument({
                margin: 50
            });

            res.setHeader(
                "Content-Type",
                "application/pdf"
            );

            res.setHeader(
                "Content-Disposition",
                `attachment; filename=Transcript-${student.username}.pdf`
            );

            doc.pipe(res);

            // ===========================
            // HEADER
            // ===========================

            doc
                .fontSize(24)
                .text("TeA Academic Transcript", {
                    align: "center"
                });

            doc.moveDown();

            doc.fontSize(12);

            doc.text(`Student : ${student.username}`);
            doc.text(`Generated : ${new Date().toLocaleDateString()}`);

            doc.moveDown();

            doc.text("==============================================");

            doc.moveDown();

            reports.forEach((report, index) => {

                doc.text(`${index + 1}. ${report.Course.courseName}`);

                doc.text(`Teacher : ${report.Course.User.username}`);

                doc.text(`Semester : ${report.ReportCard.semester}`);

                doc.text(`Score : ${report.ReportCard.score}`);

                doc.text(`Grade : ${report.ReportCard.grade}`);

                doc.moveDown();

            });

            doc.text("==============================================");

            doc.moveDown();

            doc.moveDown(2);

            doc
            .fontSize(10)
            .fillColor("gray")
            .text(
            "Generated automatically by TeA (Teacher Assistant).",
            {
            align:"center"
            }
            );

            doc.fontSize(14);

            doc.text(`Average Score : ${average}`);

            doc.text(`Overall Grade : ${overallGrade}`);

            doc.end();

        } catch (error) {

            console.log(error);

            res.send(error);

        }
    }
}

module.exports = Student