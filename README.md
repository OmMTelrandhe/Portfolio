# Interactive 3D Portfolio - Om Telrandhe

Welcome to my portfolio! This is a modern, immersive, and interactive 3D web application built with **React**, **Three.js**, and **Framer Motion**. It features a unique "ride" experience where users can navigate through my professional journey in a stylized 3D environment.

## 🚀 Experience the Ride
Instead of a traditional static scrolling page, this portfolio offers an interactive 3D journey. Users can "get on a ride" and explore sections like Education, Projects, and Experience as they drive through a virtual 3D road.

## 🛠️ Tech Stack
- **Frontend**: React.js, Tailwind CSS (for layout/utility)
- **3D Graphics**: Three.js, React Three Fiber
- **3D Models**: Krea
- **Animations**: Framer Motion, GSAP
- **Icons**: Lucide React
- **Contact Form**: EmailJS
- **Routing**: React Router DOM
- **Deployment**: Vercel/Netlify

## ✨ Key Features
- **3D Scene Navigation**: Interactive Three.js environment with high-quality 3D assets.
- **Dynamic Content Sections**:
    - **About Me**: Deep dive into my background and passion for technology.
    - **Projects**: Detailed project cards with live demo and GitHub links (Messmate, Paisa Controller).
    - **Experience**: Timeline of professional background and internships.
    - **Contact**: A functional glassmorphism contact form integrated with EmailJS.
- **View Resume**: Direct access to my latest CV in a browser view mode.
- **Glassmorphism UI**: Modern, sleek design with blurred backgrounds and neon accents.
- **Responsive Design**: Tailored experience for different screen sizes using `clamp()` and media queries.

## 📥 Getting Started
To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/OmMTelrandhe/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your EmailJS credentials:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

## 📂 Project Structure
- `src/components/`: Modular React components (About, Contact, Experience, Projects).
- `src/App.jsx`: Main routing and Three.js scene orchestration.
- `src/index.css`: Global design system and custom animations.
- `public/`: Assets like 3D models (`.glb`), textures, and the resume PDF.

---
Built with 💙 by [Om Telrandhe](https://github.com/OmMTelrandhe)
