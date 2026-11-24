const studentRecord = {
    name: "Ezra R. Ortega",
    id: 6689,
    program: "BSIT",
    yearLevel: "2nd Year",
    schoolYear: "2026-2027",

    getEnrollmentDetails(semester, campus) {
        return `[${this.schoolYear} | ${semester}] Student ${this.name} (ID: ${this.id})`
    }
};

console.log(studentRecord.getEnrollmentDetails("1st Semester", "Main Campus"));