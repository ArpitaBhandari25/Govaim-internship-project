// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Sidebar from './components/Sidebar';
// import Dashboard from './pages/Dashboard';
// import LegislativeTracker from './pages/LegislativeTracker';
// import StakeholderNetwork from './pages/StakeholderNetwork';
// import Landing from './pages/Landing';
// import Login from './pages/Auth/Login';
// import Register from './pages/Auth/Register';
// // import UploadPage from './pages/UploadPage';
// import CSVGraphGenerator from './pages/CSVGraphGenerator';

// // In your router configuration

// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen">
//         <Routes>
         
//           <Route path="/" element={<Landing />} />
//           <Route path="/auth/login" element={<Login />} />
//           <Route path="/auth/register" element={<Register />} />
//           <Route path="/app/*" element={<AppLayout />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// function AppLayout() {
//   // This is where we'll add authentication check later
//   return (
//     <div className="flex min-h-screen">
//       <Sidebar />
//       <main className="flex-1 p-8 bg-gray-50">
//         <Routes>
//           <Route path="/csv-graph" element={<CSVGraphGenerator />} />
//           <Route path="/legislative" element={<LegislativeTracker />} />
//           <Route path="/network" element={<StakeholderNetwork />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import LegislativeTracker from './pages/LegislativeTracker';
import StakeholderNetwork from './pages/StakeholderNetwork';
import Landing from './pages/Landing';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import CSVGraphGenerator from './pages/CSVGraphGenerator';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/app/*" element={<AppLayout />} />
          <Route path="*" element={<Navigate to="/" />} /> {/* Redirect unknown routes */}
        </Routes>
      </div>
    </Router>
  );
}

function AppLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8 bg-gray-50">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/csv-graph" element={<CSVGraphGenerator />} />
          <Route path="/legislative" element={<LegislativeTracker />} />
          <Route path="/network" element={<StakeholderNetwork />} />
          <Route path="*" element={<Navigate to="/app/" />} /> {/* Redirect unknown app routes */}
        </Routes>
      </main>
    </div>
  );
}

export default App;
