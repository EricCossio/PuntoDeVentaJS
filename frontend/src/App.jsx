import { BrowserRouter, Routes,Route } from 'react-router';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>}/>
        <Route path="/login" element={<h1><LoginPage/></h1>}/>
        <Route path="/register" element={<h1><RegisterPage/></h1>}/>
        <Route path="/profile" element={<h1>Profile</h1>}/>
        <Route path="/products" element={<h1>Products</h1>}/>
        <Route path="/add-products" element={<h1>Add Products</h1>}/>
        <Route path="/update-products" element={<h1>Update Products</h1>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
