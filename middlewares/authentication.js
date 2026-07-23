function authentication(req,res,next){

    if(!req.session.userId){
        return res.redirect("/login");
    }

    next();
}

function authorizationTeacher(req, res, next){

    if(req.session.role !== "teacher"){
        return res.redirect("/");
    }

    next();
}

function authorizationStudent(req, res, next){

    if(req.session.role !== "student"){
        return res.redirect("/");
    }

    next();
}

module.exports = {authentication,authorizationTeacher,authorizationStudent};