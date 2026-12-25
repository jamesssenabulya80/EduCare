import { useNavigate } from "react-router-dom";

import { useState } from "react";
import {
  Users,
  UserPlus,
  UserRound,
  GraduationCap,
  Search,
  MoreHorizontal,
} from "lucide-react";

function Learners() {
  const navigate = useNavigate();

  // Temporary learner records
  const [learners, setLearners] = useState([
    {
      id: "LRN001",
      name: "John Smith",
      gender: "Male",
      class: "P5",
      status: "Active",
    },
    {
      id: "LRN002",
      name: "Sarah Johnson",
      gender: "Female",
      class: "P3",
      status: "Active",
    },
    {
      id: "LRN003",
      name: "David Brown",
      gender: "Male",
      class: "P7",
      status: "Active",
    },
    {
      id: "LRN004",
      name: "Mary Wilson",
      gender: "Female",
      class: "P2",
      status: "Active",
    },
    {
      id: "LRN005",
      name: "Peter James",
      gender: "Male",
      class: "P4",
      status: "Active",
    },
  ]);

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Filter learners based on search
  const filteredLearners = learners.filter((learner) =>
    learner.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="learners-page">
      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>Learner Management</h1>
          <p>Manage and monitor all registered learners.</p>
        </div>

        <button className="primary-btn">
          <UserPlus size={18} />
          Add Learner
        </button>
      </div>

      {/* Summary cards */}
      <div className="learner-stats">
        <div className="learner-stat-card">
          <div className="learner-stat-icon blue">
            <Users size={22} />
          </div>
          <div>
            <h2>{learners.length}</h2>
            <p>Total Learners</p>
          </div>
        </div>

        <div className="learner-stat-card">
          <div className="learner-stat-icon green">
            <UserRound size={22} />
          </div>
          <div>
            <h2>{learners.filter((l) => l.gender === "Male").length}</h2>
            <p>Male Learners</p>
          </div>
        </div>

        <div className="learner-stat-card">
          <div className="learner-stat-icon purple">
            <UserRound size={22} />
          </div>
          <div>
            <h2>{learners.filter((l) => l.gender === "Female").length}</h2>
            <p>Female Learners</p>
          </div>
        </div>

        <div className="learner-stat-card">
          <div className="learner-stat-icon orange">
            <GraduationCap size={22} />
          </div>
          <div>
            <h2>{new Set(learners.map((l) => l.class)).size}</h2>
            <p>Classes Represented</p>
          </div>
        </div>
      </div>

      {/* Learner table section */}
      <div className="dashboard-card learner-table-card">
        <div className="learner-table-header">
          <div>
            <h3>All Learners</h3>
            <p>View and manage registered learners.</p>
          </div>

          <div className="learner-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search learners..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table className="learner-table">
            <thead>
              <tr>
                <th>Learner ID</th>
                <th>Full Name</th>
                <th>Gender</th>
                <th>Class</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredLearners.map((learner) => (
                <tr key={learner.id}>
                  <td>{learner.id}</td>

                  <td>
                    <button
                      className="learner-name-link"
                      onClick={() =>
                        navigate(`/learners/${learner.id}`, {
                          state: { learner },
                        })
                      }
                    >
                      {learner.name}
                    </button>
                  </td>

                  <td>{learner.gender}</td>

                  <td>
                    <span className="class-badge">{learner.class}</span>
                  </td>

                  <td>
                    <span className="status-badge">{learner.status}</span>
                  </td>

                  <td>
                    <button className="action-btn">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredLearners.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-state">
                    No learners found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          Showing {filteredLearners.length} of {learners.length} learners
        </div>
      </div>
    </div>
  );
}

export default Learners;
