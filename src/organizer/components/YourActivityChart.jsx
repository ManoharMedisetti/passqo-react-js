import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const DEFAULT_DATA = [
  { day: "Mon", value: 15 },
  { day: "Tue", value: 20 },
  { day: "Wed", value: 12 },
  { day: "Thu", value: 16 },
  { day: "Fri", value: 21 },
  { day: "Sat", value: 18 },
  { day: "Sun", value: 25 },
];

const EMPTY_DATA = [
  { day: "Mon", value: 0 },
  { day: "Tue", value: 0 },
  { day: "Wed", value: 0 },
  { day: "Thu", value: 0 },
  { day: "Fri", value: 0 },
  { day: "Sat", value: 0 },
  { day: "Sun", value: 0 },
];

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f172a] text-white px-2.5 py-1 rounded-lg text-xs font-semibold shadow-md">
        <span>{label}: </span>
        <span className="text-[#00C896] font-bold">{payload[0].value} tickets</span>
      </div>
    );
  }
  return null;
}

export function YourActivityChart({ data: propData }) {
  const chartData =
    propData && propData.length > 0
      ? propData
      : propData !== undefined
      ? EMPTY_DATA
      : DEFAULT_DATA;

  const totalThisWeek = chartData.reduce((acc, curr) => acc + (curr.value || 0), 0);
  const maxVal = Math.max(...chartData.map((d) => d.value || 0), 20);

  return (
    <div className="bg-white rounded-xl border border-[#e2e8f0] p-6 shadow-xs flex flex-col justify-between h-full min-h-[220px]">
      {/* Header: Clean & Concise */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-[#0f172a] text-lg font-semibold">
            Tickets Sold
          </h3>
          <p className="text-xs text-[#64748b]">This week</p>
        </div>
        <span className="text-xs font-semibold text-[#00A87D] bg-[#00C896]/10 border border-[#00C896]/20 px-2.5 py-1 rounded-lg">
          {totalThisWeek} total
        </span>
      </div>

      {/* Chart: Expands to match GreetingBanner height */}
      <div className="w-full flex-1 min-h-[170px] pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="venueActivityGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00C896" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#00C896" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#94A3B8", fontSize: 10.5, fontWeight: 500 }}
              dy={5}
            />
            <YAxis
              domain={[0, maxVal]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#94A3B8", fontSize: 10, fontWeight: 500 }}
              dx={-2}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#00C896"
              strokeWidth={2.5}
              fill="url(#venueActivityGlow)"
              dot={{ r: 3.5, fill: "#00C896", stroke: "#FFFFFF", strokeWidth: 1.5 }}
              activeDot={{ r: 5, fill: "#00C896", stroke: "#FFFFFF", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default YourActivityChart;
