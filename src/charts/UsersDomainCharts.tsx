// src/components/UsersDomainsChart.tsx
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface UsersDomainsChartProps {
  users: number;
  domains: number;
}

export default function UsersDomainsChart({ users, domains }: UsersDomainsChartProps) {
  // Prepare data for recharts
  const data = [
    { name: "Stats", Users: users, Domains: domains },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Users vs Domains
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barSize={80}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" tick={false} /> {/* just "Stats" */}
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="Users" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          <Bar dataKey="Domains" fill="#10b981" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
