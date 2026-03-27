import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Product from "./components/Product";
import Cartlist from "./components/Cartlist";

function App() {
  return (
    <>
      {/* 🌐 Main Container */}
      <div className="min-h-screen bg-gray-900 text-gray-100 font-[Poppins,sans-serif]">
        {/* 🔝 Fixed Header */}
        <Header />

        {/* 🛒 Page Routes */}
        <main className="pt-24 pb-10 px-6">
          <Routes>
            <Route path="/" element={<Product />} />
            <Route path="/cart" element={<Cartlist />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
