import React, { useState } from "react";
import "./CompletedVisit.css";

export default function CompletedVisit() {
  const [open, setOpen] = useState({
    procedure: false,
    question: false,
    progress: false
  });

  const toggle = (key) => {
    setOpen({ ...open, [key]: !open[key] });
  };

  return (
    <div className="visit-container">

      {/* PROCEDURE LEVEL */}
      <div className="card">
        <div className="procedure-header">
          <span>Demographics</span>
          <button className="plus-btn" onClick={() => toggle("procedure")}>+</button>
        </div>

        {open.procedure && (
          <div className="comment-box">
            <textarea placeholder="Procedure-level comment" />
            <button className="save-btn">Save</button>
          </div>
        )}

        {/* QUESTION LEVEL */}
        <div className="question-row">
          <div>
            <div className="question-title">Date of Birth</div>
            <div className="question-value">15-JUN-1983</div>
          </div>
          <button className="plus-btn" onClick={() => toggle("question")}>+</button>
        </div>

        {open.question && (
          <div className="comment-box">
            <textarea placeholder="Question-level comment" />
            <button className="save-btn">Save</button>
          </div>
        )}
      </div>

      {/* PROGRESS NOTES */}
      <div className="card">
        <div className="procedure-header">
          <span>Visit-Level Progress Notes</span>
        </div>

        <div className="progress-row">
          <div>
            <strong>PUBLISHED</strong><br />
            Saved on 24-Jan-2020 10:04 by Megan Richards
          </div>
          <button className="plus-btn" onClick={() => toggle("progress")}>+</button>
        </div>

        {open.progress && (
          <div className="comment-box">
            <textarea placeholder="Progress note comment" />
            <button className="save-btn">Save</button>
          </div>
        )}
      </div>

    </div>
  );
}
