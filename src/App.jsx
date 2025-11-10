import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Product from "./components/Product";
import Cartlist from "./components/Cartlist";
function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/cart" element={<Cartlist />} />
      </Routes>
    </div>
  );
}

export default App;
