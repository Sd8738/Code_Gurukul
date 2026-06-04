// Code Gurukul Interactive Engine

// --- Initial Setup & Lucide Icons ---
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  
  // Load Theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  // Adjust header on scroll
  window.addEventListener('scroll', handleHeaderScroll);
  
  // Setup mobile menu
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
  
  // Setup theme toggle button click handler
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', toggleTheme);
});

// --- Theme Toggle Logic ---
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// --- Header Scroll Handler ---
function handleHeaderScroll() {
  const header = document.getElementById('header');
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

// --- Course Syllabus Database ---
const courseDatabase = {
  python: {
    title: 'Python Programming',
    duration: '6 Weeks',
    icon: 'terminal',
    syllabus: [
      'Introduction to Programming & Python Installation',
      'Variables, Arithmetic Operators & Basic I/O',
      'Decision Making: Conditional Statements (if-elif-else)',
      'Loops: For and While Loops, Nesting loops',
      'Built-in Data Structures: Lists, Tuples, Dictionaries, Sets',
      'Functions: Def, Arguments, Return Values, Scope',
      'Module Imports & The Python Standard Library',
      'File Handling: Reading/Writing files & simple script automation'
    ],
    prerequisites: 'None - Designed from absolute scratch.',
    projects: 'CLI Calculator, Word guessing game, Automating text reports'
  },
  c: {
    title: 'C Programming (Fundamentals)',
    duration: '8 Weeks',
    icon: 'cpu',
    syllabus: [
      'Introduction to C, Compilers, and IDE setup',
      'Basic Syntax: Data Types, Variables & Format Specifiers',
      'Operators and Flow Control (switch, if-else, loops)',
      'Functions: Parameters, recursion, variable scopes',
      'Arrays: 1-Dimensional and 2-Dimensional lists',
      'Strings: character arrays & library handling string functions',
      'Pointers: Memory addresses, pointer arithmetic, double pointers',
      'Structures, Unions & Custom typedef keywords',
      'Dynamic Memory Allocation (malloc, calloc, free)',
      'File Handling: Reading & Writing bytes directly'
    ],
    prerequisites: 'None - The absolute best entry point for computer science concepts.',
    projects: 'Student Database CLI, Dynamic Stack implementation, File encrypter tool'
  },
  web: {
    title: 'Web Development (HTML/CSS/JS)',
    duration: '8 Weeks',
    icon: 'globe',
    syllabus: [
      'HTML5: Semantic tags, forms, tables, media embed tags',
      'CSS3: Colors, text alignment, Flexbox grids, media queries',
      'Modern layouts and Responsive web design practices',
      'Introduction to CSS custom properties & layout grids',
      'JavaScript Core: Variables, data types, conditional loops',
      'DOM Manipulation: selecting, modifying elements, click events',
      'Web APIs: Making HTTP requests, fetch(), JSON, asynchronous JS',
      'Git and GitHub setup for project versioning',
      'Deploying a live web project to hosting platforms'
    ],
    prerequisites: 'Familiarity with basic computer operations.',
    projects: 'Responsive landing page, Interactive Task Board, Real-time Weather dashboard using APIs'
  },
  dsa: {
    title: 'Data Structures & Algorithms',
    duration: '10 Weeks',
    icon: 'git-branch',
    syllabus: [
      'Space & Time Complexity: Big O Notation and optimization',
      'Linear Search & Binary Search algorithms',
      'Sorting Algorithms: Bubble, Selection, Insertion, Merge, Quick sort',
      'Arrays & Strings manipulation techniques',
      'Linked Lists: Single, Double, and Circular linked lists operations',
      'Stacks & Queues: arrays and node-based representations',
      'Recursion & Divide and Conquer techniques',
      'Trees: Binary Trees, Binary Search Trees, traversal algorithms',
      'Introduction to Hash tables and Collision handling',
      'Graph Representation & traversal basics (BFS, DFS)'
    ],
    prerequisites: 'Basic knowledge of Python or C programming concepts (loops, functions).',
    projects: 'Dynamic playlist queues, Search Auto-complete dictionary, Maze solver recursion algorithm'
  },
  prompt: {
    title: 'Prompt Engineering (AI Tools)',
    duration: '4 Weeks',
    icon: 'wand-2',
    syllabus: [
      'Introduction to Large Language Models (LLMs) & token mechanics',
      'Core Prompting Formats: Zero-shot, One-shot, and Few-shot prompting',
      'Role Play and Custom Context patterns',
      'Advanced prompting styles: Chain of Thought (CoT), Few-shot CoT',
      'Controlling outputs: Output schemas, markdown formats, and JSON tags',
      'Creating custom instructions & GPT/Gemini settings',
      'Prompting workflows: code generation, debugging, refactoring',
      'Ethical guardrails, debugging hallucinations, prompt injection basics'
    ],
    prerequisites: 'Basic computers familiarity. No programming knowledge required.',
    projects: 'Interactive email generator agent, Automated code-reviewer agent system, Study assistant prompt package'
  }
};

// State keeping track of active course in modal
let activeCourseId = null;

// --- Modal Utilities ---
function openCourseDetails(courseId) {
  const course = courseDatabase[courseId];
  if (!course) return;
  
  activeCourseId = courseId;
  
  // Set elements
  document.getElementById('modalCourseTitle').querySelector('span').innerText = course.title;
  
  const iconElement = document.getElementById('modalCourseIcon');
  iconElement.setAttribute('data-lucide', course.icon);
  
  // Remove existing color classes and apply correct one
  iconElement.className = ''; 
  iconElement.classList.add('course-icon-wrapper', `icon-${courseId}`);
  
  // Render syllabus list
  let syllabusHTML = `
    <div style="margin-bottom: 20px;">
      <span style="font-weight:700; color:var(--text-primary); font-size:0.9rem; text-transform:uppercase; letter-spacing:1px; display:block; margin-bottom: 8px;">Course Info</span>
      <p style="font-size:0.95rem; color:var(--text-secondary); margin-bottom: 8px;"><strong>Duration:</strong> ${course.duration}</p>
      <p style="font-size:0.95rem; color:var(--text-secondary); margin-bottom: 8px;"><strong>Prerequisites:</strong> ${course.prerequisites}</p>
    </div>
    
    <div style="margin-bottom: 24px;">
      <span style="font-weight:700; color:var(--text-primary); font-size:0.9rem; text-transform:uppercase; letter-spacing:1px; display:block; margin-bottom: 12px;">Syllabus Modules</span>
      <ul style="list-style-position: inside; padding-left: 0; display:flex; flex-direction:column; gap:8px;">
  `;
  
  course.syllabus.forEach((item, index) => {
    syllabusHTML += `
      <li style="font-size:0.95rem; color:var(--text-secondary); list-style:none; display:flex; align-items:flex-start; gap:10px;">
        <span style="color:var(--accent-primary); font-weight:600; min-width:24px;">[0${index + 1}]</span>
        <span>${item}</span>
      </li>
    `;
  });
  
  syllabusHTML += `
      </ul>
    </div>
    
    <div>
      <span style="font-weight:700; color:var(--text-primary); font-size:0.9rem; text-transform:uppercase; letter-spacing:1px; display:block; margin-bottom: 8px;">Hands-on Projects</span>
      <p style="font-size:0.95rem; font-style:italic; color:var(--text-secondary); line-height: 1.4;">${course.projects}</p>
    </div>
  `;
  
  document.getElementById('modalCourseContent').innerHTML = syllabusHTML;
  
  // Open modal
  const modal = document.getElementById('courseModal');
  modal.classList.add('active');
  
  // Re-run lucide for newly added modal icons
  lucide.createIcons();
}

function closeCourseModal() {
  document.getElementById('courseModal').classList.remove('active');
  activeCourseId = null;
}

function enrollFromModal() {
  if (!activeCourseId) return;
  closeCourseModal();
  
  // Set select input inside admissions form
  const selectElement = document.getElementById('selectedCourse');
  selectElement.value = activeCourseId;
  
  // Scroll to admissions
  document.getElementById('admissions').scrollIntoView({ behavior: 'smooth' });
}

// --- Admissions Form Handling ---
function handleInquirySubmit(event) {
  event.preventDefault();
  
  const submitBtn = event.target.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.innerHTML;
  
  const name = document.getElementById('studentName').value.trim();
  const email = document.getElementById('studentEmail').value.trim();
  const phone = document.getElementById('studentPhone').value.trim();
  const courseId = document.getElementById('selectedCourse').value;
  const message = document.getElementById('studentMessage').value.trim();
  
  if (!name || !email || !phone || !courseId) {
    alert('Please fill out all required fields.');
    return;
  }
  
  // Disable button & show loading state
  submitBtn.disabled = true;
  submitBtn.innerHTML = `Submitting... <i data-lucide="loader" class="animate-spin" style="width:16px; height:16px; margin-left:8px; display:inline-block; vertical-align:middle;"></i>`;
  lucide.createIcons();
  
  const courseTitle = courseDatabase[courseId].title;
  
  // 1. Save to Cloud Firestore & Send Email via FormSubmit in parallel
  const firestorePromise = db.collection("inquiries").add({
    name: name,
    email: email,
    phone: phone,
    course: courseId,
    message: message,
    date: new Date().toISOString(),
    status: 'pending'
  });

  const emailPromise = fetch("https://formsubmit.co/ajax/sumantdeshmukh.in@gmail.com", {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({
      "Student Name": name,
      "Email Address": email,
      "Phone Number": phone,
      "Applied Course": courseTitle,
      "Message": message || "No additional questions.",
      "_subject": `New Code Gurukul Inquiry: ${name} - ${courseTitle}`
    })
  }).then(res => {
    if (!res.ok) throw new Error("Email forwarding failed.");
    return res.json();
  });

  Promise.all([firestorePromise, emailPromise])
  .then(() => {
    // Display success modal
    openSuccessModal(name, courseTitle);
    
    // Reset form
    document.getElementById('inquiryForm').reset();
  })
  .catch(error => {
    console.error("Submission error:", error);
    alert("There was an error submitting your application. Please check your internet connection.");
  })
  .finally(() => {
    // Re-enable button
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalBtnText;
    lucide.createIcons();
  });
}

function openSuccessModal(studentName, courseTitle) {
  document.getElementById('successStudentName').innerText = studentName;
  document.getElementById('successCourseName').innerText = courseTitle;
  
  // Update success description
  const successDesc = document.querySelector('#successModal p');
  if (successDesc) {
    successDesc.innerHTML = `Thank you, <span style="font-weight:600; color:var(--text-primary);">${studentName}</span>! Your application for <strong>${courseTitle}</strong> has been logged.<br><br>The founders will review your details and contact you shortly. <br><br><small style="color:var(--text-muted); font-size:0.75rem; display:block; border-top:1px solid var(--border-color); padding-top:10px; margin-top:10px;">*<strong>Note to Founders:</strong> If this is your first submission, check <strong>sumantdeshmukh.in@gmail.com</strong> for an email verification from FormSubmit and click "Confirm" to activate the background delivery.*</small>`;
  }
  
  document.getElementById('successModal').classList.add('active');
}

function closeSuccessModal() {
  document.getElementById('successModal').classList.remove('active');
}
