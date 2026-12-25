import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  GraduationCap,
  Users,
  UserRound,
  UserCheck,
  BookOpen,
} from "lucide-react";

import { classes, learners } from "../data/classData";

function ClassDetails() {
  const navigate = useNavigate();
  const { classId } = useParams();

  // Find the selected class
  const selectedClass = classes.find((classItem) => classItem.id === classId);

  // Find learners belonging to this class
  const classLearners = learners.filter((learner) => learner.class === classId);

  // Handle invalid class URLs
  if (!selectedClass) {
    return (
      <div className="class-details-page">
        <button className="back-btn" onClick={() => navigate("/classes")}>
          <ArrowLeft size={18} />
          Back to Classes
        </button>

        <div className="dashboard-card class-not-found">
          <h2>Class not found</h2>
          <p>The requested class could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="class-details-page">
      {/* Page heading */}
      <div className="class-details-heading">
        <div>
          <button className="back-btn" onClick={() => navigate("/classes")}>
            <ArrowLeft size={18} />
            Back to Classes
          </button>

          <h1>{selectedClass.name}</h1>
          <p>Class information and learner records.</p>
        </div>

        <span className="stream-badge">{selectedClass.stream} Stream</span>
      </div>

      {/* Class overview */}
      <div className="dashboard-card class-overview">
        <div className="class-overview-icon">
          <GraduationCap size={35} />
        </div>

        <div className="class-overview-info">
          <span>Class</span>
          <h2>{selectedClass.name}</h2>
          <p>{selectedClass.shortName} · Primary Section</p>
        </div>

        <div className="class-teacher-overview">
          <div className="teacher-avatar">
            {selectedClass.teacher.charAt(0)}
          </div>

          <div>
            <span>Class Teacher</span>
            <strong>{selectedClass.teacher}</strong>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="class-details-stats">
        <div className="class-detail-stat">
          <div className="class-stat-icon blue">
            <Users size={22} />
          </div>

          <div>
            <h2>{selectedClass.learners}</h2>
            <p>Total Learners</p>
          </div>
        </div>

        <div className="class-detail-stat">
          <div className="class-stat-icon green">
            <UserRound size={22} />
          </div>

          <div>
            <h2>{selectedClass.gender.male}</h2>
            <p>Male Learners</p>
          </div>
        </div>

        <div className="class-detail-stat">
          <div className="class-stat-icon purple">
            <UserRound size={22} />
          </div>

          <div>
            <h2>{selectedClass.gender.female}</h2>
            <p>Female Learners</p>
          </div>
        </div>

        <div className="class-detail-stat">
          <div className="class-stat-icon orange">
            <UserCheck size={22} />
          </div>

          <div>
            <h2>{classLearners.length}</h2>
            <p>Sample Records</p>
          </div>
        </div>
      </div>

      {/* Teacher information */}
      <div className="dashboard-card class-teacher-card">
        <div className="class-section-heading">
          <div className="class-section-icon">
            <BookOpen size={20} />
          </div>

          <div>
            <h3>Class Teacher</h3>
            <p>Teacher currently assigned to this class</p>
          </div>
        </div>

        <div className="assigned-teacher">
          <div className="teacher-avatar large">
            {selectedClass.teacher.charAt(0)}
          </div>

          <div>
            <strong>{selectedClass.teacher}</strong>
            <span>{selectedClass.name} Class Teacher</span>
          </div>
        </div>
      </div>

      {/* Learner list */}
      <div className="dashboard-card class-learners-card">
        <div className="class-learners-header">
          <div>
            <h3>Learners in {selectedClass.shortName}</h3>
            <p>Learner records currently available for this class.</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="learner-table">
            <thead>
              <tr>
                <th>Learner ID</th>
                <th>Full Name</th>
                <th>Gender</th>
                <th>Status</th>
                <th>Profile</th>
              </tr>
            </thead>

            <tbody>
              {classLearners.map((learner) => (
                <tr key={learner.id}>
                  <td>{learner.id}</td>

                  <td className="learner-name">{learner.name}</td>

                  <td>{learner.gender}</td>

                  <td>
                    <span className="status-badge">{learner.status}</span>
                  </td>

                  <td>
                    <button
                      className="class-details-btn"
                      title="View learner profile"
                      onClick={() =>
                        navigate(`/learners/${learner.id}`, {
                          state: { learner },
                        })
                      }
                    >
                      <ArrowLeft
                        size={17}
                        style={{ transform: "rotate(180deg)" }}
                      />
                    </button>
                  </td>
                </tr>
              ))}

              {classLearners.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No sample learner records are available for this class.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="class-roster-note">
          Showing {classLearners.length} sample records. The class enrolment
          figures above are demonstration data.
        </div>
      </div>
    </div>
  );
}

export default ClassDetails;
