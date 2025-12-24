# Weldeamlak — Personal Portfolio

A modern single-page personal portfolio built with React.  
This project is currently **under active development** and is intended to showcase UI/UX design, frontend skills, and selected projects.

---

## 🚧 Project Status

⚠️ **In Development**

- Core layout and navigation are implemented
- UI/UX components are being refined
- Content and projects are still being added
- Admin dashboard (if any) is planned as a **UI/UX case study**, not a live CMS

---

## ✨ Planned & Implemented Features

### Implemented
- Single-page layout with smooth scroll navigation
- Active navbar link highlighting
- Light / Dark theme toggle
- Floating Back-to-Top button
- Responsive design structure
- Clean component-based architecture

### Planned
- Final UI polish and animations
- Complete project case studies
- Skill categorization and refinement
- Optional dashboard UI (design/demo only)

---

## 🧱 Tech Stack

- **Frontend:** React
- **Routing:** react-router-dom
- **Icons:** lucide-react
- **Styling:** CSS (custom variables & transitions)

---

## 📁 Project Structure (Simplified)

src/
├─ assets/
├─ components/
│ ├─ navbar/
│ ├─ backToTop/
│ └─ shared components
├─ context/
│ └─ ThemeContext.jsx
├─ layouts/
│ └─ MainLayout.jsx
├─ pages/
│ ├─ HomePage.jsx
│ └─ sections/
│ ├─ HeroSection.jsx
│ ├─ AboutSection.jsx
│ ├─ ServiceSection.jsx
│ ├─ ProjectSection.jsx
│ ├─ SkillSection.jsx
│ └─ ContactSection.jsx
├─ styles/
│ ├─ global.css
│ └─ variable.css

---

## 🧭 Section Navigation

The portfolio uses smooth scrolling to navigate between sections.  
Each section must have a matching `id`:

- `home`
- `about`
- `service`
- `project`
- `skill`
- `contact`

Example:
```jsx
<section id="about">
  ...
</section>

## Getting Started (Development)
Prerequisites

Node.js (v16 or higher)

npm 

##Install Dependencies
npm install

Run Development Server
npm run dev    




