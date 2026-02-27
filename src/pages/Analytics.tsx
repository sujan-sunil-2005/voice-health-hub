import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

const symptomData = [
  { name: "Headache", count: 42 },
  { name: "Fatigue", count: 35 },
  { name: "Chest Pain", count: 28 },
  { name: "Cough", count: 24 },
  { name: "Joint Pain", count: 20 },
  { name: "Nausea", count: 18 },
];

const severityData = [
  { name: "Mild", value: 45 },
  { name: "Moderate", value: 35 },
  { name: "Severe", value: 20 },
];

const SEVERITY_COLORS = ["hsl(152, 69%, 41%)", "hsl(38, 92%, 50%)", "hsl(0, 72%, 51%)"];

const visitData = [
  { month: "Sep", visits: 32 },
  { month: "Oct", visits: 45 },
  { month: "Nov", visits: 38 },
  { month: "Dec", visits: 52 },
  { month: "Jan", visits: 48 },
  { month: "Feb", visits: 61 },
];

export default function Analytics() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">Analytics</h2>
        <p className="text-sm text-muted-foreground">Clinical data insights and trends</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Most Common Symptoms</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={symptomData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
                <Tooltip
                  contentStyle={{
                    borderRadius: "0.75rem",
                    border: "1px solid hsl(214, 20%, 90%)",
                    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.07)",
                  }}
                />
                <Bar dataKey="count" fill="hsl(211, 84%, 47%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="font-display text-lg">Severity Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {severityData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={SEVERITY_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-display text-lg">Patient Visits Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={visitData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 16%, 47%)" />
                <Tooltip
                  contentStyle={{
                    borderRadius: "0.75rem",
                    border: "1px solid hsl(214, 20%, 90%)",
                    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.07)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="visits"
                  stroke="hsl(211, 84%, 47%)"
                  strokeWidth={2.5}
                  dot={{ fill: "hsl(211, 84%, 47%)", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
