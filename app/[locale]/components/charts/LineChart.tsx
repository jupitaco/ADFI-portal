import React from "react";
import {
  LineChart,
  Line,
  //CartesianGrid,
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
  // const data = [
  //   {
  //     name: "2000",
  //     uv: 4000,
  //     pv: 2400,
  //     amt: 2400,
  //   },
  //   {
  //     name: "2001",
  //     uv: 3000,
  //     pv: 1398,
  //     amt: 2210,
  //   },
  //   {
  //     name: "2002",
  //     uv: 2000,
  //     pv: 9800,
  //     amt: 2290,
  //   },
  //   {
  //     name: "2003",
  //     uv: 2780,
  //     pv: 3908,
  //     amt: 2000,
  //   },
  //   {
  //     name: "2004",
  //     uv: 1890,
  //     pv: 4800,
  //     amt: 2181,
  //   },
  //   {
  //     name: "2005",
  //     uv: 2390,
  //     pv: 3800,
  //     amt: 2500,
  //   },
  //   {
  //     name: "2006",
  //     uv: 3490,
  //     pv: 4300,
  //     amt: 2100,
  //   },
  // ];
  return (
    <>
      {/* <LineChart width={400} height={400} data={data}>
        <Line type="monotone" dataKey="uv" stroke="#8884d8" />
      </LineChart> */}
      <LineChart width={800} height={500} data={data}>
        <Line type="linear" dataKey="uv" stroke="green" />
        {/* <CartesianGrid stroke="#ccc" /> */}
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </>
  );
};

export default LineOne;
