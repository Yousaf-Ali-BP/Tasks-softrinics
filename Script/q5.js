const studentScore = [40.2, 80, 55, 67, 77, 90, 33];
const hasFailedStudent = studentScore.some((score) => score < 40);
console.log(hasFailedStudent);
