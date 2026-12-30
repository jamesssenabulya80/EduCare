import { useMemo, useState } from "react";
import {
  CalendarDays,
  Users,
  UserCheck,
  UserX,
  Clock3,
  Search,
  CheckCheck,
} from "lucide-react";

// Temporary demonstration data
const initialAttendance = [
  {
    id: "LRN001",
    name: "John Smith",
    gender: "Male",
    class: "P5",
    status: "Present",
  },
  {
    id: "LRN002",
    name: "Sarah Johnson",
    gender: "Female",
    class: "P3",
    status: "Absent",
  },
  {
    id: "LRN003",
    name: "David Brown",
    gender: "Male",
    class: "P7",
    status: "Present",
  },
  {
    id: "LRN004",
    name: "Mary Wilson",
    gender: "Female",
    class: "P2",
    status: "Late",
  },
  {
    id: "LRN005",
    name: "Peter James",
    gender: "Male",
    class: "P4",
    status: "Present",
  },
  {
    id: "LRN006",
    name: "Grace Nakato",
    gender: "Female",
    class: "P3",
    status: "Present",
  },
  {
    id: "LRN007",
    name: "Daniel Okello",
    gender: "Male",
    class: "P5",
    status: "Absent",
  },
];

function Attendance() {
  const [attendance, setAttendance] = useState(initialAttendance);

  const [selectedClass, setSelectedClass] = useState("All Classes");
  const [selectedDate, setSelectedDate] = useState("2026-12-30");
  const [searchTerm, setSearchTerm] = useState("");

  // Calculate attendance statistics
  const totalLearners = attendance.length;

  const presentCount = attendance.filter(
    (learner) => learner.status === "Present",
  ).length;

  const absentCount = attendance.filter(
    (learner) => learner.status === "Absent",
  ).length;

  const lateCount = attendance.filter(
    (learner) => learner.status === "Late",
  ).length;

  const attendancePercentage =
    totalLearners > 0 ? Math.round((presentCount / totalLearners) * 100) : 0;

  // Filter learners by class and search term
  const filteredAttendance = useMemo(() => {
    return attendance.filter((learner) => {
      const matchesClass =
        selectedClass === "All Classes" || learner.class === selectedClass;

      const matchesSearch =
        learner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        learner.id.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesClass && matchesSearch;
    });
  }, [attendance, selectedClass, searchTerm]);

  // Update an individual learner's attendance
  const updateStatus = (id, newStatus) => {
    setAttendance((previousAttendance) =>
      previousAttendance.map((learner) =>
        learner.id === id ? { ...learner, status: newStatus } : learner,
      ),
    );
  };

  // Mark all currently displayed learners as present
  const markAllPresent = () => {
    const visibleIds = filteredAttendance.map((learner) => learner.id);

    setAttendance((previousAttendance) =>
      previousAttendance.map((learner) =>
        visibleIds.includes(learner.id)
          ? { ...learner, status: "Present" }
          : learner,
      ),
    );
  };

  return (
    <div className="attendance-page">
      {/* Page heading */}
      <div className="attendance-header">
        <div>
          <h1>Attendance</h1>
          <p>Monitor daily learner attendance and manage attendance records.</p>
        </div>

        <button className="mark-present-btn" onClick={markAllPresent}>
          <CheckCheck size={17} />
          Mark All Present
        </button>
      </div>

      {/* Date and class filters */}
      <div className="attendance-filters">
        <div className="attendance-filter-group">
          <label>
            <CalendarDays size={15} />
            Attendance Date
          </label>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div className="attendance-filter-group">
          <label>Class</label>

          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="All Classes">All Classes</option>
            <option value="P1">Primary 1</option>
            <option value="P2">Primary 2</option>
            <option value="P3">Primary 3</option>
            <option value="P4">Primary 4</option>
            <option value="P5">Primary 5</option>
            <option value="P6">Primary 6</option>
            <option value="P7">Primary 7</option>
          </select>
        </div>
      </div>

      {/* Attendance summary */}
      <div className="attendance-stats">
        <div className="attendance-stat-card">
          <div className="attendance-stat-icon blue">
            <Users size={21} />
          </div>
          <div>
            <p>Total Learners</p>
            <h2>{totalLearners}</h2>
          </div>
        </div>

        <div className="attendance-stat-card">
          <div className="attendance-stat-icon green">
            <UserCheck size={21} />
          </div>
          <div>
            <p>Present</p>
            <h2>{presentCount}</h2>
          </div>
        </div>

        <div className="attendance-stat-card">
          <div className="attendance-stat-icon red">
            <UserX size={21} />
          </div>
          <div>
            <p>Absent</p>
            <h2>{absentCount}</h2>
          </div>
        </div>

        <div className="attendance-stat-card">
          <div className="attendance-stat-icon orange">
            <Clock3 size={21} />
          </div>
          <div>
            <p>Late</p>
            <h2>{lateCount}</h2>
          </div>
        </div>
      </div>

      {/* Attendance percentage */}
      <div className="attendance-progress-card">
        <div className="attendance-progress-heading">
          <div>
            <h3>Attendance Rate</h3>
            <p>Based on the current attendance records</p>
          </div>

          <strong>{attendancePercentage}%</strong>
        </div>

        <div className="attendance-progress-track">
          <div
            className="attendance-progress-fill"
            style={{ width: `${attendancePercentage}%` }}
          />
        </div>
      </div>

      {/* Attendance register */}
      <div className="attendance-register">
        <div className="attendance-register-header">
          <div>
            <h3>Daily Attendance Register</h3>
            <p>Record and update learner attendance.</p>
          </div>

          <div className="attendance-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search learners..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="attendance-table-wrapper">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Learner ID</th>
                <th>Learner Name</th>
                <th>Gender</th>
                <th>Class</th>
                <th>Attendance Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredAttendance.length > 0 ? (
                filteredAttendance.map((learner) => (
                  <tr key={learner.id}>
                    <td>{learner.id}</td>

                    <td className="attendance-learner-name">{learner.name}</td>

                    <td>{learner.gender}</td>

                    <td>{learner.class}</td>

                    <td>
                      <select
                        className={`attendance-status-select ${learner.status.toLowerCase()}`}
                        value={learner.status}
                        onChange={(e) =>
                          updateStatus(learner.id, e.target.value)
                        }
                      >
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Late">Late</option>
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="attendance-empty">
                    No learners found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="attendance-register-footer">
          Showing {filteredAttendance.length} of {totalLearners} learners
        </div>
      </div>
    </div>
  );
}

export default Attendance;
