import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import SalesLayoutNew from "./layouts/Salespagelayout";
import SalesDashboard from "./pages/SalesDashboard";

function App() {
  return (
    <Router>
      <Routes>
        {/* Work Dashboard */}
        <Route
          path="/"
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          }
        />

        {/* Sales Dashboard */}
        <Route
          path="/sales"
          element={
            <SalesLayoutNew>
              <SalesDashboard />
            </SalesLayoutNew>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
