# Niyantra AI

**Niyantra AI** is a premium, data-dense supply chain and global logistics intelligence platform. Designed with an "Institutional Marble & Mahogany" aesthetic, this platform provides high-fidelity, real-time risk analysis and interactive visual workflows for tracking international supply chain events.

https://niyantra-ai.vercel.app/

## Features

- **Interactive 3D Globe Visualization**: Explore global supply chains with a procedural, high-fidelity Earth model, complete with dense animated trade routes and interactive country nodes.
- **Real-Time Data Intelligence**: Integrated with live data sources (including the GNews API) to display emerging supply chain disruptions, geopolitical events, and product alerts in real-time.
- **Comprehensive Risk Analysis Workflows**:
  - **Financial Risk Modeling**: Real-time evaluation of economic and financial factors impacting worldwide logistics.
  - **Industry-Specific Breakdowns**: Detailed panels pinpointing risks affecting specific industry vectors.
  - **Logistics & Transport Monitoring**: Premium 2D and 3D logistics monitoring.
- **Simulation Sandbox**: Interactively simulate varying levels of supply chain volatility to project outcomes and receive automated optimization recommendations.
- **Premium Institutional Aesthetic**: Features custom marble-vein backgrounds, sophisticated muted color palettes, and tight UI/UX designed for authoritative, high-density data presentation without compromises.

## Tech Stack

This project is built using modern web development practices and cutting-edge presentation technologies:
- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS & Vanilla CSS (custom dynamic design system)
- **3D Graphics:** Three.js & `react-globe.gl`
- **UI Components:** Lucide React (icons), Recharts (data visualization)
- **State Management:** React Context / Hooks
- **Live APIs:** GNews API integration and procedural risk engine simulation

## Getting Started

### Prerequisites

Ensure you have Node.js and NPM (or Yarn) installed on your system.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/kushagrjoshi777/Niyantra-AI.git
   ```
2. Navigate to the project directory:
   ```bash
   cd Niyantra-AI
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

Ensure any required API Keys (e.g. `VITE_GNEWS_API_KEY`) are present in a local `.env` file for live feed integrations.

To run the development server:

```bash
npm run dev
```

Visit the provided local link (typically `http://localhost:5173`) in your browser to view the interactive application. 

### Building for Production

To create a production-ready build:

```bash
npm run build
```

The optimized code will be available in the `dist` folder and ready for deployment.
