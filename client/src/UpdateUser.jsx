import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const UpdateUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:3001/getUser/${id}`)
      .then(result => {
        const user = result.data;
        setName(user.name);
        setEmail(user.email);
        setAge(user.age);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
        alert("Failed to fetch user data.");
      });
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:3001/updateUser/${id}`, { name, email, age })
      .then(res => {
        // alert("User updated successfully!");
        navigate("/"); // redirect to home or users list
      })
      .catch(err => {
        console.error(err);
        alert("Failed to update user.");
      });
  };

  const handleCancel = () => {
    navigate("/"); // redirect to home or users list
  };

  if (loading) return <div className="vh-100 d-flex justify-content-center align-items-center">Loading...</div>;

  return (
    <div className="d-flex vh-100 bg-light justify-content-center align-items-center">
      <div className="w-50 bg-white shadow-lg rounded-4 p-4">
        <h3 className="fw-bold text-center mb-4">Update User</h3>

        <form className="needs-validation" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              className="form-control form-control-lg"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              placeholder="Enter email"
              className="form-control form-control-lg"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Age</label>
            <input
              type="number"
              placeholder="Enter age"
              className="form-control form-control-lg"
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <div className="d-flex justify-content-between mt-4">
            <button
              type="button"
              className="btn btn-outline-secondary px-4 py-2"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-success px-4 py-2">
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;
