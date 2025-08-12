import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from "recharts";
import { FaHeartbeat } from "react-icons/fa";

const medicalData = [
  { time: "08:00", bpm: 78 },
  { time: "09:00", bpm: 82 },
  { time: "10:00", bpm: 80 },
  { time: "11:00", bpm: 85 },
  { time: "12:00", bpm: 88 },
  { time: "13:00", bpm: 90 },
  { time: "14:00", bpm: 87 }
];

const bloodPressureData = [
  { time: "08:00", systolic: 120, diastolic: 80 },
  { time: "09:00", systolic: 122, diastolic: 82 },
  { time: "10:00", systolic: 121, diastolic: 81 },
  { time: "11:00", systolic: 123, diastolic: 83 },
  { time: "12:00", systolic: 125, diastolic: 85 },
  { time: "13:00", systolic: 126, diastolic: 86 },
  { time: "14:00", systolic: 124, diastolic: 84 }
];

const Medical = () => {
  return (
    <div className="col-12 col-lg-4">
      <div className="card h-100 shadow-lg bg-dark" style={{ color: "#ffd600", border: "none" }}>
        <div className="card-body">
          <h5 className="mb-4" style={{ color: "#ffd600" }}>
            <FaHeartbeat className="me-2" /> Heart Rate (bpm)
          </h5>
          <div style={{ height: 300 }} className="w-100 rounded p-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={medicalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffd60033" />
                <XAxis dataKey="time" stroke="#ffd600" />
                <YAxis stroke="#ffd600" domain={[70, 100]} />
                <Tooltip contentStyle={{ background: "#111", color: "#ffd600", border: "1px solid #ffd600" }} />
                <Legend wrapperStyle={{ color: "#ffd600" }} />
                <Line
                  type="monotone"
                  dataKey="bpm"
                  name="Heart Rate"
                  stroke="#ffd600"
                  strokeWidth={4}
                  dot={{ r: 6, fill: "#ffd600", stroke: "#111", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <h5 className="mb-4" style={{ color: "#ffd600" }}>
            Blood Pressure
          </h5>
          <div style={{ height: 300 }} className="w-100 rounded p-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bloodPressureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffd60033" />
                <XAxis dataKey="time" stroke="#ffd600" />
                <YAxis stroke="#ffd600" domain={[100, 150]} />
                <Tooltip contentStyle={{ background: "#111", color: "#ffd600", border: "1px solid #ffd600" }} />
                <Legend wrapperStyle={{ color: "#ffd600" }} />
                <Line
                  type="monotone"
                  dataKey="systolic"
                  name="Systolic"
                  stroke="#ffd600"
                  strokeWidth={4}
                  dot={{ r: 6, fill: "#ffd600", stroke: "#111", strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="diastolic"
                  name="Diastolic"
                  stroke="#ff9900"
                  strokeWidth={4}
                  dot={{ r: 6, fill: "#ff9900", stroke: "#111", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p>Ye cheez add ki hai</p>
          <p>Or cheez add ki hai</p>
        </div>
      </div>
    </div>
  );
};

export default Medical;
