import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";

import ClassDistribution from "../components/charts/ClassDistributionChart";
import AttendanceChart from "../components/charts/AttendanceChart";
import PerformanceChart from "../components/charts/PerfomanceChart";

import {
  schoolStats,
  genderData,
  recentActivities,
} from "../data/dashboardData";

import { Users, UserRound } from "lucide-react";

function Dashboard() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <div className="dashboard-content">
          <section className="stats-grid">
            {schoolStats.map((stat) => (
              <StatCard key={stat.title} stat={stat} />
            ))}
          </section>

          <section className="charts-grid">
            <ClassDistribution />
            <AttendanceChart />
          </section>

          <section className="bottom-grid">
            <PerformanceChart />

            <div className="chart-card">
              <div className="chart-heading">
                <div>
                  <h3>Gender Distribution</h3>
                  <p>Learner population</p>
                </div>
              </div>

              <div className="gender-summary">
                <div className="gender-item">
                  <div className="gender-icon male">
                    <UserRound size={22} />
                  </div>
                  <div>
                    <h3>{genderData[0].value}</h3>
                    <p>Male learners</p>
                  </div>
                </div>

                <div className="gender-item">
                  <div className="gender-icon female">
                    <Users size={22} />
                  </div>
                  <div>
                    <h3>{genderData[1].value}</h3>
                    <p>Female learners</p>
                  </div>
                </div>
              </div>

              <div className="gender-bar">
                <div
                  className="male-bar"
                  style={{
                    width: `${
                      (genderData[0].value /
                        (genderData[0].value + genderData[1].value)) *
                      100
                    }%`,
                  }}
                />
                <div className="female-bar" />
              </div>

              <p className="gender-note">Total of 248 registered learners</p>
            </div>
          </section>

          <section className="chart-card activity-card">
            <div className="chart-heading">
              <div>
                <h3>Recent School Activities</h3>
                <p>Latest administrative updates</p>
              </div>
            </div>

            <div className="activity-list">
              {recentActivities.map((activity, index) => (
                <div className="activity-item" key={index}>
                  <div className="activity-marker" />

                  <div className="activity-details">
                    <h4>{activity.title}</h4>
                    <p>{activity.description}</p>
                  </div>

                  <span className="activity-time">{activity.time}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
