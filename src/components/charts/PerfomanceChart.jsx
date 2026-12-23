import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { performanceData } from "../../data/dashboardData";

function PerformanceChart() {
  return (
    <div className="chart-card">
      <div className="chart-heading">
        <div>
          <h3>Academic Performance</h3>
          <p>Average scores by subject (%)</p>
        </div>
        <span className="chart-label">Overview</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={performanceData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#edf0f5"
            />

            <XAxis
              dataKey="subject"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8490a5", fontSize: 11 }}
            />

            <YAxis
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8490a5", fontSize: 12 }}
            />

            <Tooltip />

            <Bar
              dataKey="score"
              name="Average score"
              fill="#3267d6"
              radius={[5, 5, 0, 0]}
              barSize={35}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PerformanceChart;
