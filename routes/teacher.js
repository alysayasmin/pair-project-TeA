const router = require("express").Router();

// Dashboard
router.get("/", (req, res) => {
    res.render("teacher/dashboard");
});

// Course
router.get("/courses", (req, res) => {
    // List Course
});

router.get("/courses/add", (req, res) => {
    // Form Add Course
});

router.post("/courses/add", (req, res) => {
    // Save Course
});

router.get("/courses/:id", (req, res) => {
    // Course Detail
});

router.get("/courses/:id/edit", (req, res) => {
    // Form Edit Course
});

router.post("/courses/:id/edit", (req, res) => {
    // Update Course
});

router.get("/courses/:id/delete", (req, res) => {
    // Delete Course
});

// Report Card
router.get("/courses/:id/report", (req, res) => {
    // Form Input Report
});

router.post("/courses/:id/report", (req, res) => {
    // Save Report Card
});

module.exports = router;