import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import ProductList from "./components/ProductList";
import ProductView from "./components/ProductView";

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductView />} />
        </Routes>
      </Router>
    </Provider>
  );
};

export default App;
