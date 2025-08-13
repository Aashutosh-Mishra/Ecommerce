import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import Home from "./components/Home";
import Products from "./components/Products";
import Cart from "./components/Cart";
import NotFound from "./components/NotFound";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import ProductItemDetails from "./components/ProductItemDetails";
import CartContext from "./context/CardContext";
import { Component } from "react";

class App extends Component {
  state = { cartList: [], }
  addCartItem =product=>{
    this.setState(prevState =>({
      cartList:[...prevState.cartList, product]
    }))
  }
  deleteCartItem = () => {}
  render() {
    const { cartList } = this.state;
    return (
      <BrowserRouter>
        <CartContext.Provider
          value={{
            cartList,
            addCartItem: this.addCartItem,
            deleteCartItem: this.deleteCartItem,
            
          }}
        >
          <Routes>
            <Route exact path="/login" element={<LoginForm />} />
            <Route
              exact
              path="/"
              element={
                <ProtectedRoute>
                  {" "}
                  <Home />{" "}
                </ProtectedRoute>
              }
            />
            {/* <ProductedRoute /> */}
            <Route
              exact
              path="/products"
              element={
                <ProtectedRoute>
                  <Products />
                </ProtectedRoute>
              }
            />

            <Route
              exact
              path="/products/:id"
              element={<ProductItemDetails />}
            />
            <Route
              exact
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />
            {/* <NotFound /> */}
            <Route path="*" element={<NotFound />} />
            {/* <Route path="*" element={redirect('/not-found')} /> */}
          </Routes>
        </CartContext.Provider>
      </BrowserRouter>
    );
  }
}

export default App;
