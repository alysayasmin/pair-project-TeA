function authentication(req, res, next) {

    if (!req.session.userId) {
        return res.redirect("/login/teacher");
    }

    next();
}

function authorizationTeacher(req, res, next){

    if(req.session.role !== "teacher"){
        return res.redirect("/");
    }

    next();
}

module.exports = {authentication,authorizationTeacher};