import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";


const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001")
      .then(result => setUsers(result.data))
      .catch(e => console.log(e));
  }, [])
  const handleDelete = (id) => {
    axios.delete("http://localhost:3001/deleteUser/" + id)
      .then(res => {
        console.log(res)
        window.location.reload();
      })
      .catch(e => console.log(e))
  }

  return (
    <div className="d-flex vh-100 bg-light justify-content-center align-items-center">
      <div className="w-75 bg-white shadow-lg rounded p-4">

        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="m-0 fw-bold">User Management</h3>
          <Link to="/create">
            <button className="btn btn-primary px-3">+ Add User</button>
          </Link>
        </div>

        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td className="text-center">
                  <Link to={`/update/${user._id}`}>
                    <button className="btn btn-warning btn-sm me-2">
                      Update
                    </button>
                  </Link>
                  <button
                    className="btn btn-danger btn-sm 800px:py-10p"
                    onClick={(e) => handleDelete(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default Users;
