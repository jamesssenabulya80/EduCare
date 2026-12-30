import { useMemo, useState } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  Clock,
  CheckCircle,
  Users,
  Search,
  Plus,
  X,
  Eye,
} from "lucide-react";

const initialIncidents = [
  {
    id: "DIS001",
    learner: "John Smith",
    learnerId: "LRN001",
    class: "P5",
    incident: "Fighting",
    description: "Involved in a disagreement with another learner.",
    date: "2026-12-10",
    severity: "High",
    action: "Warning issued",
    status: "Resolved",
  },
  {
    id: "DIS002",
    learner: "Sarah Johnson",
    learnerId: "LRN002",
    class: "P3",
    incident: "Late arrival",
    description: "Repeatedly arrived after the school reporting time.",
    date: "2026-12-12",
    severity: "Low",
    action: "Verbal warning",
    status: "Resolved",
  },
  {
    id: "DIS003",
    learner: "David Brown",
    learnerId: "LRN003",
    class: "P7",
    incident: "Disobedience",
    description: "Failed to follow instructions given by the class teacher.",
    date: "2026-12-15",
    severity: "Medium",
    action: "Parent meeting",
    status: "Pending",
  },
  {
    id: "DIS004",
    learner: "Mary Wilson",
    learnerId: "LRN004",
    class: "P2",
    incident: "Bullying",
    description: "Reported for repeatedly disturbing another learner.",
    date: "2026-12-18",
    severity: "High",
    action: "Under review",
    status: "Under Review",
  },
  {
    id: "DIS005",
    learner: "Peter James",
    learnerId: "LRN005",
    class: "P4",
    incident: "Class disruption",
    description: "Repeatedly interrupted lessons.",
    date: "2026-12-20",
    severity: "Low",
    action: "Counselling",
    status: "Resolved",
  },
];

function Discipline() {
  const [incidents, setIncidents] = useState(initialIncidents);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("All Classes");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  const [showForm, setShowForm] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState(null);

  const [newIncident, setNewIncident] = useState({
    learner: "",
    learnerId: "",
    class: "P1",
    incident: "",
    description: "",
    date: "2026-12-30",
    severity: "Low",
    action: "Pending review",
  });

  // Calculate discipline statistics
  const totalIncidents = incidents.length;

  const pendingCases = incidents.filter(
    (item) => item.status === "Pending" || item.status === "Under Review",
  ).length;

  const resolvedCases = incidents.filter(
    (item) => item.status === "Resolved",
  ).length;

  const learnersInvolved = new Set(incidents.map((item) => item.learnerId))
    .size;

  // Search and filter incidents
  const filteredIncidents = useMemo(() => {
    return incidents.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        item.learner.toLowerCase().includes(search) ||
        item.incident.toLowerCase().includes(search) ||
        item.learnerId.toLowerCase().includes(search);

      const matchesClass =
        selectedClass === "All Classes" || item.class === selectedClass;

      const matchesStatus =
        selectedStatus === "All Status" || item.status === selectedStatus;

      return matchesSearch && matchesClass && matchesStatus;
    });
  }, [incidents, searchTerm, selectedClass, selectedStatus]);

  // Handle form changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setNewIncident((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Register a new incident
  const handleAddIncident = (e) => {
    e.preventDefault();

    if (!newIncident.learner.trim() || !newIncident.incident.trim()) {
      return;
    }

    const incident = {
      id: `DIS${String(Date.now()).slice(-6)}`,
      ...newIncident,
      status: "Pending",
    };

    setIncidents((previous) => [incident, ...previous]);

    setNewIncident({
      learner: "",
      learnerId: "",
      class: "P1",
      incident: "",
      description: "",
      date: "2026-12-30",
      severity: "Low",
      action: "Pending review",
    });

    setShowForm(false);
  };

  // Update incident status
  const updateIncidentStatus = (id, status) => {
    setIncidents((previous) =>
      previous.map((item) => (item.id === id ? { ...item, status } : item)),
    );

    setSelectedIncident((previous) =>
      previous?.id === id ? { ...previous, status } : previous,
    );
  };

  return (
    <div className="discipline-page">
      {/* Page heading */}
      <div className="discipline-header">
        <div>
          <h1>Discipline Management</h1>
          <p>
            Record incidents, manage disciplinary cases and monitor learner
            conduct.
          </p>
        </div>

        <button className="add-incident-btn" onClick={() => setShowForm(true)}>
          <Plus size={17} />
          Record Incident
        </button>
      </div>

      {/* Summary cards */}
      <div className="discipline-stats">
        <div className="discipline-stat-card">
          <div className="discipline-stat-icon blue">
            <ShieldCheck size={21} />
          </div>
          <div>
            <p>Total Incidents</p>
            <h2>{totalIncidents}</h2>
          </div>
        </div>

        <div className="discipline-stat-card">
          <div className="discipline-stat-icon orange">
            <Clock size={21} />
          </div>
          <div>
            <p>Pending Cases</p>
            <h2>{pendingCases}</h2>
          </div>
        </div>

        <div className="discipline-stat-card">
          <div className="discipline-stat-icon green">
            <CheckCircle size={21} />
          </div>
          <div>
            <p>Resolved Cases</p>
            <h2>{resolvedCases}</h2>
          </div>
        </div>

        <div className="discipline-stat-card">
          <div className="discipline-stat-icon purple">
            <Users size={21} />
          </div>
          <div>
            <p>Learners Involved</p>
            <h2>{learnersInvolved}</h2>
          </div>
        </div>
      </div>

      {/* Discipline register */}
      <div className="discipline-register">
        <div className="discipline-register-header">
          <div>
            <h3>Disciplinary Records</h3>
            <p>View and manage reported learner incidents.</p>
          </div>

          <div className="discipline-controls">
            <div className="discipline-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search incidents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option value="All Classes">All Classes</option>
              {["P1", "P2", "P3", "P4", "P5", "P6", "P7"].map((className) => (
                <option key={className} value={className}>
                  {className}
                </option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="All Status">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Under Review">Under Review</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

        <div className="discipline-table-wrapper">
          <table className="discipline-table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Learner</th>
                <th>Class</th>
                <th>Incident</th>
                <th>Date</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredIncidents.length > 0 ? (
                filteredIncidents.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>

                    <td>
                      <div className="discipline-learner">
                        <strong>{item.learner}</strong>
                        <span>{item.learnerId}</span>
                      </div>
                    </td>

                    <td>{item.class}</td>

                    <td>{item.incident}</td>

                    <td>{item.date}</td>

                    <td>
                      <span
                        className={`discipline-severity ${item.severity.toLowerCase()}`}
                      >
                        {item.severity}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`discipline-status ${item.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="view-incident-btn"
                        title="View incident details"
                        onClick={() => setSelectedIncident(item)}
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="discipline-empty">
                    No disciplinary records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="discipline-register-footer">
          Showing {filteredIncidents.length} of {totalIncidents} records
        </div>
      </div>

      {/* Record incident modal */}
      {showForm && (
        <div className="discipline-modal-overlay">
          <div className="discipline-modal">
            <div className="discipline-modal-header">
              <div>
                <h2>Record New Incident</h2>
                <p>Enter the details of the reported incident.</p>
              </div>

              <button
                className="close-discipline-modal"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddIncident}>
              <div className="discipline-form-grid">
                <div className="discipline-form-group">
                  <label>Learner Name *</label>
                  <input
                    type="text"
                    name="learner"
                    value={newIncident.learner}
                    onChange={handleInputChange}
                    placeholder="Enter learner's name"
                    required
                  />
                </div>

                <div className="discipline-form-group">
                  <label>Learner ID</label>
                  <input
                    type="text"
                    name="learnerId"
                    value={newIncident.learnerId}
                    onChange={handleInputChange}
                    placeholder="e.g. LRN001"
                  />
                </div>

                <div className="discipline-form-group">
                  <label>Class</label>
                  <select
                    name="class"
                    value={newIncident.class}
                    onChange={handleInputChange}
                  >
                    {["P1", "P2", "P3", "P4", "P5", "P6", "P7"].map(
                      (className) => (
                        <option key={className} value={className}>
                          {className}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                <div className="discipline-form-group">
                  <label>Incident Type *</label>
                  <select
                    name="incident"
                    value={newIncident.incident}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select incident type</option>
                    <option value="Fighting">Fighting</option>
                    <option value="Bullying">Bullying</option>
                    <option value="Disobedience">Disobedience</option>
                    <option value="Late arrival">Late arrival</option>
                    <option value="Class disruption">Class disruption</option>
                    <option value="Property damage">Property damage</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="discipline-form-group">
                  <label>Date of Incident</label>
                  <input
                    type="date"
                    name="date"
                    value={newIncident.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="discipline-form-group">
                  <label>Severity</label>
                  <select
                    name="severity"
                    value={newIncident.severity}
                    onChange={handleInputChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div className="discipline-form-group full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={newIncident.description}
                    onChange={handleInputChange}
                    placeholder="Describe what happened..."
                    rows="4"
                  />
                </div>
              </div>

              <div className="discipline-modal-actions">
                <button
                  type="button"
                  className="cancel-discipline-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-incident-btn">
                  Save Incident
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Incident details modal */}
      {selectedIncident && (
        <div className="discipline-modal-overlay">
          <div className="discipline-modal">
            <div className="discipline-modal-header">
              <div>
                <h2>Incident Details</h2>
                <p>{selectedIncident.id}</p>
              </div>

              <button
                className="close-discipline-modal"
                onClick={() => setSelectedIncident(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="incident-details">
              <div>
                <span>Learner</span>
                <strong>{selectedIncident.learner}</strong>
              </div>

              <div>
                <span>Learner ID</span>
                <strong>{selectedIncident.learnerId || "Not provided"}</strong>
              </div>

              <div>
                <span>Class</span>
                <strong>{selectedIncident.class}</strong>
              </div>

              <div>
                <span>Incident</span>
                <strong>{selectedIncident.incident}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>{selectedIncident.date}</strong>
              </div>

              <div>
                <span>Severity</span>
                <strong>{selectedIncident.severity}</strong>
              </div>

              <div className="incident-description">
                <span>Description</span>
                <p>
                  {selectedIncident.description || "No description provided."}
                </p>
              </div>

              <div className="incident-description">
                <span>Disciplinary Action</span>
                <p>{selectedIncident.action || "Pending review"}</p>
              </div>

              <div className="incident-status-control">
                <label>Update Case Status</label>

                <select
                  value={selectedIncident.status}
                  onChange={(e) =>
                    updateIncidentStatus(selectedIncident.id, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Discipline;
