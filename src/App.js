import { Routes, Route, Navigate } from "react-router-dom";

import ProgressNotes from "./ProgressNotes";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import StudyDetails from "./StudyDetails";
import VisitDetails from "./VisitDetails";
import SubjectPage from "./SubjectPage"; // ✅ CHANGED
import Comments from "./Comments";
import FileDetails from "./FileDetails";
import StudyLogs from "./StudyLogs";

function App() {
  return (
    <Routes>
      {/* Default */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Main */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />

      {/* Study */}
      <Route path="/study/:code" element={<StudyDetails />} />

      {/* 🔥 SUBJECT FIX */}
      <Route path="/subject/:id" element={<SubjectPage />} />

      {/* Visit */}
      <Route path="/visit/:visitId" element={<VisitDetails />} />

      {/* Comments */}
      <Route path="/comments" element={<Comments />} />

      {/* Progress */}
      <Route path="/progress-notes" element={<ProgressNotes />} />

      {/* Files */}
      <Route path="/file-details" element={<FileDetails />} />

      {/* Fallback */
		
	  }
      <Route path="*" element={<Navigate to="/dashboard" />} />
	  
	  {/* StudyLogs */}
	  <Route path="/study-logs" element={<StudyLogs />} />
	  
    </Routes>
  );
}

export default App;