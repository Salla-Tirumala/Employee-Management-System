import axios from 'axios';

const BASE_URL = "http://localhost:9090/api/v1";

class EmployeeService {

    getEmployees() {
        return axios.get(`${BASE_URL}/employees`);
    }

    getEmployeeById(id) {
        return axios.get(`${BASE_URL}/employees/${id}`);
    }

    createEmployee(employee) {
        return axios.post(`${BASE_URL}/employees`, employee);
    }

    updateEmployee(id, employee) {
        return axios.put(`${BASE_URL}/employees/${id}`, employee);
    }

    deleteEmployee(id) {
        return axios.delete(`${BASE_URL}/employees/${id}`);
    }
}

export default new EmployeeService();
