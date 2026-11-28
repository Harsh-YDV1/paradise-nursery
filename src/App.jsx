
import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate
} from 'react-router-dom';

import { Provider } from 'react-redux';
import store from './store/store';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import CartItem from './pages/CartItem';
import './App.css';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <h1>Welcome to Paradise Nursery</h1>
      <button onClick={() => navigate('/products')}>
        Get Started
      </button>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/cart" element={<CartItem />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
