// Edit this file to personalize the portfolio. No build tools required.
const PROFILE = {
  name: 'Ujjwal Singh',
  initials: 'US',
  role: 'Backend Developer',
  headline: 'Building reliable backends and database-driven applications.',
  intro: 'I’m a B.Sc. IT student focused on REST APIs, relational databases, and secure application development. I enjoy turning real-world problems into practical, maintainable software.',
  location: 'Mumbai, India',
  availability: 'Open to internships & entry-level roles',
  email: 'thakurujjwal893@gmail.com',
  github: 'https://github.com/ujjwaldev07',
  linkedin: 'https://www.linkedin.com/in/ujjwal-singh893/',
  photo: '', // Optional: place a headshot in this folder and set its filename here.
  resumeFile: '', // Optional: place your current resume PDF here and set its filename.
  about: 'I’m pursuing a Bachelor of Science in Information Technology and developing my skills through hands-on projects. My interests lie in designing RESTful APIs, structuring databases, implementing authentication, and building systems that are easy to maintain.',
  approach: 'I value clear code, thoughtful database design, and continuous learning. I am looking for opportunities to contribute to a development team while strengthening my engineering skills.',
  educationLabel: 'B.Sc. Information Technology',
  coreStack: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB'],
  contactIntro: "I'm interested in internship and entry-level opportunities in backend development and SQL.",
  focus: ['Backend engineering', 'SQL & database design', 'API development'],
  skills: [
    { title: 'Backend', description: 'Server-side application development', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'OAuth 2.0'] },
    { title: 'Databases', description: 'Relational and document databases', items: ['PostgreSQL', 'SQL', 'MongoDB', 'Mongoose', 'Neon', 'Supabase'] },
    { title: 'Programming', description: 'Languages and frontend fundamentals', items: ['JavaScript', 'C++', 'Python'] },
    { title: 'Developer tools', description: 'Testing, version control and deployment', items: ['Git', 'GitHub', 'Postman', 'DBeaver', 'Vercel', 'Render'] }
  ],
  projects: [
    {
      name: 'PayDesk',
      subtitle: 'Employee payroll management',
      category: 'Database',
      stack: ['PostgreSQL', 'Node.js', 'Express.js', 'React.js'],
      description: 'A relational-data application for managing employees, payroll runs, salary records and reporting.',
      highlights: ['Designed relational tables using primary and foreign keys.', 'Developed REST endpoints and JWT-based authentication.', 'Used SQL joins and aggregate queries for payroll workflows.'],
      url: ''
    },
    {
      name: 'Inventory & Sales',
      subtitle: 'Stock and sales management',
      category: 'Database',
      stack: ['PostgreSQL', 'Neon', 'Node.js', 'React.js'],
      description: 'A database-driven system for organizing product inventory, sales records and stock-related workflows.',
      highlights: ['Modeled inventory and sales as relational data.', 'Practiced SQL queries and reporting for inventory management.', 'Worked with a hosted PostgreSQL database.'],
      url: ''
    },
    {
      name: 'GetPlaced',
      subtitle: 'enterprise placement management platform',
      category: 'Backend',
      stack: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      description: 'A platform supporting college placement workflows with role-based access and RESTful backend functionality.',
      highlights: ['Implemented authentication and authorization for two user roles.', 'Developed APIs for placement-management workflows.', 'Worked with MongoDB to organize application records.'],
      url: ''
    },
    {
      name: 'DentiSense AI',
      subtitle: 'AI-powered oral healthcare platform',
      category: 'AI',
      stack: ['Node.js', 'Express.js', 'MongoDB', 'RAG'],
      description: 'An AI-powered oral healthcare platform featuring a backend and retrieval-augmented generation workflow.',
      highlights: ['Developed the application backend using Node.js and Express.js.', 'Implemented a RAG workflow to retrieve relevant knowledge.', 'Worked with vector embeddings and MongoDB.'],
      url: ''
    },
    {
      name: 'AURA',
      subtitle: 'Blog web application',
      category: 'Backend',
      stack: ['Node.js', 'Express.js', 'MongoDB', 'OAuth'],
      description: 'A full-stack blogging application with user authentication and content management.',
      highlights: ['Built authentication-related API endpoints.', 'Integrated Google OAuth and JWT authentication.', 'Worked on database query optimization.'],
      url: ''
    },
    /*{
      name: 'GetPlaced',
      subtitle: 'enterprise student placement management',
      category: 'Database',
      stack: ['PostgreSQL', 'Supabase', 'Node.js', 'React.js'],
      description: 'A SQL-focused application for storing and managing student placement records.',
      highlights: ['Designed student records with relational database fields.', 'Implemented create, read, update and delete operations.', 'Integrated a hosted PostgreSQL database with the application.'],
      url: ''
    }*/
  ],
  education: [
    { degree: 'Bachelor of Science (B.Sc.) – Information Technology', institution: 'Thakur Shyamnarayan Degree College', period: '2024 – 2027 (Expected)' },
    { degree: 'Higher Secondary Certificate (Commerce)', institution: 'Thakur Shyamnarayan High School & B.Ed College', period: '2024' },
    { degree: 'Secondary School Certificate', institution: 'Bangur Vidya Bhawan High School & Jr. College', period: '2022' }
  ],
  // Add verified internships, certifications and achievements here to display them.
  experience: [],
  certifications: []
};
