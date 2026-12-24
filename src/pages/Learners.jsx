import {
  Users,
  UserPlus,
  Search,
  Download,
  MoreHorizontal,
} from "lucide-react";

function Learners() {
  const learners = [
    { id: "L001", name: "John Doe", gender: "Male", class: "P7" },
    { id: "L002", name: "Mary Smith", gender: "Female", class: "P6" },
    { id: "L003", name: "Peter James", gender: "Male", class: "P5" },
    { id: "L004", name: "Sarah Grace", gender: "Female", class: "P7" },
    { id: "L005", name: "David Mark", gender: "Male", class: "P4" },
  ];

  return (
    <div className="dashboard-content">
      <div className="page-heading">
        <div>
          <h2>Learners</h2>
          <p>Manage and monitor all registered learners.</p>
        </div>

        <button className="primary-button">
          <UserPlus size={17} />
          Add Learner
        </button>
      </div>

      <div className="learner-summary">
        <div className="learner-summary-card">
          <Users size={23} />
          <div>
            <h3>248</h3>
            <p>Total Learners</p>
          </div>
        </div>

        <div className="learner-summary-card">
          <Users size={23} />
          <div>
            <h3>132</h3>
            <p>Male Learners</p>
          </div>
        </div>

        <div className="learner-summary-card">
          <Users size={23} />
          <div>
            <h3>116</h3>
            <p>Female Learners</p>
          </div>
        </div>
      </div>

      <div className="learner-table-card">
        <div className="learner-table-heading">
          <div>
            <h3>All Learners</h3>
            <p>View and manage learner records.</p>
          </div>

          <div className="learner-actions">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search learners..." />
            </div>

            <button className="secondary-button">
              <Download size={17} />
              Export
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="learners-table">
            <thead>
              <tr>
                <th>LEARNER ID</th>
                <th>LEARNER NAME</th>
                <th>GENDER</th>
                <th>CLASS</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {learners.map((learner) => (
                <tr key={learner.id}>
                  <td>{learner.id}</td>
                  <td>{learner.name}</td>
                  <td>{learner.gender}</td>
                  <td>{learner.class}</td>
                  <td>
                    <span className="status-active">Active</span>
                  </td>
                  <td>
                    <button className="more-button">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Learners;
