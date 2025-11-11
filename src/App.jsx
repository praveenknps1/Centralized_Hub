import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import { store, persistor } from "./Redux/store";  // ✅ import your RTK store and persistor

import Login from "./components/login";
import Signup from "./components/signup";
import Home from "./components/homepage";
import Products from "./components/products";
import UnderMaintenance from "./components/underMaintenances";
import Cart from "./components/cartpage";
import OrderSuccess from "./components/Ordersuccess";
import PaymentMethod from "./components/payment";
import Service from "./components/service";
import ServiceDetails from "./components/servicedetails";
import Recipes from "./components/recipes";

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/home" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/service" element={<Service />} />
            <Route path="/servicedetails" element={<ServiceDetails />} />
            <Route path="/recipe" element={<Recipes />} />
            <Route path="/later" element={<UnderMaintenance />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/success" element={<OrderSuccess />} />
            <Route path="/payment" element={<PaymentMethod />} />
          </Routes>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
