import { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const CreateUser = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const navigate = useNavigate();

    const Submit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:3001/createUser', { name, email, age })
            .then((result) => {
                console.log(result)
                navigate('/')
            })
            .catch((err) => console.log(err));
    };

    return (
        <div className="d-flex vh-100 bg-light justify-content-center align-items-center">
            <div className="w-50 bg-white shadow-lg rounded-4 p-4">
                <h3 className="fw-bold text-center mb-4">Add New User</h3>

                <form onSubmit={Submit}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Full Name</label>
                        <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="Enter full name"
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Email Address</label>
                        <input
                            type="email"
                            className="form-control form-control-lg"
                            placeholder="Enter email"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-semibold">Age</label>
                        <input
                            type="number"
                            className="form-control form-control-lg"
                            placeholder="Enter age"
                            onChange={(e) => setAge(e.target.value)}
                            required
                        />
                    </div>

                    <div className="d-flex justify-content-between mt-4">
                        <button className="btn btn-outline-secondary px-4 py-2">
                            Cancel
                        </button>
                        <button className="btn btn-success px-4 py-2">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateUser;
