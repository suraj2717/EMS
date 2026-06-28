const employees = [
  {
    id: 1, firstName: "Arjun", email: "arjun@company.com", password: "123",
    taskCount: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      { title: "Design Login Page", description: "Create a responsive login page UI", date: "2026-03-25", category: "design", active: false, newTask: true, completed: false, failed: false },
      { title: "Fix Navbar Bug", description: "Resolve alignment issue in navbar", date: "2026-03-24", category: "development", active: true, newTask: false, completed: false, failed: false },
      { title: "Update Profile Page", description: "Redesign the employee profile page", date: "2026-03-26", category: "design", active: false, newTask: false, completed: true, failed: false }
    ]
  },
  {
    id: 2, firstName: "Neha", email: "neha@company.com", password: "123",
    taskCount: { active: 1, newTask: 1, completed: 0, failed: 0 },
    tasks: [
      { title: "Dashboard UI", description: "Build admin dashboard layout", date: "2026-03-25", category: "design", active: false, newTask: true, completed: false, failed: false },
      { title: "Fix Sidebar Bug", description: "Sidebar overlaps content on mobile", date: "2026-03-26", category: "frontend", active: true, newTask: false, completed: false, failed: false }
    ]
  },
  {
    id: 3, firstName: "Rahul", email: "rahul@company.com", password: "123",
    taskCount: { active: 1, newTask: 1, completed: 0, failed: 1 },
    tasks: [
      { title: "Backend Setup", description: "Setup Node.js server", date: "2026-03-25", category: "backend", active: false, newTask: true, completed: false, failed: false },
      { title: "API Integration", description: "Integrate payment API", date: "2026-03-26", category: "backend", active: true, newTask: false, completed: false, failed: false },
      { title: "Database Optimization", description: "Optimize MongoDB queries", date: "2026-03-27", category: "backend", active: false, newTask: false, completed: false, failed: true }
    ]
  },
  {
    id: 4, firstName: "Priya", email: "priya@company.com", password: "123",
    taskCount: { active: 0, newTask: 1, completed: 0, failed: 0 },
    tasks: [
      { title: "Landing Page", description: "Create marketing landing page", date: "2026-03-25", category: "design", active: false, newTask: true, completed: false, failed: false }
    ]
  },
  {
    id: 5, firstName: "Vikas", email: "vikas@company.com", password: "123",
    taskCount: { active: 1, newTask: 1, completed: 0, failed: 0 },
    tasks: [
      { title: "Mobile UI Fix", description: "Fix responsive issues on mobile", date: "2026-03-25", category: "frontend", active: true, newTask: false, completed: false, failed: false },
      { title: "App Navigation Fix", description: "Improve navigation flow", date: "2026-03-26", category: "frontend", active: false, newTask: true, completed: false, failed: false }
    ]
  }
]

const admin = [{ id: "admin", firstName: "ADMIN", email: "admin@company.com", password: "123" }]

export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem('employees'))
  const admin = JSON.parse(localStorage.getItem('admin'))
  return { employees, admin }
}
