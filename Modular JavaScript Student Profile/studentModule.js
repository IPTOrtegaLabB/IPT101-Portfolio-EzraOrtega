export const studentDetails = {
    name: "Ezra R. Ortega",
    id: 6689,
    program: "BSIT",
    yearLevel: "2nd Year",
    schoolYear: "2026-2027"
};

export function printSummary(student, status) {
    return `Student: ${student.name} | ID: ${student.id} | Program: ${student.program} | Status: ${status}`;
}