import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Reports from "./pages/Reports/Reports";
import Statistics from "./pages/Statistics/Statistics";
import UserDetails from "./pages/UserDetails/UserDetails";
import PaymentDetails from "./pages/PaymentDetails/PaymentDetails";
import DeviceDetails from "./pages/DeviceDetails/DeviceDetails";

import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route element={<AdminLayout />}>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

        <Route
          path="/statistics/:appId"
          element={<Statistics />}
        />
      </Route>

      <Route
        path="*"
        element={
          <Navigate
            to="/login"
            replace
          />
        }
      />

      <Route
        path="/user-details"
        element={<UserDetails />}
      />

      <Route
        path="/payment-details"
        element={<PaymentDetails />}
      />

      <Route
        path="/device-details"
        element={<DeviceDetails />}
      />
    </Routes>
  );
}

export default App;