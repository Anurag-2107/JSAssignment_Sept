const students = [
  { name: 'Amit', scores: [80, 75, 90] },
  { name: 'Sara', scores: [60, 70, 65] },
  { name: 'John', scores: [85, 90, 92] },
  { name: 'Chetan', scores: [95, 99, 94] },
];

const withAverages = students.map(student => {
  const avg = student.scores.reduce((sum, s) => sum + s, 0) / student.scores.length;
  console.log(`${student.name} → Avg: ${avg.toFixed(2)}`);
  return { ...student, avg };
});

const toppers = withAverages.filter(student => student.avg > 85);

students
  .map(student => {
    const avg = student.scores.reduce((sum, s) => sum + s, 0) / student.scores.length;
    return { ...student, avg };
  })
  .filter(student => student.avg > 85)
  .forEach(student => {
    console.log(`Topper: ${student.name} (avg: ${student.avg.toFixed(2)})`);
  });
