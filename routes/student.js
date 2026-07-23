const router = require("express").Router();

// Dashboard
router.get("/", (req, res) => {
    res.render("student/dashboard");
});

// My Courses
router.get("/courses", (req, res) => {
    // List My Courses
});

// Enroll
router.get("/enroll", (req, res) => {
    // Form Enroll
});

router.post("/enroll", (req, res) => {
    // Save Enroll
});

// Report Card
router.get("/report-card", (req, res) => {
    // My Report Card
});

module.exports = router;