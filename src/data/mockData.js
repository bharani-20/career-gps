// Mock data for the CareerGPS application

export const skillsList = [
    'HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python',
    'Java', 'C++', 'SQL', 'MongoDB', 'Git', 'TypeScript',
    'Communication', 'Problem Solving', 'Teamwork', 'Leadership',
    'Data Analysis', 'Machine Learning', 'UI/UX Design', 'Figma'
];

export const careerOptions = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Data Analyst',
    'Machine Learning Engineer',
    'UI/UX Designer',
    'Mobile App Developer',
    'DevOps Engineer',
    'Database Administrator',
    'Software Tester'
];

export const districts = [
    'Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tiruchirappalli',
    'Tirunelveli', 'Erode', 'Vellore', 'Thoothukudi', 'Dindigul',
    'Thanjavur', 'Ranipet', 'Sivaganga', 'Kanyakumari', 'Namakkal'
];

// Questions format: 5 one-mark MCQs + 5 two-mark coding questions per career
// Total marks per test = 5×1 + 5×2 = 15
export const mockQuestions = {
    'Frontend Developer': [
        // --- 5 One-Mark MCQs ---
        { id: 1, type: 'mcq', marks: 1, question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'], answer: 0 },
        { id: 2, type: 'mcq', marks: 1, question: 'Which CSS property is used to change text color?', options: ['font-color', 'text-color', 'color', 'foreground-color'], answer: 2 },
        { id: 3, type: 'mcq', marks: 1, question: 'What is the correct way to declare a JavaScript variable?', options: ['variable x = 5', 'let x = 5', 'v x = 5', 'declare x = 5'], answer: 1 },
        { id: 4, type: 'mcq', marks: 1, question: 'Which hook is used for side effects in React?', options: ['useMemo', 'useEffect', 'useRef', 'useCallback'], answer: 1 },
        { id: 5, type: 'mcq', marks: 1, question: 'What does CSS Flexbox primarily handle?', options: ['3D transforms', 'One-dimensional layouts', 'Database queries', 'Server routing'], answer: 1 },
        // --- 5 Two-Mark Coding Questions ---
        { id: 6, type: 'coding', marks: 2, question: 'What is the output of this JavaScript code?', code: 'const arr = [1, 2, 3];\nconsole.log(arr.map(x => x * 2));', options: ['[1, 2, 3]', '[2, 4, 6]', '[1, 4, 9]', 'Error'], answer: 1 },
        { id: 7, type: 'coding', marks: 2, question: 'What does this React component render?', code: 'function App() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}', options: ['A button showing 0 that increments on click', 'A static text "count"', 'An input field', 'Nothing — it will error'], answer: 0 },
        { id: 8, type: 'coding', marks: 2, question: 'What is the CSS output of this code?', code: '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n}', options: ['Items aligned to top-left', 'Items centered both horizontally and vertically', 'Items stacked vertically', 'Items hidden'], answer: 1 },
        { id: 9, type: 'coding', marks: 2, question: 'What will this code log?', code: 'const obj = { a: 1, b: 2, c: 3 };\nconst { a, ...rest } = obj;\nconsole.log(rest);', options: ['{ a: 1 }', '{ b: 2, c: 3 }', '{ a: 1, b: 2, c: 3 }', 'undefined'], answer: 1 },
        { id: 10, type: 'coding', marks: 2, question: 'What does this function return?', code: 'function findMax(arr) {\n  return arr.reduce((max, val) => val > max ? val : max, arr[0]);\n}\nconsole.log(findMax([3, 7, 2, 9, 4]));', options: ['3', '7', '9', '4'], answer: 2 },
    ],
    'Backend Developer': [
        { id: 1, type: 'mcq', marks: 1, question: 'What is Node.js?', options: ['A frontend framework', 'A JavaScript runtime', 'A database', 'A CSS library'], answer: 1 },
        { id: 2, type: 'mcq', marks: 1, question: 'Which HTTP method is used to update a resource?', options: ['GET', 'POST', 'PUT', 'DELETE'], answer: 2 },
        { id: 3, type: 'mcq', marks: 1, question: 'What does REST stand for?', options: ['Regular State Transfer', 'Representational State Transfer', 'Remote State Transfer', 'Rapid State Transfer'], answer: 1 },
        { id: 4, type: 'mcq', marks: 1, question: 'Which status code means "Not Found"?', options: ['200', '301', '404', '500'], answer: 2 },
        { id: 5, type: 'mcq', marks: 1, question: 'What is middleware in Express.js?', options: ['A database layer', 'Functions in request-response cycle', 'A frontend component', 'A CSS framework'], answer: 1 },
        { id: 6, type: 'coding', marks: 2, question: 'What does this Express route return?', code: 'app.get("/api/users", (req, res) => {\n  const users = [{ name: "John" }, { name: "Jane" }];\n  res.json(users);\n});', options: ['HTML page', 'JSON array of users', 'A string "users"', 'Error 404'], answer: 1 },
        { id: 7, type: 'coding', marks: 2, question: 'What is the output?', code: 'const mongoose = require("mongoose");\nconst schema = new mongoose.Schema({ name: String, age: Number });\nconst User = mongoose.model("User", schema);\nconsole.log(typeof User);', options: ['"object"', '"function"', '"undefined"', '"string"'], answer: 1 },
        { id: 8, type: 'coding', marks: 2, question: 'What will this async function return?', code: 'async function fetchData() {\n  try {\n    const res = await fetch("/api/data");\n    return res.json();\n  } catch (err) {\n    return { error: true };\n  }\n}', options: ['Always returns { error: true }', 'Returns parsed JSON or error object', 'Returns raw HTML', 'Throws an error'], answer: 1 },
        { id: 9, type: 'coding', marks: 2, question: 'What does this middleware do?', code: 'app.use((req, res, next) => {\n  console.log(`${req.method} ${req.url}`);\n  next();\n});', options: ['Blocks all requests', 'Logs method & URL then passes to next handler', 'Returns a 404', 'Sends JSON response'], answer: 1 },
        { id: 10, type: 'coding', marks: 2, question: 'What is the result of this query?', code: 'db.collection("users").find({ age: { $gte: 18 } }).toArray();', options: ['All users', 'Users with age >= 18', 'Users with age = 18', 'Error'], answer: 1 },
    ],
    'Data Analyst': [
        { id: 1, type: 'mcq', marks: 1, question: 'Which Python library is used for data manipulation?', options: ['NumPy', 'Pandas', 'Flask', 'Django'], answer: 1 },
        { id: 2, type: 'mcq', marks: 1, question: 'What does SQL stand for?', options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'Sequential Query Language'], answer: 0 },
        { id: 3, type: 'mcq', marks: 1, question: 'Which chart is best for showing trends over time?', options: ['Pie chart', 'Bar chart', 'Line chart', 'Scatter plot'], answer: 2 },
        { id: 4, type: 'mcq', marks: 1, question: 'What is a DataFrame?', options: ['A type of chart', 'A 2D labeled data structure', 'A database', 'A function'], answer: 1 },
        { id: 5, type: 'mcq', marks: 1, question: 'Which SQL clause filters rows?', options: ['SELECT', 'FROM', 'WHERE', 'ORDER BY'], answer: 2 },
        { id: 6, type: 'coding', marks: 2, question: 'What does this Pandas code output?', code: 'import pandas as pd\ndf = pd.DataFrame({"A": [1, 2, 3], "B": [4, 5, 6]})\nprint(df["A"].sum())', options: ['6', '15', '[1, 2, 3]', 'Error'], answer: 0 },
        { id: 7, type: 'coding', marks: 2, question: 'What is the result of this SQL query?', code: 'SELECT COUNT(*) FROM employees\nWHERE department = "Engineering"\nAND salary > 50000;', options: ['All employees', 'Count of engineering employees earning > 50k', 'Sum of all salaries', 'Error'], answer: 1 },
        { id: 8, type: 'coding', marks: 2, question: 'What does this code produce?', code: 'import matplotlib.pyplot as plt\ndata = [10, 20, 15, 25, 30]\nplt.bar(range(len(data)), data)\nplt.show()', options: ['A line chart', 'A bar chart with 5 bars', 'A pie chart', 'A scatter plot'], answer: 1 },
        { id: 9, type: 'coding', marks: 2, question: 'What does this NumPy code return?', code: 'import numpy as np\narr = np.array([2, 4, 6, 8])\nprint(np.mean(arr))', options: ['4.0', '5.0', '6.0', '20.0'], answer: 1 },
        { id: 10, type: 'coding', marks: 2, question: 'What does this Pandas operation do?', code: 'df = pd.read_csv("data.csv")\nresult = df.groupby("category")["sales"].sum()\nprint(result)', options: ['Reads one row', 'Groups by category and sums sales per category', 'Deletes the category column', 'Sorts by sales'], answer: 1 },
    ],
    'default': [
        { id: 1, type: 'mcq', marks: 1, question: 'What is an algorithm?', options: ['A programming language', 'A step-by-step procedure', 'A database', 'A framework'], answer: 1 },
        { id: 2, type: 'mcq', marks: 1, question: 'Which is not a programming language?', options: ['Python', 'Java', 'HTML', 'C++'], answer: 2 },
        { id: 3, type: 'mcq', marks: 1, question: 'What does CPU stand for?', options: ['Central Processing Unit', 'Central Program Unit', 'Computer Processing Unit', 'Central Performance Unit'], answer: 0 },
        { id: 4, type: 'mcq', marks: 1, question: 'What is version control?', options: ['A type of database', 'A system for tracking changes', 'A programming language', 'A framework'], answer: 1 },
        { id: 5, type: 'mcq', marks: 1, question: 'Which is a cloud platform?', options: ['React', 'AWS', 'Node.js', 'MongoDB'], answer: 1 },
        { id: 6, type: 'coding', marks: 2, question: 'What does this code print?', code: 'for i in range(5):\n    print(i, end=" ")', options: ['1 2 3 4 5', '0 1 2 3 4', '0 1 2 3 4 5', 'Error'], answer: 1 },
        { id: 7, type: 'coding', marks: 2, question: 'What is the output?', code: 'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, "3"));', options: ['"5"', '5', '"23"', 'Error'], answer: 2 },
        { id: 8, type: 'coding', marks: 2, question: 'What does this SQL return?', code: 'SELECT name, age FROM students\nWHERE age > 20\nORDER BY name ASC;', options: ['All students', 'Students older than 20, sorted by name A-Z', 'Only names', 'Error'], answer: 1 },
        { id: 9, type: 'coding', marks: 2, question: 'What will be logged?', code: 'const stack = [];\nstack.push(1);\nstack.push(2);\nstack.push(3);\nstack.pop();\nconsole.log(stack);', options: ['[1, 2, 3]', '[1, 2]', '[2, 3]', '[3]'], answer: 1 },
        { id: 10, type: 'coding', marks: 2, question: 'What does this Git command do?', code: 'git log --oneline -5', options: ['Shows all commits', 'Shows last 5 commits in short format', 'Deletes 5 commits', 'Creates 5 branches'], answer: 1 },
    ]
};

export const mockInternships = [
    { id: 1, company: 'TechVista Solutions', companyEmail: 'hr@techvista.com', role: 'Frontend Developer Intern', skills: ['HTML', 'CSS', 'JavaScript', 'React'], location: 'Chennai', mode: 'Remote', duration: '3 months', minScore: 60, description: 'Build responsive web interfaces using React and modern CSS.' },
    { id: 2, company: 'DataCore Analytics', companyEmail: 'hr@datacore.com', role: 'Data Analyst Intern', skills: ['Python', 'SQL', 'Data Analysis'], location: 'Coimbatore', mode: 'Onsite', duration: '6 months', minScore: 70, description: 'Analyze business data and create insightful dashboards.' },
    { id: 3, company: 'CloudNine Systems', companyEmail: 'hr@cloudnine.com', role: 'Backend Developer Intern', skills: ['Node.js', 'MongoDB', 'JavaScript'], location: 'Madurai', mode: 'Remote', duration: '3 months', minScore: 50, description: 'Develop REST APIs and manage database operations.' },
    { id: 4, company: 'PixelCraft Studios', companyEmail: 'hr@pixelcraft.com', role: 'UI/UX Design Intern', skills: ['Figma', 'UI/UX Design', 'CSS'], location: 'Chennai', mode: 'Hybrid', duration: '4 months', minScore: 40, description: 'Design beautiful and intuitive user interfaces.' },
    { id: 5, company: 'InnoSoft Labs', companyEmail: 'hr@innosoft.com', role: 'Full Stack Developer Intern', skills: ['React', 'Node.js', 'MongoDB', 'JavaScript'], location: 'Salem', mode: 'Onsite', duration: '6 months', minScore: 75, description: 'Work on end-to-end web application development.' },
    { id: 6, company: 'SmartBridge Tech', companyEmail: 'hr@smartbridge.com', role: 'Python Developer Intern', skills: ['Python', 'SQL', 'Git'], location: 'Tiruchirappalli', mode: 'Remote', duration: '3 months', minScore: 55, description: 'Build automation scripts and backend services with Python.' },
    { id: 7, company: 'NexGen Solutions', companyEmail: 'hr@nexgen.com', role: 'Mobile App Developer Intern', skills: ['React', 'JavaScript', 'Git'], location: 'Vellore', mode: 'Onsite', duration: '4 months', minScore: 65, description: 'Develop cross-platform mobile applications.' },
    { id: 8, company: 'DataMinds Corp', companyEmail: 'hr@dataminds.com', role: 'Machine Learning Intern', skills: ['Python', 'Machine Learning', 'Data Analysis'], location: 'Coimbatore', mode: 'Remote', duration: '6 months', minScore: 80, description: 'Build and train ML models for real-world applications.' },
    { id: 9, company: 'WebCraft Studios', companyEmail: 'hr@webcraft.com', role: 'Frontend Developer Intern', skills: ['HTML', 'CSS', 'JavaScript'], location: 'Thanjavur', mode: 'Remote', duration: '2 months', minScore: 30, description: 'Create beautiful landing pages and web components.' },
    { id: 10, company: 'ByteForge Systems', companyEmail: 'hr@byteforge.com', role: 'DevOps Intern', skills: ['Git', 'Python', 'SQL'], location: 'Erode', mode: 'Onsite', duration: '3 months', minScore: 60, description: 'Manage CI/CD pipelines and cloud infrastructure.' },
];

export const mockStudents = [
    { id: 1, name: 'Arun Kumar', email: 'arun@email.com', district: 'Chennai', education: 'B.Tech CSE - 3rd Year', skills: ['HTML', 'CSS', 'JavaScript', 'React'], career: 'Frontend Developer', score: 85, resumeUploaded: true },
    { id: 2, name: 'Priya Sharma', email: 'priya@email.com', district: 'Coimbatore', education: 'B.Sc Computer Science - Final Year', skills: ['Python', 'SQL', 'Data Analysis'], career: 'Data Analyst', score: 72, resumeUploaded: true },
    { id: 3, name: 'Karthik Raja', email: 'karthik@email.com', district: 'Madurai', education: 'B.Tech IT - 2nd Year', skills: ['JavaScript', 'Node.js', 'MongoDB'], career: 'Backend Developer', score: 60, resumeUploaded: false },
    { id: 4, name: 'Sneha Reddy', email: 'sneha@email.com', district: 'Salem', education: 'BCA - 3rd Year', skills: ['HTML', 'CSS', 'Figma', 'UI/UX Design'], career: 'UI/UX Designer', score: 90, resumeUploaded: true },
    { id: 5, name: 'Vishnu Prasad', email: 'vishnu@email.com', district: 'Vellore', education: 'B.Tech CSE - Final Year', skills: ['React', 'Node.js', 'MongoDB', 'JavaScript'], career: 'Full Stack Developer', score: 78, resumeUploaded: true },
    { id: 6, name: 'Divya Lakshmi', email: 'divya@email.com', district: 'Tiruchirappalli', education: 'B.Tech ECE - 3rd Year', skills: ['Python', 'C++', 'Problem Solving'], career: 'Software Tester', score: 45, resumeUploaded: false },
    { id: 7, name: 'Rahul Menon', email: 'rahul@email.com', district: 'Erode', education: 'MCA - 1st Year', skills: ['Java', 'SQL', 'Git'], career: 'Backend Developer', score: 55, resumeUploaded: true },
    { id: 8, name: 'Meera Nair', email: 'meera@email.com', district: 'Thanjavur', education: 'B.Sc IT - 2nd Year', skills: ['Python', 'Machine Learning', 'Data Analysis'], career: 'Machine Learning Engineer', score: 68, resumeUploaded: false },
];
