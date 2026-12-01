export const student = {
    name: "Ezra R. Ortega",
    id: 6689,
    program: "BSIT",
    yearLevel: "2nd Year",

    getStudentInfo() {
        return `Student: ${this.name} | ID: ${this.id} | ${this.program} - ${this.yearLevel}`;
    }
};