# 💿 DiskSim Pro

DiskSim Pro is a comprehensive, high-performance **Disk Scheduling Simulation** tool designed to help students and professionals visualize and compare operating system disk I/O algorithms. 

Built with **Next.js 15**, **Firebase**, and **Tailwind CSS**, it provides real-time visualization, performance metrics, and persistent data storage for simulation history.

## ✨ Features

- **Multiple Algorithms**: Simulate and compare FCFS, SSTF, SCAN, C-SCAN, LOOK, and C-LOOK.
- **Real-time Visualization**: Interactive head movement graphs powered by Recharts.
- **Performance Analytics**: Track total head movement, average seek time, and theoretical time complexity.
- **PDF Reports**: Export detailed simulation results, including data tables and visualizations, to professional PDF reports.
- **User Accounts**: Secure authentication via Firebase Auth to save your simulation history.
- **Simulation History**: Persist simulation runs and login history directly to Cloud Firestore.
- **Smart Data Generation**: Automatically generate request queues based on load profiles (Low, High, Clustered, Random).

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database & Auth**: [Firebase (Firestore & Authentication)](https://firebase.google.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **PDF Generation**: [jsPDF](https://rawgit.com/MrRio/jsPDF/master/docs/index.html)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- A Firebase Project

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/disksim-pro.git
   cd disksim-pro
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Firebase:
   Update `src/firebase/config.ts` with your Firebase project credentials.

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 📈 Algorithms Included

| Algorithm | Best Use Case | Time Complexity |
| :--- | :--- | :--- |
| **FCFS** | Low load, simple tasks | O(N) |
| **SSTF** | Minimizing seek time | O(N²) |
| **SCAN** | High load, fair service | O(N log N) |
| **C-SCAN** | Uniform wait times | O(N log N) |
| **LOOK** | Optimization of SCAN | O(N log N) |
| **C-LOOK** | Optimization of C-SCAN | O(N log N) |

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
