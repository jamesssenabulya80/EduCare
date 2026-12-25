import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  GraduationCap,
  IdCard,
  VenusAndMars,
  ShieldCheck,
} from "lucide-react";

function LearnerProfile() {
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve the learner passed from the Learners page
  const learner = location.state?.learner;

  // Handle cases where no learner information was passed
  if (!learner) {
    return (
      <div className="learner-profile-page">
        <button className="back-btn" onClick={() => navigate("/learners")}>
          <ArrowLeft size={18} />
          Back to Learners
        </button>

        <div className="dashboard-card profile-not-found">
          <h2>Learner record unavailable</h2>
          <p>Please return to the learners list and select a learner.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="learner-profile-page">
      {/* Page heading */}
      <div className="profile-heading">
        <div>
          <button className="back-btn" onClick={() => navigate("/learners")}>
            <ArrowLeft size={18} />
            Back to Learners
          </button>

          <h1>Learner Profile</h1>
          <p>View learner information and school records.</p>
        </div>

        <span className="status-badge">{learner.status}</span>
      </div>

      {/* Profile overview */}
      <div className="dashboard-card profile-overview">
        <div className="profile-avatar">
          <UserRound size={38} />
        </div>

        <div className="profile-identity">
          <h2>{learner.name}</h2>
          <p>{learner.id}</p>

          <span className="class-badge">{learner.class}</span>
        </div>
      </div>

      {/* Personal information */}
      <div className="dashboard-card profile-information">
        <div className="profile-section-heading">
          <h3>Personal Information</h3>
          <p>Basic learner details</p>
        </div>

        <div className="profile-details-grid">
          <div className="profile-detail">
            <div className="detail-icon">
              <IdCard size={19} />
            </div>

            <div>
              <span>Learner ID</span>
              <strong>{learner.id}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <div className="detail-icon">
              <UserRound size={19} />
            </div>

            <div>
              <span>Full Name</span>
              <strong>{learner.name}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <div className="detail-icon">
              <VenusAndMars size={19} />
            </div>

            <div>
              <span>Gender</span>
              <strong>{learner.gender}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <div className="detail-icon">
              <GraduationCap size={19} />
            </div>

            <div>
              <span>Class</span>
              <strong>{learner.class}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <div className="detail-icon">
              <ShieldCheck size={19} />
            </div>

            <div>
              <span>Enrollment Status</span>
              <strong>{learner.status}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearnerProfile;
