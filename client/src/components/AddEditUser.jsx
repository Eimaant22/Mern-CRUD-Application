import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const AddEditUser = ({ fetchUsers }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (id) fetchUser();
  }, [id]);

  const fetchUser = async () => {
    const res = await axios.get(`/api/users/${id}`);
    const u = res.data.data[0];

    setname(u.name);
    setEmail(u.email);
    setPassword(u.password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = { name, email, password };

    if (id) {
      await axios.put(`/api/users/${id}`, user);
    } else {
      await axios.post('/api/users', user);
      fetchUsers();
    }

    navigate('/users');
  };

  return (
    <div>
      <h2 className="text-xl font-bold">{id ? 'Edit' : 'Add'} User</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label>Name</label>
          <input type="text" value={name} required
            onChange={(e) => setname(e.target.value)}
            className="border w-full px-2 py-2 rounded" />
        </div>

        <div className="mb-4">
          <label>Email</label>
          <input type="email" value={email} required
            onChange={(e) => setEmail(e.target.value)}
            className="border w-full px-2 py-2 rounded" />
        </div>

        <div className="mb-4">
          <label>Password</label>
          <input type="password" value={password} required
            onChange={(e) => setPassword(e.target.value)}
            className="border w-full px-2 py-2 rounded" />
        </div>

        <button className="bg-blue-500 text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  );
};

export default AddEditUser;