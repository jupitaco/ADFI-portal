import React from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const LineOne = () => {
  const data = [
    { name: "Page A", uv: 400, pv: 2400, amt: 2400 },
    { name: "Page B", uv: 600, pv: 2600, amt: 2600 },
    { name: "Page C", uv: 800, pv: 2800, amt: 2800 },
    { name: "Page D", uv: 3000, pv: 300, amt: 800 },
    { name: "Page E", uv: 1200, pv: 2800, amt: 2800 },
  ];
  return (
    <>
      {/* <LineChart width={400} height={400} data={data}>
        <Line type="monotone" dataKey="uv" stroke="#8884d8" />
      </LineChart> */}
      <LineChart width={600} height={300} data={data}>
        <Line type="linear" dataKey="uv" stroke="#8884d8" />
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </>
  );
};

export default LineOne;
