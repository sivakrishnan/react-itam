import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";

// const data = [
//   { name: "Warranty", Network: 213, Server: 11 },
//   { name: "AMC", Network: 35, Server: 21 },
//   { name: "Expired", Network: 189, Server: 29 }
// ];

export default function RenewalDueStatus({data, basicKey}) {
  return (
    <BarChart width={600} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey={basicKey} />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="Network Component" fill="#93C5FD" />
      <Bar dataKey="Server Component"  fill="#86EFAC"/>
    </BarChart>
  );
}