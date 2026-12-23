import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { classData } from "../../data/dashboardData";

function ClassDistribution() {
  return (
    <div className="chart-card">
      <div className="chart-heading">
        <div>
          <h3>Learners by Class</h3>
          <p>Distribution across primary classes</p>
        </div>
        <span className="chart-label">This term</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={classData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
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

            <Tooltip
              cursor={{ fill: "#f3f6fb" }}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #e9edf4",
              }}
            />

            <Bar
              dataKey="learners"
              fill="#3267d6"
              radius={[5, 5, 0, 0]}
              barSize={32}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ClassDistribution;
