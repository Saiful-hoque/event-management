import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
//import Dashboard from "./pages/Dashboard";
import EventDetails from "./pages/EventDetails";
import OrderPage from "./pages/OrderPage";
import NotFound from "./pages/NotFound";

// PrivateRoute Component
const PrivateRoute = ({ children }) => {

  const { user, loading } = useAuth();

  // Loading state দেখাবে
  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-xl font-semibold">Loading...</p>
    </div>
  );

  // যদি user logged in থাকে তাহলে children দেখাবে, না হলে login page এ redirect
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Navbar */}
        <Navbar />

        {/* Routes */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/order/:id" element={
              <PrivateRoute>
                <OrderPage />
              </PrivateRoute>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
