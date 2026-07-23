const Teacher = require("../controllers/teacherCtrl");
const router = require("express").Router();

const {authentication,authorizationTeacher} = require("../middlewares/authentication");

router.use(authentication);
router.use(authorizationTeacher);

// Dashboard
router.get("/", Teacher.teacherDashboard);

// Course
router.get("/courses", Teacher.listCourse);

router.get("/courses/add", Teacher.getCourse);

router.post("/courses/add", Teacher.saveCourse);

router.get("/courses/:id", Teacher.courseDetail);

router.get("/courses/:id/edit", Teacher.formEditCourse);

router.post("/courses/:id/edit", Teacher.updateCourse);

router.get("/courses/:id/delete", Teacher.deleteCourse);

// Report Card
router.get("/courses/:id/report", Teacher.formInputReport);

router.post("/courses/:id/report", Teacher.saveReport);

module.exports = router;