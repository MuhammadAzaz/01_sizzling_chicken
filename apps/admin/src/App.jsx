// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import LoginPage from "./pages/admin-login-page";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/login" element={<LoginPage />} />
//         {/* placeholder until dashboard is ready */}
//         <Route path="/" element={<LoginPage />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PageShell from "./components/layout/PageShell";

// pages
import LoginPage from "./pages/admin-login-page";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public route → NO sidebar/topbar */}
        <Route path="/" element={<LoginPage />} />

        {/* Admin routes → wrapped in PageShell (sidebar/topbar) */}
        <Route
          path="/*"
          element={
            <PageShell>
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/users" element={<Users />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </PageShell>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}