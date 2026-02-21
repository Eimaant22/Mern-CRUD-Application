import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const AddEditProduct = ({ fetchProducts }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    const res = await axios.get(`/api/products/${id}`);
    const p = res.data.data[0];

    setName(p.name);
    setDescription(p.description);
    setPrice(p.price);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = { name, description, price: Number(price) };

    if (id) {
      await axios.put(`/api/products/${id}`, product);
    } else {
      await axios.post('/api/products', product);
      fetchProducts();
    }

    navigate('/products');
  };

  return (
    <div>
      <h2 className="text-xl font-bold">{id ? 'Edit' : 'Add'} Product</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label>Name</label>
          <input type="text" value={name} required
            onChange={(e) => setName(e.target.value)}
            className="border w-full px-2 py-2 rounded" />
        </div>

        <div className="mb-4">
          <label>Description</label>
          <textarea value={description} required
            onChange={(e) => setDescription(e.target.value)}
            className="border w-full px-2 py-2 rounded" />
        </div>

        <div className="mb-4">
          <label>Price</label>
          <input type="number" value={price} required
            onChange={(e) => setPrice(e.target.value)}
            className="border w-full px-2 py-2 rounded" />
        </div>

        <button className="bg-blue-500 text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  );
};

export default AddEditProduct;