import { BrowserRouter, Routes, Route } from "react-router"
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import { AuthProvider } from "./context/AuthContext";


function App() {
  return (
    <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route path="/profile" element={<h1>Profile</h1>} />
        <Route path="/products" element={<h1>Products</h1>} />
        <Route path="/add-product" element={<h1>Add Product</h1>} />
        <Route path="/id" element={<h1>Update Product</h1>} />
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;