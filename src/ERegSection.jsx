import { useState } from "react";
import "./ERegSection.css";
import ERegDocuments from "./ERegDocuments";
import DocumentViewer from "./DocumentViewer";

export default function ERegSection() {
  const [activeSubTab, setActiveSubTab] = useState("overview");
  const [selectedDoc, setSelectedDoc] = useState(null);

  const tabs = ["overview", "delegates", "duties", "training", "documents", "comments"];

  return (
    <div className="ereg-container">

      {/* HEADER */}
      <div className="ereg-header">
        <div className="left">
          <h2>T-S 123-0001</h2>
          <p>Study Documents</p>
        </div>

        <div className="right">
          <p><b>Organization:</b> Training</p>
          <p>US/Eastern</p>
        </div>
      </div>

      {/* SUB TABS */}
      <div className="ereg-subtabs">
        {tabs.map((tab, index) => (
          <span key={tab}>
            <span
              className={activeSubTab === tab ? "active" : ""}
              onClick={() => {
                setActiveSubTab(tab);
                setSelectedDoc(null); // reset viewer
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </span>

            {index !== tabs.length - 1 && <span className="divider"> | </span>}
          </span>
        ))}
      </div>

      {/* TOP BAR */}
      <div className="ereg-topbar">
        <div className="comments">
          <span>Comments:</span>
          <button className="add-btn">+</button>
        </div>

        <div className="pi">
          <span>PI:</span>
          <div className="avatar"></div>
          <span>Maxine Lai</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="ereg-content">

        {/* OVERVIEW */}
        {activeSubTab === "overview" && (
          <div className="overview-section">

            <h3>Overview</h3>
            <p>Showing 1 to 1 of 1 entries</p>

            <div className="table-top">
              <span>Show 5 entries</span>

              <div className="actions">
                <button>Copy</button>
                <button>Excel</button>
                <button>CSV</button>
                <button>PDF</button>
              </div>

              <span>Search: <input /></span>
            </div>

            <table className="overview-table">
              <thead>
                <tr>
                  <th>Subject ID</th>
                  <th>Randomization ID</th>
                  <th>Sex</th>
                  <th>DOB</th>
                  <th>Screening Date</th>
                  <th>Status</th>
                  <th>Status Changed As Of</th>
                  <th>Reason</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>123-0001</td>
                  <td>-</td>
                  <td>Female</td>
                  <td>04-Mar-1958</td>
                  <td>28-FEB-2022</td>
                  <td>In Screening</td>
                  <td>26-OCT-2022</td>
                  <td>-</td>
                </tr>
              </tbody>
            </table>

          </div>
        )}

        {/* OTHER TABS */}
        {activeSubTab === "delegates" && <h3>No delegates available</h3>}
        {activeSubTab === "duties" && <h3>No duties available</h3>}
        {activeSubTab === "training" && <h3>No training data</h3>}
        {activeSubTab === "comments" && <h3>No comments available</h3>}

        {/* ✅ DOCUMENTS FLOW (FIXED) */}
        {activeSubTab === "documents" && (
          selectedDoc ? (
            <DocumentViewer setSelectedDoc={setSelectedDoc} />
          ) : (
            <ERegDocuments setSelectedDoc={setSelectedDoc} />
          )
        )}

      </div>

    </div>
  );
}