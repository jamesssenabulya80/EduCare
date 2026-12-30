import { useState } from "react";
import {
  BookOpen,
  ClipboardList,
  GraduationCap,
  TrendingUp,
} from "lucide-react";

function Academics() {
  const [selectedYear, setSelectedYear] = useState("2026");
  const [selectedTerm, setSelectedTerm] = useState("Term 1");
  const [selectedClass, setSelectedClass] = useState("All Classes");

  return (
    <div className="academics-page">
      {/* Page heading */}
      <div className="academics-header">
        <div>
          <h1>Academics</h1>
          <p>
            Manage assessments, examination results and learner academic
            performance.
          </p>
        </div>

        <button className="add-assessment-btn">+ Create Assessment</button>
      </div>

      {/* Academic filters */}
      <div className="academic-filters">
        <div className="filter-group">
          <label>Academic Year</label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Term</label>
          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
          >
            <option value="Term 1">Term 1</option>
            <option value="Term 2">Term 2</option>
            <option value="Term 3">Term 3</option>
          </select>
        </div>

        <div className="filter-group">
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

      {/* Academic overview - we will add real data here */}
      <div className="academic-overview">
        <div className="academic-placeholder">
          <div className="academic-placeholder-icon">
            <BookOpen size={22} />
          </div>
          <h3>Academic Overview</h3>
          <p>Performance summaries will appear here.</p>
        </div>

        <div className="academic-placeholder">
          <div className="academic-placeholder-icon">
            <ClipboardList size={22} />
          </div>
          <h3>Assessments</h3>
          <p>Manage tests and examinations.</p>
        </div>

        <div className="academic-placeholder">
          <div className="academic-placeholder-icon">
            <GraduationCap size={22} />
          </div>
          <h3>Results</h3>
          <p>Monitor learner academic results.</p>
        </div>

        <div className="academic-placeholder">
          <div className="academic-placeholder-icon">
            <TrendingUp size={22} />
          </div>
          <h3>Performance</h3>
          <p>Track academic progress.</p>
        </div>
      </div>
    </div>
  );
}

export default Academics;
