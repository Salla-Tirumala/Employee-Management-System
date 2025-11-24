import React, { Component } from 'react';
import EmployeeService from '../services/EmployeeService';
import { Link } from 'react-router-dom';

class EmployeeList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            employees: []
        };
    }

    componentDidMount() {
        EmployeeService.getEmployees()
            .then((res) => {
                console.log("Fetched employees:", res.data); // debug
                this.setState({ employees: res.data });
            })
            .catch(error => {
                console.error("Error fetching employees:", error);
            });
    }

    deleteEmployee = (id) => {
        EmployeeService.deleteEmployee(id).then(() => {
            this.setState({
                employees: this.state.employees.filter(emp => emp.id !== id)
            });
        }).catch(error => {
            console.error("Delete failed:", error);
        });
    }

    render() {
        return (
            <div>
                <h3 className="text-center mt-3">Employees List</h3>
                <div className="row mt-5">
                    <Link to="/add-employee" className="btn btn-outline-primary mt-4 w-100 my-4">
                        Add Employee
                    </Link>
                    <table className="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>FirstName</th>
                                <th>LastName</th>
                                <th>Email</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.state.employees.map(employee =>
                                <tr key={employee.id}>
                                    <td>{employee.id}</td>
                                    <td>{employee.firstName}</td>
                                    <td>{employee.lastName}</td>
                                    <td>{employee.email}</td>
                                    <td>
                                        <Link to={`/update-employee/${employee.id}`} className="btn btn-info">
                                            Update
                                        </Link>
                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            style={{ marginLeft: "15px" }}
                                            onClick={() => this.deleteEmployee(employee.id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }
}

export default EmployeeList;
