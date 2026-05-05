import { useState } from "react";
import { useParams } from "react-router-dom";
import { useComments } from "./CommentsContext";
import CommentModal from "./CommentModal";
import "./VisitDetails.css";

export default function VisitDetails() {
  const { visitId } = useParams(); // comes from /visit/:visitId
  const { comments } = useComments();
  const [showModal, setShowModal] = useState(false);

  // Filter comments for this visit
  const visitComments = comments.filter(
    c => c.visitId === visitId
  );

  return (
    <div style={{ padding: "20px" }}>
      <h3>VISIT 1 : Screening</h3>

      {/* ================= PROCEDURE HEADER ================= */}
      <div className="procedure-bar">
        <span className="check-icon">✔</span>
        <span className="procedure-title">Full Physical Exam</span>

        <button
          className="procedure-plus"
          onClick={() => setShowModal(true)}
        >
          +
        </button>
      </div>

      {/* ================= INLINE COMMENTS ================= */}
      {visitComments.map(c => (
        <div key={c.id} className="comment-inline">
          <div className="avatar">
            {c.id}
            {c.resolved && <span className="blue-tick">✓</span>}
          </div>

          <div className="comment-body">
            <b>{c.author}</b>
            <div>{c.text}</div>
            <small>{c.date}</small>
          </div>
        </div>
      ))}

      {/* ================= COMMENT MODAL ================= */}
      {showModal && (
        <CommentModal
          visitId={visitId}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
