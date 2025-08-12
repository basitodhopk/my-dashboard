import React from "react";
import StatCard from "../components/StatCard";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area
} from "recharts";
import { FaHeartbeat, FaPills } from "react-icons/fa";

// Sample IoT medical data for two charts

// Chart 1: Patient's Heart Rate over Time
const heartRateData = [
  { time: "08:00", bpm: 78 },
  { time: "09:00", bpm: 82 },
  { time: "10:00", bpm: 80 },
  { time: "11:00", bpm: 85 },
  { time: "12:00", bpm: 88 },
  { time: "13:00", bpm: 90 },
  { time: "14:00", bpm: 87 }
];

// Chart 2: Medicine Dosage/Intake over Days
const medicineData = [
  { day: "Mon", taken: 2, missed: 0 },
  { day: "Tue", taken: 2, missed: 0 },
  { day: "Wed", taken: 1, missed: 1 },
  { day: "Thu", taken: 2, missed: 0 },
  { day: "Fri", taken: 2, missed: 0 },
  { day: "Sat", taken: 2, missed: 0 },
  { day: "Sun", taken: 1, missed: 1 }
];

// Chart 3: Blood Pressure over Time
const bloodPressureData = [
  { time: "08:00", systolic: 120, diastolic: 80 },
  { time: "09:00", systolic: 122, diastolic: 82 },
  { time: "10:00", systolic: 121, diastolic: 81 },
  { time: "11:00", systolic: 123, diastolic: 83 },
  { time: "12:00", systolic: 125, diastolic: 85 },
  { time: "13:00", systolic: 126, diastolic: 86 },
  { time: "14:00", systolic: 124, diastolic: 84 }
];

export default function Dashboard() {
  return (
    <div className="dashboard-grid container-fluid content-area" style={{ minHeight: "100vh", padding: "32px 0" }}>
      <div className="row g-3">
        {/* Stat Cards */}
        <div className="col-12 col-lg-4">
          <div className="premium-stat-card d-flex align-items-center p-4 rounded shadow bg-warning" style={{ color: "#111", minHeight: 120 }}>
            <div className="me-4" style={{ fontSize: 48, color: "#111" }}>
              <FaHeartbeat />
            </div>
            <StatCard
              title="Avg Heart Rate"
              value="84 bpm"
              className="bg-transparent text-black p-0 m-0"
              style={{ background: "none", color: "#111" }}
            />
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <div className="premium-stat-card d-flex align-items-center p-4 rounded shadow bg-warning" style={{ color: "#ffd600", minHeight: 120 }}>
            <div className="me-4" style={{ fontSize: 40, color: "#111" }}>
              <FaPills />
            </div>
            <StatCard
              title="Total Doses Taken"
              value="12"
              className="bg-transparent text-dark p-0 m-0"
              style={{ background: "none", color: "#ffd600" }}
            />
          </div>
        </div>
        <div className="col-12 col-lg-4">
          <div className="premium-stat-card d-flex align-items-center p-4 rounded shadow bg-warning" style={{ color: "#111", minHeight: 120 }}>
            <div className="me-4" style={{ fontSize: 40, color: "#111" }}>
              <FaPills />
            </div>
            <StatCard
              title="Missed Doses"
              value="2"
              className="bg-transparent text-black p-0 m-0"
              style={{ background: "none", color: "#111" }}
            />
          </div>
        </div>

        {/* Chart 1: Heart Rate */}
        <div className="col-12 col-lg-8">
          <div className="card h-100 shadow-lg bg-dark" style={{ color: "#ffd600", border: "none" }}>
            <div className="card-body">
              <h5 className="mb-4" style={{ color: "#ffd600" }}>
                <FaHeartbeat className="me-2" /> Heart Rate (bpm)
              </h5>
              <div style={{ height: 300 }} className="w-100 rounded p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={heartRateData}>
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
            </div>
          </div>
        </div>

        {/* Chart 2: Medicine Intake */}
        <div className="col-12 col-lg-4">
          <div className="card h-100 shadow-lg bg-warning" style={{ color: "#111", border: "none" }}>
            <div className="card-body">
              <h5 className="mb-4" style={{ color: "#111" }}>
                <FaPills className="me-2" /> Medicine Intake (per day)
              </h5>
              <div className="popular-stock card p-3 mt-3 border-0 bg-dark" style={{ color: "#ffd600" }}>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <div className="fw-bold" style={{ color: "#ffd600" }}>This Week</div>
                    <small className="text-success">Adherence: 86%</small>
                  </div>
                  <div className="fw-bold" style={{ color: "#ffd600" }}>14 doses</div>
                </div>
                <div className="mt-3" style={{ height: 100 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={medicineData}>
                      <defs>
                        <linearGradient id="colorTaken" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ffd600" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#ffd600" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorMissed" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ff4d4f" stopOpacity={0.7}/>
                          <stop offset="95%" stopColor="#ff4d4f" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" stroke="#ffd600" />
                      <YAxis hide />
                      <Tooltip contentStyle={{ background: "#ffd600", color: "#111", border: "1px solid #111" }} />
                      <Area
                        type="monotone"
                        dataKey="taken"
                        name="Taken"
                        stroke="#ffd600"
                        fillOpacity={1}
                        fill="url(#colorTaken)"
                      />
                      <Area
                        type="monotone"
                        dataKey="missed"
                        name="Missed"
                        stroke="#ff4d4f"
                        fillOpacity={1}
                        fill="url(#colorMissed)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 3: Blood Pressure */}
        <div className="col-12 col-lg-8">
          <div className="card h-100 shadow-lg bg-dark" style={{ color: "#ffd600", border: "none" }}>
            <div className="card-body">
              <h5 className="mb-4" style={{ color: "#ffd600" }}>
                Blood Pressure (mmHg)
              </h5>
              <div style={{ height: 300 }} className="w-100 rounded p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={bloodPressureData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffd60033" />
                    <XAxis dataKey="time" stroke="#ffd600" />
                    <YAxis stroke="#ffd600" domain={[100, 130]} />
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
                      stroke="#ff4d4f"
                      strokeWidth={4}
                      dot={{ r: 6, fill: "#ff4d4f", stroke: "#111", strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
