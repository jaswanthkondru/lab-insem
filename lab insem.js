import React, { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([
    { name: "Ravi Kumar", department: "IT", salary: 55000 },
    { name: "Anita Sharma", department: "HR", salary: 48000 },
    { name: "Vijay Patel", department: "Finance", salary: 60000 },
    { name: "Sneha Reddy", department: "Marketing", salary: 52000 }
  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const sortData = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    const sortedData = [...employees].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
    setEmployees(sortedData);
    setSortConfig({ key, direction });
  };

  return (
    <div>
      <h2>Employee Data</h2>
      <table className="emp-table">
        <thead>
          <tr>
            <th onClick={() => sortData("name")}>Name</th>
            <th onClick={() => sortData("department")}>Department</th>
            <th onClick={() => sortData("salary")}>Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, index) => (
            <tr key={index}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
