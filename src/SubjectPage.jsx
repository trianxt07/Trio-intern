import { useState } from "react";
import "./SubjectPage.css";
import StudyLogs from "./StudyLogs";
import ERegSection from "./ERegSection";

export default function SubjectPage() {

  // ✅ ONLY ONE STATE
  const [activeTab, setActiveTab] = useState("visits");

  return (
    <div className="subject-page">

      {/* TOP TABS */}
      <div className="top-tabs">
        <span>Subjects</span>
        <span>Progress Notes</span>
        <span>Comments</span>
        <span>Files</span>

        <span
          onClick={() => setActiveTab("logs")}
          className={activeTab === "logs" ? "active" : ""}
        >
          Logs
        </span>

        <span
          onClick={() => setActiveTab("ereg")}
          className={activeTab === "ereg" ? "active" : ""}
        >
          eReg
        </span>
      </div>

      {/* HEADER */}
      <div className="header">
        <div className="left">
          <div className="avatar"></div>
          <div>
            <h2>T-S 123-0001</h2>
            <p><b>Subject ID:</b> 123-0001</p>
            <p><b>Randomization ID:</b></p>
            <p><b>Randomization Date:</b></p>
            <p>In Screening</p>
          </div>
        </div>

        <div className="right">
          <p><b>Sex:</b> Female</p>
          <p><b>Gender:</b> Female</p>
          <p><b>DOB:</b> 04-Mar-1958</p>
        </div>
      </div>

      {/* SUB TABS */}
      <div className="sub-tabs">
        <span
          onClick={() => setActiveTab("visits")}
          className={activeTab === "visits" ? "active" : ""}
        >
          Visit Schedule
        </span>

        <span
          onClick={() => setActiveTab("progress")}
          className={activeTab === "progress" ? "active" : ""}
        >
          Progress Notes
        </span>

        <span
          onClick={() => setActiveTab("profile")}
          className={activeTab === "profile" ? "active" : ""}
        >
          Profile Changes
        </span>

        <span
          onClick={() => setActiveTab("logs")}
          className={activeTab === "logs" ? "active" : ""}
        >
          Logs
        </span>
      </div>

      {/* TODO */}
      <div className="todo">
        <span>To-dos Summary</span>
        <span className="red">1 Overdue</span>
        <span className="yellow">0 Immediate</span>
        <span className="green">0 Available</span>
        <span className="view">VIEW TO-DOS</span>
      </div>

      {/* FILE INFO */}
      <p className="file-info">
        <span className="link">1 Files</span> attached to T-S 123-0001
      </p>

      {/* ✅ CONTENT SWITCH */}
      {activeTab === "visits" && (
        <div className="table-box">
          <div className="table-top">
            <span>Show 25 entries</span>
            <span>Search: <input /></span>
          </div>

          <table>
            <thead>
              <tr>
                <th>Visit</th>
                <th>Status</th>
                <th>Visit Date</th>
                <th>Users</th>
                <th>Files</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>VISIT - UNSCHEDULED VISIT</td>
                <td>✔ Completed offline</td>
                <td>25-JUL-2021</td>
                <td>Megan Richards</td>
                <td>1</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "logs" && <StudyLogs />}
      {activeTab === "ereg" && <ERegSection />}
      {activeTab === "progress" && <h3>Progress Notes Content</h3>}
      {activeTab === "profile" && <h3>Profile Changes Content</h3>}

    </div>
  );
}