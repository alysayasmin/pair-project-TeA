const router = require("express").Router();
const teacherRoutes = require("./teacher");
const studentRoutes = require("./student");
const AuthCtrl = require("../controllers/authCtrl");

router.get("/", (req,res)=>{
    res.redirect("/login");
});

// Authentication
router.get("/login", AuthCtrl.authentikasi);

// Teacher Login
router.get("/login/teacher", AuthCtrl.getTeacherLogin);

router.post("/login/teacher", AuthCtrl.postTeacherLogin);

// Student Login
router.get("/login/student", AuthCtrl.getStudentLogin);

router.post("/login/student", AuthCtrl.postStudentLogin);

// Register Student
router.get("/register", AuthCtrl.getRegistStudent);

router.post("/register", AuthCtrl.postRegistStudent);

//logout
router.get("/logout", AuthCtrl.logout);

router.use("/teacher", teacherRoutes);
router.use("/student", studentRoutes);

module.exports = router;