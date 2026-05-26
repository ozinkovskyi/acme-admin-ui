import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { Workflows } from "./pages/Workflows";
import { Users } from "./pages/Users";
import { Billing } from "./pages/Billing";

export function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white px-6 py-3 flex items-center gap-8">
        <h1 className="font-semibold text-gray-900">Acme Admin</h1>
        <nav className="flex gap-4 text-sm">
          <NavLink to="/" end className={navClass}>Dashboard</NavLink>
          <NavLink to="/workflows" className={navClass}>Workflows</NavLink>
          <NavLink to="/users" className={navClass}>Users</NavLink>
          <NavLink to="/billing" className={navClass}>Billing</NavLink>
        </nav>
      </header>
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/workflows" element={<Workflows />} />
          <Route path="/users" element={<Users />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function navClass({ isActive }: { isActive: boolean }) {
  return isActive ? "text-blue-600 font-medium" : "text-gray-600 hover:text-gray-900";
}
