import React from "react";
import {
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const ResultChart = () => {
  const resultData = [
    {
      name: "Rupa",
      roll: 1,
      physics: 85,
      math: 92,
      chemistry: 78,
      english: 88,
    },
    {
      name: "Sami",
      roll: 2,
      physics: 80,
      math: 75,
      chemistry: 82,
      english: 90,
    },
    {
      name: "Arif",
      roll: 3,
      physics: 72,
      math: 68,
      chemistry: 74,
      english: 81,
    },
    {
      name: "Nusrat",
      roll: 4,
      physics: 90,
      math: 95,
      chemistry: 88,
      english: 93,
    },
    {
      name: "Rahim",
      roll: 5,
      physics: 65,
      math: 70,
      chemistry: 60,
      english: 72,
    },
    {
      name: "Tania",
      roll: 6,
      physics: 78,
      math: 83,
      chemistry: 80,
      english: 85,
    },
    {
      name: "Jamil",
      roll: 7,
      physics: 88,
      math: 90,
      chemistry: 86,
      english: 89,
    },
    {
      name: "Farhana",
      roll: 8,
      physics: 92,
      math: 85,
      chemistry: 90,
      english: 91,
    },
    {
      name: "Mehedi",
      roll: 9,
      physics: 70,
      math: 72,
      chemistry: 68,
      english: 75,
    },
    {
      name: "Lamia",
      roll: 10,
      physics: 95,
      math: 98,
      chemistry: 92,
      english: 96,
    },
  ];

  return (
    <div>
      <div className="w-full flex justify-center">
        <ResponsiveContainer width="80%" height={400}>
          <LineChart data={resultData}>
            <XAxis dataKey="name" />
            <YAxis />

            <Legend />
            <Tooltip></Tooltip>
            <Line type="monotone" dataKey="physics" stroke="#8884d8" />
            <Line type="monotone" dataKey="math" stroke="#82ca9d" />
            <Line type="monotone" dataKey="chemistry" stroke="#FF5733" />
            <Line type="monotone" dataKey="english" stroke="#FFC300" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ResultChart;
