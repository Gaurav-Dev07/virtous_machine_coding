import React from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductList from "./pages/ProductList/ProductList";
import ReviewSection from "./pages/ReviewSection/ReviewSection";
import { ProductsProvider } from "./core/context/ProductsContext";

function App() {
  return (
    <ProductsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/reviews/:id" element={<ReviewSection />} />
        </Routes>
      </BrowserRouter>
    </ProductsProvider>
  );
}

export default App;
