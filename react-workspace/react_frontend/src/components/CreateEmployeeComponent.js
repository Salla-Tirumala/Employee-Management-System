import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../services/EmployeeService';

function CreateEmployeeComponent() {
    let navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const saveEmployee = (e) => {
        e.preventDefault();

        // Simple validation
        if (!firstName.trim() || !lastName.trim() || !email.trim()) {
            setError("All fields are required.");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        const employee = { firstName, lastName, email };

        EmployeeService.createEmployee(employee)
            .then(() => {
                navigate('/employees');
            })
            .catch(err => {
                console.error("Error creating employee:", err);
                setError("Something went wrong. Please try again.");
            });
    };

    const cancel = () => {
        navigate('/employees');
    };

    return (
        <div className="container mt-3">
            <div className="row">
                <div className="card col-md-6 offset-md-3 offset-md-3">
                    <h3 className="text-center">Add Employee</h3>
                    <div className="card-body">
                        <form>
                            {error && <div className="alert alert-danger">{error}</div>}

                            <div className="form-group my-2">
                                <label>First Name:</label>
                                <input
                                    placeholder="First Name"
                                    name="firstName"
                                    className="form-control"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                />
                            </div>
                            <div className="form-group my-2">
                                <label>Last Name:</label>
                                <input
                                    placeholder="Last Name"
                                    name="lastName"
                                    className="form-control"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                />
                            </div>
                            <div className="form-group my-2">
                                <label>Email:</label>
                                <input
                                    placeholder="Email"
                                    name="email"
                                    className="form-control"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <button className="btn btn-success" onClick={saveEmployee}>Save</button>
                            <button className="btn btn-danger" onClick={cancel} style={{ marginLeft: "10px" }}>Cancel</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CreateEmployeeComponent;
