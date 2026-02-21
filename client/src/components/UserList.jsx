import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const UserList = ({ users, deleteUser, fetchUsers }) => {
  const navigate = useNavigate();

  const editUser = (id) => {
    navigate(`/edit-user/${id}`);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className='mt-10'>
      <div className='flex justify-between'>
        <h2 className="text-xl font-bold">User List</h2>
        <Link to="/add-user" className="bg-blue-500 text-white px-2 py-1 rounded">Add User</Link>
      </div>

      <table className="table-auto w-full mt-10">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users?.length ? (
            users.map((user) => (
              <tr key={user._id}>
                <td className="border px-4 py-2 text-center">{user.name}</td>
                <td className="border px-4 py-2 text-center">{user.email}</td>
                <td className="border px-4 py-2 flex justify-center gap-2">
                  <button className="bg-blue-500 text-white px-2 py-1 rounded"
                    onClick={() => editUser(user._id)}>
                    Edit
                  </button>

                  <button className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => deleteUser(user._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <td colSpan={3} className="text-center py-4">No Data Found</td>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;