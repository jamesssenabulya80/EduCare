import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  BriefcaseBusiness,
  Building2,
  UserCheck,
  Search,
  Phone,
  Mail,
  X,
} from "lucide-react";

const initialStaff = [
  {
    id: "STF001",
    name: "Michael Ochieng",
    gender: "Male",
    position: "Head Teacher",
    department: "Administration",
    phone: "+256 700 111222",
    email: "michael.ochieng@brightfuture.edu",
    status: "Active",
  },
  {
    id: "STF002",
    name: "Rebecca Namutebi",
    gender: "Female",
    position: "School Secretary",
    department: "Administration",
    phone: "+256 701 222333",
    email: "rebecca.namutebi@brightfuture.edu",
    status: "Active",
  },
  {
    id: "STF003",
    name: "Daniel Kizito",
    gender: "Male",
    position: "Accountant",
    department: "Finance",
    phone: "+256 702 333444",
    email: "daniel.kizito@brightfuture.edu",
    status: "Active",
  },
  {
    id: "STF004",
    name: "Esther Achieng",
    gender: "Female",
    position: "Librarian",
    department: "Library",
    phone: "+256 703 444555",
    email: "esther.achieng@brightfuture.edu",
    status: "Active",
  },
  {
    id: "STF005",
    name: "Patrick Ssemanda",
    gender: "Male",
    position: "Security Officer",
    department: "Security",
    phone: "+256 704 555666",
    email: "patrick.ssemanda@brightfuture.edu",
    status: "Active",
  },
  {
    id: "STF006",
    name: "Agnes Nanyonga",
    gender: "Female",
    position: "School Nurse",
    department: "Health",
    phone: "+256 705 666777",
    email: "agnes.nanyonga@brightfuture.edu",
    status: "Active",
  },
  {
    id: "STF007",
    name: "Samuel Byaruhanga",
    gender: "Male",
    position: "Cleaner",
    department: "Maintenance",
    phone: "+256 706 777888",
    email: "samuel.byaruhanga@brightfuture.edu",
    status: "Inactive",
  },
];

function Staff() {
  const [staff, setStaff] = useState(initialStaff);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] =
    useState("All Departments");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  const [showForm, setShowForm] = useState(false);

  const [newStaff, setNewStaff] = useState({
    name: "",
    gender: "Female",
    position: "",
    department: "Administration",
    phone: "",
    email: "",
  });

  // Calculate staff statistics
  const totalStaff = staff.length;

  const administrativeStaff = staff.filter(
    (member) => member.department === "Administration",
  ).length;

  const supportStaff = staff.filter(
    (member) => member.department !== "Administration",
  ).length;

  const activeStaff = staff.filter(
    (member) => member.status === "Active",
  ).length;

  // Search and filter staff
  const filteredStaff = useMemo(() => {
    return staff.filter((member) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        member.name.toLowerCase().includes(search) ||
        member.id.toLowerCase().includes(search) ||
        member.position.toLowerCase().includes(search);

      const matchesDepartment =
        selectedDepartment === "All Departments" ||
        member.department === selectedDepartment;

      const matchesStatus =
        selectedStatus === "All Status" || member.status === selectedStatus;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [staff, searchTerm, selectedDepartment, selectedStatus]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setNewStaff((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Register a new staff member
  const handleAddStaff = (e) => {
    e.preventDefault();

    if (!newStaff.name.trim() || !newStaff.position.trim()) return;

    const staffMember = {
      id: `STF${String(Date.now()).slice(-6)}`,
      ...newStaff,
      status: "Active",
    };

    setStaff((previous) => [...previous, staffMember]);

    setNewStaff({
      name: "",
      gender: "Female",
      position: "",
      department: "Administration",
      phone: "",
      email: "",
    });

    setShowForm(false);
  };

  return (
    <div className="staff-page">
      {/* Page heading */}
      <div className="staff-header">
        <div>
          <h1>Staff Management</h1>
          <p>Manage non-teaching employees and school support personnel.</p>
        </div>

        <button className="add-staff-btn" onClick={() => setShowForm(true)}>
          <UserPlus size={17} />
          Add Staff Member
        </button>
      </div>

      {/* Summary cards */}
      <div className="staff-stats">
        <div className="staff-stat-card">
          <div className="staff-stat-icon blue">
            <Users size={21} />
          </div>
          <div>
            <p>Total Staff</p>
            <h2>{totalStaff}</h2>
          </div>
        </div>

        <div className="staff-stat-card">
          <div className="staff-stat-icon purple">
            <Building2 size={21} />
          </div>
          <div>
            <p>Administrative Staff</p>
            <h2>{administrativeStaff}</h2>
          </div>
        </div>

        <div className="staff-stat-card">
          <div className="staff-stat-icon orange">
            <BriefcaseBusiness size={21} />
          </div>
          <div>
            <p>Support Staff</p>
            <h2>{supportStaff}</h2>
          </div>
        </div>

        <div className="staff-stat-card">
          <div className="staff-stat-icon green">
            <UserCheck size={21} />
          </div>
          <div>
            <p>Active Employees</p>
            <h2>{activeStaff}</h2>
          </div>
        </div>
      </div>

      {/* Staff directory */}
      <div className="staff-directory">
        <div className="staff-directory-header">
          <div>
            <h3>Staff Directory</h3>
            <p>View and manage all non-teaching employees.</p>
          </div>

          <div className="staff-controls">
            <div className="staff-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search staff..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
            >
              <option value="All Departments">All Departments</option>
              <option value="Administration">Administration</option>
              <option value="Finance">Finance</option>
              <option value="Library">Library</option>
              <option value="Security">Security</option>
              <option value="Health">Health</option>
              <option value="Maintenance">Maintenance</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="All Status">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="staff-table-wrapper">
          <table className="staff-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Position</th>
                <th>Department</th>
                <th>Contact</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredStaff.length > 0 ? (
                filteredStaff.map((member) => (
                  <tr key={member.id}>
                    <td>
                      <div className="staff-profile-cell">
                        <div className="staff-avatar">
                          {member.name.charAt(0)}
                        </div>

                        <div>
                          <strong>{member.name}</strong>
                          <span>{member.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{member.id}</td>

                    <td>{member.position}</td>

                    <td>
                      <span className="staff-department-badge">
                        {member.department}
                      </span>
                    </td>

                    <td>
                      <div className="staff-contact">
                        <a href={`tel:${member.phone}`} title="Call employee">
                          <Phone size={15} />
                        </a>

                        <a
                          href={`mailto:${member.email}`}
                          title="Email employee"
                        >
                          <Mail size={15} />
                        </a>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`staff-status ${member.status.toLowerCase()}`}
                      >
                        {member.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="staff-empty">
                    No staff members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="staff-directory-footer">
          Showing {filteredStaff.length} of {totalStaff} staff members
        </div>
      </div>

      {/* Add staff modal */}
      {showForm && (
        <div className="staff-modal-overlay">
          <div className="staff-modal">
            <div className="staff-modal-header">
              <div>
                <h2>Register Staff Member</h2>
                <p>Enter the employee's information below.</p>
              </div>

              <button
                className="close-staff-modal"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddStaff}>
              <div className="staff-form-grid">
                <div className="staff-form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={newStaff.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    required
                  />
                </div>

                <div className="staff-form-group">
                  <label>Gender</label>
                  <select
                    name="gender"
                    value={newStaff.gender}
                    onChange={handleInputChange}
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>

                <div className="staff-form-group">
                  <label>Position *</label>
                  <input
                    type="text"
                    name="position"
                    value={newStaff.position}
                    onChange={handleInputChange}
                    placeholder="e.g. School Secretary"
                    required
                  />
                </div>

                <div className="staff-form-group">
                  <label>Department</label>
                  <select
                    name="department"
                    value={newStaff.department}
                    onChange={handleInputChange}
                  >
                    <option value="Administration">Administration</option>
                    <option value="Finance">Finance</option>
                    <option value="Library">Library</option>
                    <option value="Security">Security</option>
                    <option value="Health">Health</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>

                <div className="staff-form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={newStaff.phone}
                    onChange={handleInputChange}
                    placeholder="+256..."
                  />
                </div>

                <div className="staff-form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={newStaff.email}
                    onChange={handleInputChange}
                    placeholder="employee@example.com"
                  />
                </div>
              </div>

              <div className="staff-modal-actions">
                <button
                  type="button"
                  className="cancel-staff-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-staff-btn">
                  Save Staff Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Staff;
