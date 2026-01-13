"use client";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { name: "CA", fullName: "California", sales: 3898158 },
  { name: "TX", fullName: "Texas", sales: 2596144 },
  { name: "NY", fullName: "New York", sales: 2168133 },
  { name: "FL", fullName: "Florida", sales: 1595347 },
  { name: "IL", fullName: "Illinois", sales: 1092246 },
  { name: "PA", fullName: "Pennsylvania", sales: 974558 },
  { name: "OH", fullName: "Ohio", sales: 880871 },
  { name: "GA", fullName: "Georgia", sales: 811294 },
  { name: "WA", fullName: "Washington", sales: 808344 },
  { name: "NJ", fullName: "New Jersey", sales: 806890 },
];

const formatSales = (value: number) => {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  return `$${(value / 1000).toFixed(0)}K`;
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
      <div className="bg-white p-3 border rounded-lg shadow-lg">
        <p className="font-semibold text-gray-900">{item.fullName}</p>
        <p className="text-sm text-gray-600">
          Sales: {formatSales(item.sales)}
        </p>
      </div>
    );
  }
  return null;
};

export default function Map() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Top 10 States by Sales</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis
                type="number"
                tickFormatter={formatSales}
                fontSize={12}
              />
              <YAxis
                type="category"
                dataKey="name"
                fontSize={12}
                width={40}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="sales" radius={[0, 4, 4, 0]}>
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={`hsl(200, ${70 - index * 5}%, ${50 + index * 3}%)`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
