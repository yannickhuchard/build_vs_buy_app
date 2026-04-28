# Strategic Tech Investment Engine

A deterministic, multi-criteria decision model and presentation suite for technology governance. This toolkit helps organizations answer the classic strategic question: **Should you Build, Buy, Rent, or Partner?**

By evaluating over 40 distinct strategic, technical, and operational criteria, the engine calculates weighted utility scores and provides a clear, data-driven recommendation with a computed confidence score.

---

## 🌟 Features

### 1. Interactive Assessment Wizard (Web App)
- **Multi-step Evaluation**: Step-by-step wizard capturing inputs across strategy, capability, risk, and finances.
- **Dynamic Utility Scoring**: Real-time calculation of candidate scores (Build vs Buy vs Rent vs Partner).
- **Persistent State**: Decisions are saved locally, allowing you to review past evaluations on the dashboard.
- **Premium Monochrome UI**: A sleek, dark-mode focused interface with subtle blue accents and custom grid designs.
- **Multilingual Support (i18n)**: Fully translated UI and metrics in 7 languages (English, French, Spanish, German, Dutch, Italian, Luxembourgish) via `i18next`.

### 2. Cinematic Executive Presentation
- **Jaw-Dropping Aesthetics**: A fully programmatic presentation built with HTML5, CSS3, and GSAP.
- **Animated Aurora Background**: Dynamic, slow-moving mesh gradients featuring deep glowing blues and cyans.
- **Kinetic Typography**: Advanced word-by-word staggered reveals using `SplitType`.
- **Glassmorphism**: Frosted glass panels and 3D parallax floating effects.
- **Integrated Audio & Captions**: Synchronized Text-to-Speech narration with perfectly timed manual captioning.

---

## 🧠 Under the Hood (Agent Skill)

This application is built upon the **`build_vs_buy`** agent skill, which provides the formalized methodology and structure for the technology governance decision model. It defines the exact criteria variables, the weighting mechanisms, and the evaluation hypotheses that drive the interactive wizard's computations.

You can install and use this skill in your own agentic workflows:
```bash
npx skills add yannickhuchard/build_vs_buy
```

🔗 **Skill Repository:** [https://github.com/yannickhuchard/build_vs_buy](https://github.com/yannickhuchard/build_vs_buy)

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- A local web server (e.g., Python's `http.server` or VS Code Live Server)

### Running the Web App

The main assessment engine is a React application built with Vite.

1. **Navigate to the app directory:**
   ```bash
   cd app
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```
4. **Open in Browser:**
   Navigate to the URL provided in your terminal (usually `http://localhost:5173`).

---

### Running the Cinematic Presentation

The presentation is a standalone, programmatic GSAP animation designed for high-end showcases.

1. **Navigate to the project root directory:**
   ```bash
   cd path/to/build_vs_buy_app
   ```
2. **Start a local static server:**
   Because the presentation loads local audio and SVG assets, it must be served over HTTP (not the `file://` protocol). You can easily start a server using Python:
   ```bash
   python -m http.server 8080
   ```
3. **Open the Presentation:**
   Open your browser and navigate to: [http://localhost:8080/presentation.html](http://localhost:8080/presentation.html)
4. **Start the Show:**
   Click anywhere on the web page to trigger the GSAP timeline and audio playback. Sit back and watch the data decide!

---

## 👨‍💻 Author

Designed and developed by **Yannick HUCHARD**  
🌐 [https://yannickhuchard.com](https://yannickhuchard.com)
