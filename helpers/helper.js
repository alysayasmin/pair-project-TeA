function generateOverallGrade(avg) {

    if (avg >= 90) {
        return "A";
    }

    if (avg >= 80) {
        return "B";
    }

    if (avg >= 70) {
        return "C";
    }

    if (avg >= 60) {
        return "D";
    }

    return "E";
}

function calculateAverage(reports) {

    if (!reports.length) return 0;

    const total = reports.reduce((sum, enroll) => {
        return sum + enroll.ReportCard.score;
    }, 0);

    return +((total / reports.length).toFixed(2));
}

module.exports = {generateOverallGrade, calculateAverage};