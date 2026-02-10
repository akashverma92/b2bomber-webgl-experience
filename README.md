
# ✈️ AEROZONE - B-2 Stealth Experience

![Project Banner](https://img.shields.io/badge/Status-Classified-black?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B33030?style=for-the-badge&logo=vite&logoColor=white)

> "Dominating the skies with unmatchable precision and stealth capabilities."

## 📖 Project Description

**AEROZONE** is an immersive 3D landing page experience centered around the legendary B-2 Spirit Stealth Bomber. 

Unlike traditional websites that rely on static images or heavy video files, this project renders a fully interactive 3D scene directly in the browser. The B-2 bomber is generated **procedurally** using mathematically defined shapes, meaning there are no heavy 3D model files to download, ensuring instant load times.

This project bridge the gap between web design and game development, offering a cinematic "scroll-telling" experience where the user drives the narrative flight path while retaining interactive control.

### Why this project?
- **To challenge web standards**: Moving away from flat, static layouts to dynamic, spatial experiences.
- **Performance First**: Demonstrating that high-fidelity 3D does not require massive asset downloads.
- **Interactive Storytelling**: Using scroll position to control time and animation timelines (Scroll-driven animation).

---

## ✨ Features

- **🛩️ Procedural B-2 Model**: The aircraft is built programmatically using `THREE.Shape` and `extrudeGeometry`, creating a lightweight, stylized, and performant model without external assets.
- **📜 Multi-Stage Mission Path**: 
  - The flight path is coupled to the scrollbar, taking the user on a zig-zag reconnaissance mission.
  - **Phase 1**: Takeoff & Diagonal Climb (Left-Bottom to Right-Top).
  - **Phase 2**: High Altitude Cruise (Right-Top to Left-Top).
  - **Phase 3**: Tactical Descent (Left-Top to Right-Bottom).
- **🎮 Interactive Piloting**: 
  - Real-time mouse interaction allows the user to bank, pitch, and yaw the aircraft controls, layering "pilot input" on top of the automated mission path.
  - Implements smooth linear interpolation (Lerp) for simulated weight and inertia.
- **🌌 Atmospheric Environment**: 
  - Dynamic starfield particle system.
  - Volumetric fog simulation for depth.
  - Cinematic lighting with dramatic rim lights and engine exhaust glows.
- **⚡ Modern Stack**: Built with Vite and Tailwind CSS v4 for lightning-fast development and production builds.

---

## 🛠️ Technology Stack

- **Core**: [React 18](https://reactjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **3D Engine**: [Three.js](https://threejs.org/) via [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- **3D Helpers**: [@react-three/drei](https://github.com/pmndrs/drei)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)

---

## 🚀 How to Install and Run

Follow these steps to deploy the stealth bomber locally on your machine.

**Prerequisites**: Ensure you have Node.js (v16+) installed.

1. **Clone the Repository**
   ```bash
   git clone https://github.com/akashverma92/b2bomber-webgl-experience.git
   ```

2. **Navigate to the Directory**
   ```bash
   cd b2bomber-webgl-experience
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Start the Development Server**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   Visit `http://localhost:5173` (or the port shown in your terminal) to view the application.

---

## 🕹️ How to Use

The experience is designed to be intuitive:

1.  **Scroll to Fly**: Use your mouse wheel or trackpad to scroll down. This advances the "mission timeline," moving the aircraft through its diverse flight path segments.
2.  **Take Control**: Move your cursor around the screen.
    *   **Move Left/Right**: Rolls the aircraft (banks) and turns (yaws).
    *   **Move Up/Down**: Controls the pitch (nose up/down) and slight altitude adjustments.
3.  **Explore**: Read the technical readouts and HUD elements overlaid on the screen as you fly through the sections.

---

## 🤝 How to Contribute

Contributions are welcome! If you'd like to add features (like missile bays, landing gear animation, or sound effects):

1.  **Fork** the project.
2.  Create your **Feature Branch** (`git checkout -b feature/AmazingFeature`).
3.  **Commit** your changes (`git commit -m 'Add some AmazingFeature'`).
4.  **Push** to the branch (`git push origin feature/AmazingFeature`).
5.  Open a **Pull Request**.

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👤 Credits

**Akash Verma** - *Lead Developer*

*   GitHub: [@akashverma92](https://github.com/akashverma92)

---

*Made with 🖤 and ☕ by a developer who loves things that fly.*
