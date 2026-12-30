import { useMemo, useState } from "react";
import {
  FileText,
  GraduationCap,
  CalendarCheck,
  ShieldCheck,
  Users,
  Download,
  Printer,
  Search,
  TrendingUp,
  Clock,
  CheckCircle,
} from "lucide-react";

const reportData = [
  {
    id: "RPT001",
    title: "Academic Performance Summary",
    category: "Academic",
    description: "Summary of learner performance across all classes.",
    date: "2026-12-20",
    status: "Available",
  },
  {
    id: "RPT002",
    title: "Class Attendance Summary",
    category: "Attendance",
    description: "Attendance records and attendance rates by class.",
    date: "2026-12-22",
    status: "Available",
  },
  {
    id: "RPT003",
    title: "Discipline Records Summary",
    category: "Discipline",
    description: "Overview of recorded and resolved discipline cases.",
    date: "2026-12-24",
    status: "Available",
  },
  {
    id: "RPT004",
    title: "Learner Enrolment Report",
    category: "School",
    description: "Learner numbers and distribution across classes.",
    date: "2026-12-26",
    status: "Available",
  },
  {
    id: "RPT005",
    title: "Staff Directory Report",
    category: "School",
    description: "Summary of teaching and non-teaching staff.",
    date: "2026-12-28",
    status: "Available",
  },
];

const reportStats = [
  {
    title: "Total Learners",
    value: "248",
    note: "Across P1–P7",
    icon: Users,
    color: "blue",
  },
  {
    title: "Average Attendance",
    value: "88.7%",
    note: "School attendance",
    icon: CalendarCheck,
    color: "green",
  },
  {
    title: "Academic Average",
    value: "76.4%",
    note: "Overall performance",
    icon: GraduationCap,
    color: "purple",
  },
  {
    title: "Pending Cases",
    value: "2",
    note: "Discipline records",
    icon: Clock,
    color: "orange",
  },
];

const categories = [
  "All Categories",
  "Academic",
  "Attendance",
  "Discipline",
  "School",
];

function Reports() {
  const [category, setCategory] = useState("All Categories");
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("This Term");

  const filteredReports = useMemo(() => {
    return reportData.filter((report) => {
      const matchesCategory =
        category === "All Categories" || report.category === category;

      const matchesSearch =
        report.title.toLowerCase().includes(search.toLowerCase()) ||
        report.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="reports-page">
      {/* Page Header */}
      <div className="reports-header">
        <div>
          <p className="reports-breadcrumb">Management / Reports</p>
          <h1>Reports & Analytics</h1>
          <p className="reports-subtitle">
            View school performance, monitor progress and generate reports.
          </p>
        </div>

        <button className="reports-print-btn" onClick={handlePrint}>
          <Printer size={17} />
          Print Reports
        </button>
      </div>

      {/* Summary Cards */}
      <div className="reports-stats-grid">
        {reportStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="reports-stat-card" key={stat.title}>
              <div className={`reports-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <div>
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span>{stat.note}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Categories */}
      <div className="reports-section">
        <div className="reports-section-heading">
          <div>
            <h2>Report Categories</h2>
            <p>Choose the type of information you want to review.</p>
          </div>
        </div>

        <div className="reports-category-grid">
          <button
            className={`reports-category-card ${
              category === "Academic" ? "selected" : ""
            }`}
            onClick={() => setCategory("Academic")}
          >
            <div className="reports-category-icon academic">
              <GraduationCap size={23} />
            </div>
            <h3>Academic Reports</h3>
            <p>Assessment results and learner performance.</p>
            <span>
              View reports <span aria-hidden="true">→</span>
            </span>
          </button>

          <button
            className={`reports-category-card ${
              category === "Attendance" ? "selected" : ""
            }`}
            onClick={() => setCategory("Attendance")}
          >
            <div className="reports-category-icon attendance">
              <CalendarCheck size={23} />
            </div>
            <h3>Attendance Reports</h3>
            <p>Attendance records and class summaries.</p>
            <span>
              View reports <span aria-hidden="true">→</span>
            </span>
          </button>

          <button
            className={`reports-category-card ${
              category === "Discipline" ? "selected" : ""
            }`}
            onClick={() => setCategory("Discipline")}
          >
            <div className="reports-category-icon discipline">
              <ShieldCheck size={23} />
            </div>
            <h3>Discipline Reports</h3>
            <p>Incidents, follow-ups and case outcomes.</p>
            <span>
              View reports <span aria-hidden="true">→</span>
            </span>
          </button>

          <button
            className={`reports-category-card ${
              category === "School" ? "selected" : ""
            }`}
            onClick={() => setCategory("School")}
          >
            <div className="reports-category-icon school">
              <Users size={23} />
            </div>
            <h3>School Reports</h3>
            <p>Enrolment, classes and staff information.</p>
            <span>
              View reports <span aria-hidden="true">→</span>
            </span>
          </button>
        </div>
      </div>

      {/* Report Directory */}
      <div className="reports-section">
        <div className="reports-section-heading reports-list-heading">
          <div>
            <h2>Available Reports</h2>
            <p>Browse and filter the reports available in EduManage.</p>
          </div>

          <select
            className="reports-period-select"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option>This Term</option>
            <option>Term 1</option>
            <option>Term 2</option>
            <option>Term 3</option>
            <option>This Year</option>
          </select>
        </div>

        <div className="reports-toolbar">
          <div className="reports-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search reports..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="reports-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="reports-table-wrapper">
          <table className="reports-table">
            <thead>
              <tr>
                <th>REPORT</th>
                <th>CATEGORY</th>
                <th>DATE CREATED</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.id}>
                  <td>
                    <div className="reports-name-cell">
                      <div className="reports-file-icon">
                        <FileText size={19} />
                      </div>
                      <div>
                        <strong>{report.title}</strong>
                        <span>{report.description}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`reports-category-label ${report.category.toLowerCase()}`}
                    >
                      {report.category}
                    </span>
                  </td>

                  <td>{report.date}</td>

                  <td>
                    <span className="reports-status">
                      <CheckCircle size={14} />
                      {report.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="reports-action-btn"
                      onClick={handlePrint}
                      title="Print report list"
                    >
                      <Printer size={16} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan="5" className="reports-empty">
                    No reports match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="reports-table-footer">
          Showing {filteredReports.length} of {reportData.length} reports
        </div>
      </div>

      <div className="reports-note">
        <TrendingUp size={19} />
        <div>
          <strong>About your school reports</strong>
          <p>
            These figures and report records are demonstration data for now.
            They will become live reports when we connect the Academics,
            Attendance, Discipline, Learners and Staff sections to shared data.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Reports;
