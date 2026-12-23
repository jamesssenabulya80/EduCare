import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { attendanceData } from "../../data/dashboardData";

function AttendanceChart() {
  return (
    <div className="chart-card">
      <div className="chart-heading">
        <div>
          <h3>Attendance Overview</h3>
          <p>Daily learner attendance</p>
        </div>
        <span className="chart-label">Weekly</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={attendanceData}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#edf0f5"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8490a5", fontSize: 12 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8490a5", fontSize: 12 }}
            />

            <Tooltip />
            <Legend />

            <Line
              type="monotone"
              dataKey="present"
              name="Present"
              stroke="#249b72"
              strokeWidth={3}
              dot={{ r: 4 }}
            />

            <Line
              type="monotone"
              dataKey="absent"
              name="Absent"
              stroke="#e36b6b"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AttendanceChart;
