import {
  Users,
  GraduationCap,
  BriefcaseBusiness,
  ClipboardCheck,
  UserRound,
  CalendarDays,
  ArrowUpRight,
  Clock,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import {
  schoolStats,
  classData,
  attendanceData,
  performanceData,
  genderData,
  recentActivities,
} from "../data/dashboardData";

function Dashboard() {
  const statIcons = [Users, GraduationCap, BriefcaseBusiness, ClipboardCheck];

  const statColors = ["blue", "purple", "orange", "green"];

  const genderColors = ["#2563eb", "#ec4899"];

  return (
    <div className="dashboard-content">
      {/* Page heading */}
      <div className="page-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening at your school today.</p>
        </div>

        <div className="dashboard-date">
          <CalendarDays size={18} />
          <span>
            {new Date().toLocaleDateString("en-UG", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Summary cards */}
      <div className="stats-grid">
        {schoolStats.map((stat, index) => {
          const Icon = statIcons[index];

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-card-top">
                <div className={`stat-icon ${statColors[index]}`}>
                  <Icon size={22} />
                </div>

                <ArrowUpRight size={18} className="stat-arrow" />
              </div>

              <h2>{stat.value}</h2>
              <p>{stat.title}</p>
              <small>{stat.description}</small>
            </div>
          );
        })}
      </div>

      {/* Charts section */}
      <div className="charts-grid">
        {/* Learners by class */}
        <div className="dashboard-card">
          <div className="card-heading">
            <div>
              <h3>Learners by Class</h3>
              <p>Distribution across primary classes</p>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="class" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="learners" fill="#2563eb" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance */}
        <div className="dashboard-card">
          <div className="card-heading">
            <div>
              <h3>Attendance Overview</h3>
              <p>Weekly learner attendance</p>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="present"
                  stroke="#2563eb"
                  strokeWidth={3}
                  name="Present"
                />
                <Line
                  type="monotone"
                  dataKey="absent"
                  stroke="#f97316"
                  strokeWidth={3}
                  name="Absent"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Academic performance */}
        <div className="dashboard-card">
          <div className="card-heading">
            <div>
              <h3>Academic Performance</h3>
              <p>Average performance by subject</p>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="subject" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#16a34a" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gender distribution */}
        <div className="dashboard-card">
          <div className="card-heading">
            <div>
              <h3>Gender Distribution</h3>
              <p>Learner population by gender</p>
            </div>
          </div>

          <div className="chart-container gender-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  dataKey="value"
                  nameKey="gender"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {genderData.map((entry, index) => (
                    <Cell
                      key={entry.gender}
                      fill={genderColors[index % genderColors.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent activities */}
      <div className="dashboard-card activities-card">
        <div className="card-heading">
          <div>
            <h3>Recent Activities</h3>
            <p>Latest updates from your school</p>
          </div>

          <Clock size={20} />
        </div>

        <div className="activities-list">
          {recentActivities.map((activity, index) => (
            <div className="activity-item" key={index}>
              <div className="activity-icon">
                <UserRound size={19} />
              </div>

              <div className="activity-details">
                <h4>{activity.title}</h4>
                <p>{activity.description}</p>
              </div>

              <span className="activity-time">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
