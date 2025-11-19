import React, { use } from "react";
import { Bar, BarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const MarksChart = ({ marksDataPromise }) => {
  const marksDataRes = use(marksDataPromise);
  const marksData = marksDataRes.data;

  //   console.log(marksData);
  const marksChartData = marksData.map((studentData) => {
    const student = {
      id: studentData.id,
      name: studentData.name,
      physics: studentData.marks.physics,
      math: studentData.marks.math,
      chemistry: studentData.marks.chemistry,
      english: studentData.marks.english,
    };
    const avg = (student.physics+student.math+student.chemistry+student.english)/4;
  student.avg=avg;
    return student;
  });
  console.log(marksChartData);
  
  return <div>
    <div className="w-full flex justify-center mt-10">
      <ResponsiveContainer width="90%" height={400}>
        <BarChart data={marksChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Bar dataKey="physics" fill="#8884d8" />
          <Bar dataKey="math" fill="#82ca9d" />
          <Bar dataKey="chemistry" fill="#FF5733" />
          <Bar dataKey="english" fill="#FFC300" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>;
};

export default MarksChart;
