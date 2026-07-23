const router = require("express").Router();
const Student = require("../controllers/studentCtrl");

const {authentication,authorizationStudent} = require("../middlewares/authentication");

router.use(authentication);
router.use(authorizationStudent);

// Dashboard
router.get("/", Student.studentDashboard);

// My Courses
router.get("/courses", Student.course);

// Enroll
router.post("/courses/:id/enroll", Student.postEnroll);

// Report Card
router.get("/report/:id", Student.reportCard);

//trancript
router.get("/transcript", Student.transcript);

//pdf transcript
router.get("/transcript/pdf", Student.downloadPDF);

module.exports = router;

