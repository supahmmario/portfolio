// The one list to edit. show: true displays a project; id picks project-1.html and covers/1.jpg.
const projects = Array.from({length: 12}, (_, i) => ({
  id: i + 1, show: i < 5, title: `Project ${i + 1}`, year: "2026", description: "Description goes here"
}));
// description can be a short line or the client name.
// To give one project its own details, add a line like this:
// Object.assign(projects[0], {title: "Coffee app", year: "2025", description: "Ordering made quick"});
