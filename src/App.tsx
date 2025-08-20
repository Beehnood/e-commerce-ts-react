import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Store from "./pages/Store";
import MainLayoute from "./layout/MainLayoute";
import Container from "./components/Container";
import Products from "./pages/Products";
import { Cart } from "./pages/Cart";
import { ShoppingCartProvider } from "./context/ShopingCartContext";

function App() {
  return (
    <>
      <ShoppingCartProvider>
        <MainLayoute>
          <Container>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/store" element={<Store />} />
              <Route path="/product/:id" element={<Products />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </Container>
        </MainLayoute>
      </ShoppingCartProvider>
    </>
  );
}

export default App;
