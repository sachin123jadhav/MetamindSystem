/**
 * WorkFusion HRMS page.
 * `demo` (video, text, brochure) is from metamindsystem.com/workfusion (2026-12-31), word for word
 * except the heading's spacing and the product name repeated before "Seamless HR".
 * Everything else is from the owner's "Workfusion product guide for marketing - module by module.pdf" (December 2026),
 * lightly shortened. Left out on purpose: its "Don't promise yet" list, the unreleased time-log features
 * (several timers at once, parallel work) and notes meant for the sales team. See docs/owner-decisions.md, 26 and 27.
 */
import { routes } from "./site";

export const workfusion = {
  seo: {
    title: "WorkFusion HRMS – HR & Attendance Software India | Metamind Systems",
    description: "One login for attendance with geofencing and face recognition, leave, time logs, tasks, projects, payroll, visitors and company notices.",
  },
  title: "WorkFusion HRMS",
  tagline: "One place for a company’s people, time and work",
  body: "WorkFusion is a cloud HR and work-management system. Attendance with geofencing and face recognition, a native mobile app with notifications, leave, time logging, tasks, projects, payroll, visitors and company notices share one login, one set of custom roles and one look. Each company switches on only the modules it needs.",
  actions: [
    { label: "Book a Demo", href: routes.contactForm },
    { label: "Watch the Video", href: "#demo" },
  ],
  demo: {
    title: ["WorkFusion HRMS", "Product Demo"],
    lead: "Seamless HR, Streamlined Success: Efficient, Error Free, Easy!",
    paragraphs: [
      "Presenting WorkFusion HRMS India’s First ever fully customizable HR Management Software that seamlessly integrates with all existing ERP systems. Why settle for complicated HR Systems?",
      "WorkFusion HRMS offers an unparalleled user-friendly experience, tailored to meet the needs of any industry. From Attendance & Leave tracking to instant Payslip generation, WorkFusion streamlines your HR tasks effortlessly.",
    ],
    video: { large: "/assets/workfusion/workfusion-promo-1080p.mp4", small: "/assets/workfusion/workfusion-promo-720p.mp4", poster: "/assets/workfusion/demo-poster.jpg", label: "WorkFusion HRMS product demo, 80 seconds, with captions" },
    brochure: { label: "Download Brochure", href: "/assets/workfusion/workfusion-hrms-brochure.pdf", note: "PDF, 0.9 MB" },
  },
  /** "1 login" is from the guide's "Thirteen modules, one login"; it replaces its "4 kinds of user". */
  stats: [
    { value: "13", label: "modules in one product" },
    { value: "1", label: "login for all of them" },
    { value: "6", label: "permission actions per page" },
    { value: "2", label: "presence checks: geofence and face match" },
  ],
  features: [
    {
      key: "geofence", tag: "Attendance · Geofencing", title: "Check-in only counts at the office",
      body: "Each branch is pinned on a map with a radius in metres. When geofencing is on for an employee, the server checks their GPS position at check-in and refuses it outside the circle.",
      points: ["Pick the branch location on a map; latitude and longitude fill in.", "Set the radius per branch: for example 100 m for an office, more for a campus.", "Switch the radius restriction on per employee, so field staff can be exempt.", "Admins see a map of where people checked in and out."],
      image: { src: "/assets/workfusion/branch-geofence.webp", width: 1100, height: 667, alt: "Add Branch form with a map pin and a 100 metre radius", caption: "Add branch: the map pin and radius set the geofence. Map data © OpenStreetMap contributors." },
    },
    {
      key: "face", tag: "Attendance · Face recognition", title: "The face at check-in must match the employee",
      body: "A reference photo is saved when the employee is added. At check-in the camera takes a picture, and the server compares it with that reference photo before accepting the attendance.",
      points: ["HR uploads a face photo when adding the employee.", "Face detection is switched on for that person.", "At check-in the browser camera takes a picture.", "The server matches it; a mismatch is refused."],
      image: { src: "/assets/workfusion/add-employee.webp", width: 1100, height: 856, alt: "Employee registration form with seven steps and a Face Match Image upload", caption: "Add employee: seven steps, with a “Face match image” for face recognition." },
    },
    {
      key: "roles", tag: "Security · Custom roles and permissions", title: "Every company designs its own roles",
      body: "An admin creates roles such as Team lead, HR executive or Front desk, and ticks exactly what each may do, module by module.",
      points: ["Rights per module: View, Create, Edit, Delete, Approval, plus full access.", "Menus and pages hide automatically when a role has no right to them.", "Approval rights are separate, so a manager can approve without editing settings."],
      image: { src: "/assets/workfusion/add-role.webp", width: 1100, height: 438, alt: "Add Role form with a tab for each module and View, Create, Edit, Delete and Approval rights", caption: "Add role: one tab per module, five rights in each." },
    },
    {
      key: "access", tag: "Control · Per-employee access", title: "Different rules for different people",
      body: "Beyond roles, each employee has their own switches and policies. Office staff can need face check and geofence while sales staff check in from anywhere.",
      points: ["Attendance, location, geofence and face detection, each on or off.", "Website access and mobile app access, set separately.", "Their own shift policy, weekly off and leave policy.", "Named approvers for leave, comp off, travel and attendance corrections."],
    },
    {
      key: "time", tag: "Time log · Smart entry", title: "Logging time takes one sentence",
      body: "Type “2h on WF-212 yesterday 3pm billable” and the form fills itself. Or start a timer and stop it when done.",
      points: ["Quick entry in plain words fills task, date, time and billing.", "One-tap lengths: 15 minutes to 8 hours.", "Project first, then its tasks; create a new task without leaving the form.", "Timers keep running across reloads and devices."],
    },
    {
      key: "mobile", tag: "Everywhere · Mobile app and notifications", title: "HR in every employee’s pocket",
      body: "WorkFusion comes with a native mobile app for employees, and notifications keep people up to date without opening the website.",
      points: ["Works on the same account and data as the web app.", "Mobile app access is switched on or off per employee.", "Notifications tell people when something needs them or has changed.", "The website also adapts to phone screens."],
    },
  ],
  extras: [
    { title: "Modules on demand", body: "Each module switches on or off per company; switched-off modules disappear from every screen." },
    { title: "Your brand, readable", body: "Each company picks its brand colour with a live preview; text contrast is checked automatically. Dark mode is built in." },
    { title: "Policies that run themselves", body: "Leave accrual, carry forward, pro-rated leave for new joiners and the daily attendance email run on a schedule." },
  ],
  modules: [
    { title: "Home dashboard", line: "The first screen tells each person what matters today.", users: ["Employee", "Admin"], points: ["Check-in and check-out button with a ring showing today’s hours against the shift", "Hours for the last seven days, monthly attendance summary and leave balances", "“My requests”: the status of every leave, travel and correction request", "Tasks, holidays, announcements, birthdays and work anniversaries", "For admins: who is present, late, on leave or on holiday, and a map of check-ins"] },
    { title: "Attendance", line: "Know who is at work, from where, without punching hardware.", users: ["Employee", "Approver", "Admin"], points: ["Check in and out from the browser, with geofencing and face recognition when switched on", "Late marks and early-leave marks from the shift’s grace time", "Attendance corrections for a missed punch, and comp off requests", "Manual attendance, with location or face capture", "Per-employee and monthly reports, and a daily report sent by email", "Shift policies, day off and weekly off rules"] },
    { title: "Leaves", line: "Leave policy that runs itself, from accrual to encashment.", users: ["Employee", "Approver", "Admin"], points: ["Full-day or half-day leave, with the number of days worked out automatically", "Live balance per leave type, and leave encashment requests", "Monthly or yearly accrual, carry forward with a maximum, and waiting periods", "Pro-rated leave for new joiners", "Leave groups apply different policies to different teams", "Every employee’s balance in one grid"] },
    { title: "Time log", line: "Accurate hours per project and client, with as little typing as possible.", users: ["Employee", "Admin"], points: ["Day, week and month views", "Hours logged shown against hours at work, so unlogged time stands out", "Quick entry in plain words, length chips, billable flag and notes", "Timers that survive reloads and devices", "Reports by employee, project, task and dates, exported as CSV or PDF"] },
    { title: "Tasks", line: "Day-to-day work tracking without a separate tool.", users: ["Employee", "Admin"], points: ["Ticket number, description, status, priority, start and due dates", "Assign people and whole teams, and CC those who should stay informed", "Attachments, subtasks, comments, links and a progress chart", "List view with filters, and a drag-and-drop Kanban board", "Custom statuses, teams and several Kanban boards"] },
    { title: "Projects", line: "Group tasks and hours under the client or product they belong to.", users: ["Employee", "Admin"], points: ["Status, priority, dates, people, teams and attachments", "A project page with progress and the hours logged against it", "Billable hours and people per project in the time-log reports"] },
    { title: "Holidays, events, announcements and quick links", line: "Company news reaches exactly the people it is meant for.", users: ["Employee", "Admin"], points: ["Publish holidays, events and announcements with dates, image and document", "Choose who sees it: the whole company, a branch, a user group or named people", "Quick links put the company’s own tools one click away"] },
    { title: "Outstation (travel and on-site work)", line: "Approve travel before it happens and keep attendance honest while people are away.", users: ["Employee", "Approver"], points: ["Request with title, destination, dates, reason and document", "Named approvers decide; the status shows on the employee’s home screen", "Switched on or off per employee"] },
    { title: "Employee services and suggestions", line: "A proper channel for requests and ideas instead of chat messages.", users: ["Employee", "Admin"], points: ["Employees raise requests and send suggestions with a description and document", "Admins approve or reject each one, and a record is kept"] },
    { title: "People and HR records", line: "Every employee record in one place, from joining to exit.", users: ["Admin", "Employee (own profile)"], points: ["Seven-step employee form, quick add, or bulk upload from an Excel template", "Profile tabs for attendance, leave, comp off, travel, corrections and time log", "Awards, career progression, warnings and terminations", "PF (EPFO) and ESIC details", "Branches, departments, designations and user groups"] },
    { title: "Payroll", line: "Salary structures and slips without a separate payroll spreadsheet.", users: ["Admin"], points: ["Salary components as a fixed amount or a percentage of another component", "Salary templates, assigned to people", "Salary slips to view and download as PDF", "Monthly settlements for one-off amounts"] },
    { title: "Visitors", line: "A front-desk register that replaces the paper book.", users: ["Admin"], points: ["Each visitor’s name, contact number, visit reason, description and belongings", "Filter the register by branch and status", "Your own list of visit reasons"] },
    { title: "Company settings", line: "Each company runs its own space, its own way.", users: ["Admin"], points: ["Company profile, plan, user and branch limits, and modules switched on", "Roles and permissions", "Brand colour with live preview, light and dark mode", "Email (SMTP) settings, so mail goes out from the company’s own address"] },
  ],
  screens: [
    { src: "/assets/workfusion/leave-type.webp", width: 1080, height: 792, alt: "Add Leave Type form with accrual, carry forward, encashment and new hire settings", caption: "Leave type rules: accrual, carry forward, encashment, new-hire policy." },
    { src: "/assets/workfusion/shift-policy.webp", width: 1080, height: 870, alt: "Add Shift Policy form with start and end time, grace time and late mark", caption: "Shift policy with grace time and late mark." },
    { src: "/assets/workfusion/salary-component.webp", width: 1080, height: 711, alt: "Add Salary Component form with payslip name and calculation type", caption: "Salary component with its payslip name and calculation type." },
  ],
  buyers: [
    { who: "HR heads", line: "Leave, attendance and HR records that run themselves: accruals, carry forward, approvals and the daily attendance report arrive without anyone chasing." },
    { who: "Founders and CEOs", line: "See who is working today, where, on what, and how many of those hours you can bill, from one screen." },
    { who: "Operations with many branches", line: "Attendance only counts at the right branch, from the right face, and travel is approved before it starts." },
    { who: "IT and security", line: "Design your own roles; nobody sees a page they shouldn’t." },
    { who: "Employees", line: "Everything you need from HR on one home screen, and logging time takes a sentence." },
  ],
  reports: [
    { name: "Daily attendance", shows: "A link to the day’s attendance, sent by email each day", formats: "Email link" },
    { name: "Monthly attendance", shows: "Every employee’s month at a glance", formats: "Screen, CSV, PDF" },
    { name: "Employee calendar", shows: "One person’s attendance month", formats: "Screen, PDF" },
    { name: "Time log report", shows: "Hours by person, project, task and dates; billable split", formats: "Screen, CSV, PDF" },
    { name: "Project breakdown", shows: "Hours, billable hours, people and share per project", formats: "Screen" },
    { name: "Leave balances", shows: "Every employee’s balance per leave type", formats: "Screen, CSV, PDF" },
    { name: "Salary slip", shows: "One month’s pay for one person", formats: "Screen, PDF" },
    { name: "Any list", shows: "Most tables, such as staff, branches or requests", formats: "CSV, PDF" },
  ],
  faqs: [
    { q: "Is it only for big companies?", a: "No. Modules switch on as needed, so a small team can start with attendance and leave and add more later." },
    { q: "Do we need hardware for attendance?", a: "No. Check-in works from the browser, with optional geofence and face recognition." },
    { q: "Is there a mobile app?", a: "Yes, a native app for employees, with notifications. Mobile access can be switched on or off per person." },
    { q: "Can someone check in for a colleague?", a: "Not when face recognition is on: the picture at check-in must match the employee’s reference photo." },
    { q: "Can field staff check in from anywhere?", a: "Yes. Location restriction is a per-employee switch." },
    { q: "Can managers approve from one place?", a: "Yes. Leave, comp off, corrections and travel each have an approval queue, with named approvers per employee." },
    { q: "Can we make our own roles?", a: "Yes. Any number of roles, each with its own rights per module." },
    { q: "Does it replace our task tool?", a: "For day-to-day tracking, yes: tasks, subtasks, comments, Kanban boards, projects and hours together." },
    { q: "How do people sign in?", a: "Email and password with secure tokens; forgotten passwords are reset by email. People are signed out automatically after 15 minutes without activity." },
    { q: "Can it handle several offices?", a: "Yes. Each branch has its own address, map location and radius; notices can target one branch." },
    { q: "Can we get data out?", a: "Yes. Tables export to CSV and PDF; calendars and salary slips download as PDF." },
    { q: "Can it look like our brand?", a: "Yes. Each company picks its brand colour; readability is checked automatically. Dark mode is built in." },
  ],
};
