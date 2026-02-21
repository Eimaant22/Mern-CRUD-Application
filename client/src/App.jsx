import './App.css'
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Route, Link, Routes } from 'react-router-dom';

import UserList from './components/UserList';
import ProductList from './components/ProductList';
import AddEditProduct from './components/AddEditProduct';
import AddEditUser from './components/AddEditUser';

const App = () => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  axios.defaults.baseURL = 'http://localhost:5000';

  useEffect(() => {
    fetchUsers();
    fetchProducts();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/users');
      setUsers(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get('/api/products');
      setProducts(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteUser = async (id) => {
    await axios.delete(`/api/users/${id}`);
    fetchUsers();
  };

  const deleteProduct = async (id) => {
    await axios.delete(`/api/products/${id}`);
    fetchProducts();
  };

  return (
    <div className="mx-auto h-[screen]">
      <Router>
        <div className="flex flex-row bg-black py-4 px-4 justify-between items-center">
          <h1 className="text-3xl font-bold text-white">MERN Blog App</h1>

          <div className="flex">
            <Link to="/" className="bg-gray-500 text-white px-2 py-1 rounded mr-4">
              Home
            </Link>

            <Link to="/users" className="bg-blue-500 text-white px-2 py-1 rounded mr-4">
              Users
            </Link>

            <Link to="/products" className="bg-blue-500 text-white px-2 py-1 rounded">
              Products
            </Link>
          </div>
        </div>

        <div className="mx-auto w-1/2 mt-20">
          <Routes>
            <Route path="/" element={'Write Blogs'} />
            <Route path="/users" element={<UserList users={users} fetchUsers={fetchUsers} deleteUser={deleteUser} />} />
            <Route path="/products" element={<ProductList products={products} fetchProducts={fetchProducts} deleteProduct={deleteProduct} />} />
            <Route path="/add-product" element={<AddEditProduct fetchProducts={fetchProducts} />} />
            <Route path="/add-user" element={<AddEditUser fetchUsers={fetchUsers} />} />
            <Route path="/edit-product/:id" element={<AddEditProduct fetchProducts={fetchProducts} />} />
            <Route path="/edit-user/:id" element={<AddEditUser fetchUsers={fetchUsers} />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
};

export default App;