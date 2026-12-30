import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  GraduationCap,
  BriefcaseBusiness,
  Search,
  MoreHorizontal,
  Mail,
  Phone,
  X,
} from "lucide-react";

const initialTeachers = [
  {
    id: "TCH001",
    name: "Sarah Namusoke",
    gender: "Female",
    email: "sarah.namusoke@brightfuture.edu",
    phone: "+256 700 123456",
    subject: "English",
    assignedClass: "P1",
    role: "Class Teacher",
    status: "Active",
  },
  {
    id: "TCH002",
    name: "Peter Okello",
    gender: "Male",
    email: "peter.okello@brightfuture.edu",
    phone: "+256 701 234567",
    subject: "Mathematics",
    assignedClass: "P2",
    role: "Class Teacher",
    status: "Active",
  },
  {
    id: "TCH003",
    name: "Grace Nakato",
    gender: "Female",
    email: "grace.nakato@brightfuture.edu",
    phone: "+256 702 345678",
    subject: "Science",
    assignedClass: "P3",
    role: "Class Teacher",
    status: "Active",
  },
  {
    id: "TCH004",
    name: "James Mugisha",
    gender: "Male",
    email: "james.mugisha@brightfuture.edu",
    phone: "+256 703 456789",
    subject: "Social Studies",
    assignedClass: "P4",
    role: "Class Teacher",
    status: "Active",
  },
  {
    id: "TCH005",
    name: "David Ssemakula",
    gender: "Male",
    email: "david.ssemakula@brightfuture.edu",
    phone: "+256 704 567890",
    subject: "Mathematics",
    assignedClass: "P5",
    role: "Class Teacher",
    status: "Active",
  },
  {
    id: "TCH006",
    name: "Mary Akello",
    gender: "Female",
    email: "mary.akello@brightfuture.edu",
    phone: "+256 705 678901",
    subject: "English",
    assignedClass: "P6",
    role: "Class Teacher",
    status: "Active",
  },
  {
    id: "TCH007",
    name: "Robert Kato",
    gender: "Male",
    email: "robert.kato@brightfuture.edu",
    phone: "+256 706 789012",
    subject: "Science",
    assignedClass: "P7",
    role: "Class Teacher",
    status: "Active",
  },
];

function Teachers() {
  const [teachers, setTeachers] = useState(initialTeachers);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("All Classes");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  const [showForm, setShowForm] = useState(false);

  const [newTeacher, setNewTeacher] = useState({
    name: "",
    gender: "Female",
    email: "",
    phone: "",
    subject: "",
    assignedClass: "P1",
    role: "Class Teacher",
  });

  // Calculate teacher statistics
  const totalTeachers = teachers.length;

  const classTeachers = teachers.filter(
    (teacher) => teacher.role === "Class Teacher",
  ).length;

  const subjectTeachers = teachers.filter(
    (teacher) => teacher.role === "Subject Teacher",
  ).length;

  const activeTeachers = teachers.filter(
    (teacher) => teacher.status === "Active",
  ).length;

  // Search and filter teachers
  const filteredTeachers = useMemo(() => {
    return teachers.filter((teacher) => {
      const matchesSearch =
        teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesClass =
        selectedClass === "All Classes" ||
        teacher.assignedClass === selectedClass;

      const matchesStatus =
        selectedStatus === "All Status" || teacher.status === selectedStatus;

      return matchesSearch && matchesClass && matchesStatus;
    });
  }, [teachers, searchTerm, selectedClass, selectedStatus]);

  // Update new teacher form fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setNewTeacher((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Add a new teacher
  const handleAddTeacher = (e) => {
    e.preventDefault();

    if (!newTeacher.name.trim()) return;

    const teacher = {
      id: `TCH${String(Date.now()).slice(-6)}`,
      ...newTeacher,
      status: "Active",
    };

    setTeachers((previous) => [...previous, teacher]);

    setNewTeacher({
      name: "",
      gender: "Female",
      email: "",
      phone: "",
      subject: "",
      assignedClass: "P1",
      role: "Class Teacher",
    });

    setShowForm(false);
  };

  return (
    <div className="teachers-page">
      {/* Page heading */}
      <div className="teachers-header">
        <div>
          <h1>Teachers</h1>
          <p>Manage teaching staff, assignments and teacher information.</p>
        </div>

        <button className="add-teacher-btn" onClick={() => setShowForm(true)}>
          <UserPlus size={17} />
          Add Teacher
        </button>
      </div>

      {/* Summary cards */}
      <div className="teachers-stats">
        <div className="teacher-stat-card">
          <div className="teacher-stat-icon blue">
            <Users size={21} />
          </div>
          <div>
            <p>Total Teachers</p>
            <h2>{totalTeachers}</h2>
          </div>
        </div>

        <div className="teacher-stat-card">
          <div className="teacher-stat-icon purple">
            <GraduationCap size={21} />
          </div>
          <div>
            <p>Class Teachers</p>
            <h2>{classTeachers}</h2>
          </div>
        </div>

        <div className="teacher-stat-card">
          <div className="teacher-stat-icon orange">
            <BriefcaseBusiness size={21} />
          </div>
          <div>
            <p>Subject Teachers</p>
            <h2>{subjectTeachers}</h2>
          </div>
        </div>

        <div className="teacher-stat-card">
          <div className="teacher-stat-icon green">
            <UserPlus size={21} />
          </div>
          <div>
            <p>Active Teachers</p>
            <h2>{activeTeachers}</h2>
          </div>
        </div>
      </div>

      {/* Teacher directory */}
      <div className="teachers-directory">
        <div className="teachers-directory-header">
          <div>
            <h3>Teacher Directory</h3>
            <p>View and manage all teaching staff.</p>
          </div>

          <div className="teachers-controls">
            <div className="teachers-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search teachers..."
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
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="teachers-table-wrapper">
          <table className="teachers-table">
            <thead>
              <tr>
                <th>Teacher</th>
                <th>Employee ID</th>
                <th>Subject</th>
                <th>Assigned Class</th>
                <th>Role</th>
                <th>Status</th>
                <th>Contact</th>
              </tr>
            </thead>

            <tbody>
              {filteredTeachers.length > 0 ? (
                filteredTeachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td>
                      <div className="teacher-table-profile">
                        <div className="teacher-table-avatar">
                          {teacher.name.charAt(0)}
                        </div>

                        <div>
                          <strong>{teacher.name}</strong>
                          <span>{teacher.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{teacher.id}</td>

                    <td>{teacher.subject}</td>

                    <td>
                      <span className="teacher-class-badge">
                        {teacher.assignedClass}
                      </span>
                    </td>

                    <td>{teacher.role}</td>

                    <td>
                      <span
                        className={`teacher-status ${teacher.status.toLowerCase()}`}
                      >
                        {teacher.status}
                      </span>
                    </td>

                    <td>
                      <div className="teacher-contact">
                        <a href={`tel:${teacher.phone}`} title="Call teacher">
                          <Phone size={15} />
                        </a>

                        <a
                          href={`mailto:${teacher.email}`}
                          title="Email teacher"
                        >
                          <Mail size={15} />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="teachers-empty">
                    No teachers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="teachers-directory-footer">
          Showing {filteredTeachers.length} of {totalTeachers} teachers
        </div>
      </div>

      {/* Add teacher modal */}
      {showForm && (
        <div className="teacher-modal-overlay">
          <div className="teacher-modal">
            <div className="teacher-modal-header">
              <div>
                <h2>Add New Teacher</h2>
                <p>Enter the teacher's information below.</p>
              </div>

              <button
                className="close-teacher-modal"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddTeacher}>
              <div className="teacher-form-grid">
                <div className="teacher-form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={newTeacher.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    required
                  />
                </div>

                <div className="teacher-form-group">
                  <label>Gender</label>
                  <select
                    name="gender"
                    value={newTeacher.gender}
                    onChange={handleInputChange}
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>

                <div className="teacher-form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={newTeacher.email}
                    onChange={handleInputChange}
                    placeholder="teacher@example.com"
                  />
                </div>

                <div className="teacher-form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={newTeacher.phone}
                    onChange={handleInputChange}
                    placeholder="+256..."
                  />
                </div>

                <div className="teacher-form-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={newTeacher.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Mathematics"
                  />
                </div>

                <div className="teacher-form-group">
                  <label>Assigned Class</label>
                  <select
                    name="assignedClass"
                    value={newTeacher.assignedClass}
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

                <div className="teacher-form-group">
                  <label>Teacher Role</label>
                  <select
                    name="role"
                    value={newTeacher.role}
                    onChange={handleInputChange}
                  >
                    <option value="Class Teacher">Class Teacher</option>
                    <option value="Subject Teacher">Subject Teacher</option>
                  </select>
                </div>
              </div>

              <div className="teacher-modal-actions">
                <button
                  type="button"
                  className="cancel-teacher-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-teacher-btn">
                  Save Teacher
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Teachers;
