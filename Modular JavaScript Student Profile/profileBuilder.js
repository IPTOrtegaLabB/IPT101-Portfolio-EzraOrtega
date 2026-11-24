function createStudentProfile(name, id, program, yearLevel, schoolYear) {
    return {
        name: name,
        id: id,
        program: program,
        yearLevel: yearLevel,
        schoolYear: schoolYear
    };
}

const myProfile =  createStudentProfile(
    "Ezra R. Ortega",
    6689,
    "BSIT",
    "2nd Year",
    "2026-2027"
);

console.log(myProfile);