import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import ProtectedRoute from "./components/protected";
import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import CreateBlog from "./pages/createblog";
import EditBlog from "./pages/editblog";
import BlogDetails from "./pages/blogdetails";
import Profile from "./pages/profile";
import { AuthProvider } from "./context/authcontext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/blog/:id" element={<BlogDetails />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-blog" element={<CreateBlog />} />
            <Route path="/edit-blog/:id" element={<EditBlog />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>

      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;