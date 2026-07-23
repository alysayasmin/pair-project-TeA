class Student{

    static async studentDashboard(req, res){
        try {
            res.send("student punya")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async course(req, res){
        try {
            res.send("student punya")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async getEnroll(req, res){
        try {
            res.send("student punya")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async postEnroll(req, res){
        try {
            res.send("student punya")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }

    static async reportCard(req, res){
        try {
            res.send("student punya")
        } catch (error) {
            console.log(error);
            res.send(error)
        }
    }
}

module.exports = Student