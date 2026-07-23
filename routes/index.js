const router = require("express").Router();

const teacherRoutes = require("./teacher");
const studentRoutes = require("./student");

// Home
router.get("/", (req, res) => {
    res.render("home");
});

// Authentication
router.get("/login", (req, res) => {
    res.render("login");
});

// Teacher Login
router.get("/login/teacher", (req, res) => {
    res.render("teacherLogin");
});

router.post("/login/teacher", (req, res) => {
    // Login Teacher
});

// Student Login
router.get("/login/student", (req, res) => {
    res.render("studentLogin");
});

router.post("/login/student", (req, res) => {
    // Login Student
});

// Register Student
router.get("/register", (req, res) => {
    res.render("register");
});

router.post("/register", (req, res) => {
    // Register Student
});

router.get("/logout", (req, res) => {
    // Logout
});

router.use("/teacher", teacherRoutes);
router.use("/student", studentRoutes);

module.exports = router;