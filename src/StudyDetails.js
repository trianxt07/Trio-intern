import { useNavigate } from "react-router-dom";

export default function StudyDetails() {
  const navigate = useNavigate();

  return (
    <table>
      <tbody>

        <tr
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/subject/B-B")}
        >
          <td>B-B</td>
          <td style={{ color: "red" }}>Screen Fail</td>
        </tr>

        <tr
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/subject/A-T")}
        >
          <td style={{ color: "#1a73e8", fontWeight: "bold" }}>
            A-T
          </td>
          <td style={{ color: "#1a73e8" }}>
            In Screening
          </td>
        </tr>

      </tbody>
    </table>
  );
}
