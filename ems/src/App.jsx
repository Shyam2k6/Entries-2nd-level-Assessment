import { useState } from "react";
import "./App.css";

function App() {
  const [employee, setEmployee] = useState([
    {
      name: "Shyam",
      email: "shyam@gmail.com",
      dept: "CSE",
      salary: 25000,
    },
  ]);

  return (
    <div className="app">
      <Form employee={employee} setEmployee={setEmployee} />
      <EmployeeList employee={employee} setEmployee={setEmployee} />
    </div>
  );
}

function Search() {
  return (
    <div>
      <input
        type="text"
        name="search"
        id="search"
        placeholder="Search Employee"
      />
    </div>
  );
}

function Form({ employee, setEmployee }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState("CSE");
  const [salary, setSalary] = useState("");

  function handleClick() {
    if (!name || !email || !dept || !salary) return;
    const newEmployee = { name, email, dept, salary };
    setEmployee([...employee, newEmployee]);
  }
  return (
    <div className="form">
      <h2>Employee Details</h2>
      <div>
        <label htmlFor="name">Name </label>
        <input
          type="text"
          name="employee"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="email">Email </label>
        <input
          type="email"
          name=""
          id="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
      </div>

      <div>
        <label htmlFor="dept">Department </label>
        <select
          value={dept}
          id="dept"
          onChange={(e) => setDept(e.target.value)}
        >
          <option value="CSE">CSE</option>
          <option value="AI">AI</option>
          <option value="IT">IT</option>
        </select>
      </div>

      <div>
        <label htmlFor="salary">Salary </label>
        <input
          type="number"
          name="salary"
          id="salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
      </div>

      {/* <div>
        <label htmlFor="doj">Date of joining </label>
        <input type="date" name="" id="" />
      </div> */}

      <button onClick={handleClick}>Submit</button>
    </div>
  );
}

function EmployeeList({ employee, setEmployee }) {
  const [edit, setEdit] = useState(false);

  function handleEdit() {
    setEdit((edit) => !edit);
  }

  function handleDelete(name) {
    setEmployee(
      employee.filter((emp) => {
        if (emp.name != name) return emp;
      }),
    );
  }
  return (
    <div className="list">
      <h2>Employee List</h2>

      <table>
        <tbody>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            {edit && <th>{edit ? "Edit" : ""}</th>}
          </tr>
          {employee.map((emp) => {
            return (
              <tr key={emp.email}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.dept}</td>
                <td>{emp.salary}</td>
                {edit && (
                  <td>
                    <button
                      className="delete"
                      onClick={() => handleDelete(emp.name)}
                    >
                      {edit ? "Delete" : ""}
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      <button onClick={handleEdit}>{edit ? "Save" : "Edit"}</button>
    </div>
  );
}
export default App;
