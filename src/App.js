import React from 'react';
import Home from './components/Home';
import Register from './components/Register';
import Login from './components/Login';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  return (
    <div>
      <h1>Sprint Planning React App</h1>
      <Home />
      <Register />
      <Login />
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;