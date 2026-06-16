class FunctionComponent extends React.Component {
  render() {
    return (
      <div style={{ fontFamily: "Arial, sans-serif", padding: "16px" }}>
        <h1>Function Component</h1>
        <Employee />
      </div>
    );
  }
}

class Employee extends React.Component {
  static defaultProps = {
    department: [
      "Engineering",
      "HR",
      "Sales",
      "Marketing",
      "Finance",
      "Operations",
      "IT",
      "Customer Service",
      "Legal",
      "Research and Development",
    ],
    salary: 15000,
  };

  static propTypes = {
    department: PropTypes.array,
    salary: PropTypes.number,
  };

  constructor(props) {
    super(props);
    this.state = {
      name: "",
      department: props.department[0],
      salary: props.salary,
      errors: {
        nameError: "",
        salaryError: "",
      },
      submitted: null,
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  validate = () => {
    const errors = { nameError: "", salaryError: "" };
    if (!this.state.name || this.state.name.length > 5) {
      errors.nameError = "Name must be 1-5 characters.";
    }
    if (!this.state.salary || Number(this.state.salary) <= 15000) {
      errors.salaryError = "Salary must be more than 15000.";
    }
    this.setState({ errors });
    return !errors.nameError && !errors.salaryError;
  };

  handleSubmit = (event) => {
    event.preventDefault();
    if (!this.validate()) {
      return;
    }

    this.setState({
      submitted: {
        name: this.state.name,
        department: this.state.department,
        salary: this.state.salary,
      },
    });
  };

  render() {
    const { name, department, salary, errors, submitted } = this.state;
    return (
      <div>
        <h2>Employee Form</h2>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: "8px" }}>
            <label htmlFor="nameId">Name:</label>
            <input
              type="text"
              name="name"
              id="nameId"
              value={name}
              placeholder="Name"
              onChange={this.handleChange}
              style={{ marginLeft: "8px" }}
            />
            <div style={{ color: "red" }}>{errors.nameError}</div>
          </div>

          <div style={{ marginBottom: "8px" }}>
            <label htmlFor="departmentId">Department:</label>
            <select
              name="department"
              id="departmentId"
              value={department}
              onChange={this.handleChange}
              style={{ marginLeft: "8px" }}
            >
              {this.props.department.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "8px" }}>
            <label htmlFor="salaryId">Salary:</label>
            <input
              type="number"
              name="salary"
              id="salaryId"
              value={salary}
              placeholder="Salary"
              onChange={this.handleChange}
              style={{ marginLeft: "8px" }}
            />
            <div style={{ color: "red" }}>{errors.salaryError}</div>
          </div>

          <button type="submit">Submit</button>
        </form>

        {submitted && (
          <div
            style={{
              marginTop: "16px",
              padding: "12px",
              border: "1px solid #ddd",
            }}
          >
            <h3>Submitted Employee</h3>
            <p>Name: {submitted.name}</p>
            <p>Department: {submitted.department}</p>
            <p>Salary: {submitted.salary}</p>
          </div>
        )}
      </div>
    );
  }
}

ReactDOM.createRoot(document.getElementById("root3")).render(
  <FunctionComponent />,
);
