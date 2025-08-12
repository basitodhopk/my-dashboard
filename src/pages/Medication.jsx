import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from "recharts";
import { FaPills } from "react-icons/fa";

const medicationData = [
  { day: "Mon", taken: 2, missed: 0 },
  { day: "Tue", taken: 2, missed: 0 },
  { day: "Wed", taken: 1, missed: 1 },
  { day: "Thu", taken: 2, missed: 0 },
  { day: "Fri", taken: 2, missed: 0 },
  { day: "Sat", taken: 2, missed: 0 },
  { day: "Sun", taken: 1, missed: 1 }
];

const Medication = () => {
  return (
    <div className="col-12 col-lg-12">
      <div className="card h-100 shadow-lg bg-dark" style={{ color: "#ffd600", border: "none" }}>
        <div className="card-body">
          <h5 className="mb-4" style={{ color: "#ffd600" }}>
            <FaPills className="me-2" /> Medication
          </h5>
          <div style={{ height: 300 }} className="w-100 rounded p-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={medicationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffd60033" />
                <XAxis dataKey="day" stroke="#ffd600" />
                <YAxis stroke="#ffd600" domain={[0, 3]} />
                <Tooltip contentStyle={{ background: "#111", color: "#ffd600", border: "1px solid #ffd600" }} />
                <Legend wrapperStyle={{ color: "#ffd600" }} />
                <Line
                  type="monotone"
                  dataKey="taken"
                  name="Medication Taken"
                  stroke="#ffd600"
                  strokeWidth={4}
                  dot={{ r: 6, fill: "#ffd600", stroke: "#111", strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="missed"
                  name="Medication Missed"
                  stroke="#ff9900"
                  strokeWidth={4}
                  dot={{ r: 6, fill: "#ff9900", stroke: "#111", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="d-flex justify-content-between mt-4">
            <div className="bg-dark p-2 rounded" style={{ width: "45%" }}>
              <h6 className="mb-2" style={{ color: "#ffd600" }}>Medication Taken</h6>
              <h4 className="mb-0" style={{ color: "#ffd600" }}>12/14</h4>
            </div>
            <div className="bg-dark p-2 rounded" style={{ width: "45%" }}>
              <h6 className="mb-2" style={{ color: "#ffd600" }}>Medication Missed</h6>
              <h4 className="mb-0" style={{ color: "#ffd600" }}>2/14</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Medication;
