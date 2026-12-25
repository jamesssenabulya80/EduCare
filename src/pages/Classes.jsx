import {
  GraduationCap,
  Users,
  UserRound,
  Search,
  BookOpen,
  ArrowRight,
} from "lucide-react";

import { useState } from "react";

function Classes() {
  const [searchTerm, setSearchTerm] = useState("");

  // Temporary class data
  const classes = [
    {
      id: 1,
      name: "Primary 1",
      shortName: "P1",
      learners: 35,
      teacher: "Sarah Namusoke",
      gender: { male: 18, female: 17 },
      stream: "East",
    },
    {
      id: 2,
      name: "Primary 2",
      shortName: "P2",
      learners: 32,
      teacher: "Peter Okello",
      gender: { male: 16, female: 16 },
      stream: "East",
    },
    {
      id: 3,
      name: "Primary 3",
      shortName: "P3",
      learners: 38,
      teacher: "Grace Nakato",
      gender: { male: 20, female: 18 },
      stream: "West",
    },
    {
      id: 4,
      name: "Primary 4",
      shortName: "P4",
      learners: 34,
      teacher: "James Mugisha",
      gender: { male: 17, female: 17 },
      stream: "East",
    },
    {
      id: 5,
      name: "Primary 5",
      shortName: "P5",
      learners: 36,
      teacher: "David Ssemakula",
      gender: { male: 19, female: 17 },
      stream: "West",
    },
    {
      id: 6,
      name: "Primary 6",
      shortName: "P6",
      learners: 37,
      teacher: "Mary Akello",
      gender: { male: 18, female: 19 },
      stream: "East",
    },
    {
      id: 7,
      name: "Primary 7",
      shortName: "P7",
      learners: 36,
      teacher: "Robert Kato",
      gender: { male: 18, female: 18 },
      stream: "West",
    },
  ];

  // Search classes
  const filteredClasses = classes.filter((classItem) =>
    `${classItem.name} ${classItem.teacher}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  // Overall statistics
  const totalLearners = classes.reduce(
    (total, classItem) => total + classItem.learners,
    0,
  );

  return (
    <div className="classes-page">
      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>Classes Management</h1>
          <p>Manage school classes, learner populations and class teachers.</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="classes-stats">
        <div className="class-stat-card">
          <div className="class-stat-icon blue">
            <GraduationCap size={22} />
          </div>
          <div>
            <h2>{classes.length}</h2>
            <p>Total Classes</p>
          </div>
        </div>

        <div className="class-stat-card">
          <div className="class-stat-icon green">
            <Users size={22} />
          </div>
          <div>
            <h2>{totalLearners}</h2>
            <p>Total Learners</p>
          </div>
        </div>

        <div className="class-stat-card">
          <div className="class-stat-icon purple">
            <UserRound size={22} />
          </div>
          <div>
            <h2>{classes.length}</h2>
            <p>Class Teachers</p>
          </div>
        </div>

        <div className="class-stat-card">
          <div className="class-stat-icon orange">
            <BookOpen size={22} />
          </div>
          <div>
            <h2>{Math.round(totalLearners / classes.length)}</h2>
            <p>Average Class Size</p>
          </div>
        </div>
      </div>

      {/* Class list header */}
      <div className="classes-list-section">
        <div className="classes-list-header">
          <div>
            <h3>All Classes</h3>
            <p>Primary 1 to Primary 7</p>
          </div>

          <div className="class-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search class or teacher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Classes table */}
        <div className="table-wrapper">
          <table className="classes-table">
            <thead>
              <tr>
                <th>Class</th>
                <th>Class Teacher</th>
                <th>Total Learners</th>
                <th>Male</th>
                <th>Female</th>
                <th>Stream</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredClasses.map((classItem) => (
                <tr key={classItem.id}>
                  <td>
                    <div className="class-name-cell">
                      <div className="class-icon">
                        <GraduationCap size={19} />
                      </div>

                      <div>
                        <strong>{classItem.name}</strong>
                        <span>{classItem.shortName}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="class-teacher-cell">
                      <div className="teacher-avatar">
                        {classItem.teacher.charAt(0)}
                      </div>
                      <strong>{classItem.teacher}</strong>
                    </div>
                  </td>

                  <td>
                    <strong>{classItem.learners}</strong>
                  </td>

                  <td>{classItem.gender.male}</td>

                  <td>{classItem.gender.female}</td>

                  <td>
                    <span className="stream-badge">{classItem.stream}</span>
                  </td>

                  <td>
                    <button className="class-details-btn" title="Class details">
                      <ArrowRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredClasses.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No classes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="classes-table-footer">
          Showing {filteredClasses.length} of {classes.length} classes
        </div>
      </div>
    </div>
  );
}

export default Classes;
