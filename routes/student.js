const router = require("express").Router();
const Student = require("../controllers/studentCtrl");

// Dashboard
router.get("/", Student.studentDashboard);

// My Courses
router.get("/courses", Student.course);

// Enroll
router.get("/enroll", Student.getEnroll);

router.post("/enroll", Student.postEnroll);

// Report Card
router.get("/reportcard", Student.reportCard);

module.exports = router;
