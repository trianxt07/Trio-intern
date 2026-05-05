import { useParams } from "react-router-dom";
import { useState } from "react";
import "./SubjectProfile.css";
import ProgressNotes from "./ProgressNotes";
import Files from "./Files";

export default function SubjectProfile() {
  const { id } = useParams();

  // 👇 DEFAULT = progress (so UI not blank)
  const [activeTab, setActiveTab] = useState("progress");

  return (
    <div className="subject-container">

      {/* HEADER */}
      <h2>Subject: {id}</h2>

      {/* TABS */}
      <div className="inner-tabs">

        <span
          className={activeTab === "visits" ? "active" : ""}
          onClick={() => setActiveTab("visits")}
        >
          Visits
        </span>

        <span
          className={activeTab === "progress" ? "active" : ""}
          onClick={() => setActiveTab("progress")}
        >
          Progress Notes
        </span>

        <span
          className={activeTab === "comments" ? "active" : ""}
          onClick={() => setActiveTab("comments")}
        >
          Comments
        </span>

        <span
          className={activeTab === "files" ? "active" : ""}
          onClick={() => setActiveTab("files")}
        >
          Files
        </span>

        <span>Logs</span>
        <span>eReg</span>
      </div>

      {/* CONTENT */}

      {activeTab === "visits" && (
        <p>Visit Schedule Content</p>
      )}

      {activeTab === "progress" && <ProgressNotes />}

      {activeTab === "files" && <Files />}

      {activeTab === "comments" && (
        <p>Comments Section</p>
      )}

    </div>
  );
}