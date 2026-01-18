import { useEffect, useState } from "react";
import API from "../api/api";
import ResumeUpload from "../components/ResumeUpload";
import Versions from "./Versions";
import jsPDF from "jspdf";



export default function Dashboard() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchResume = async () => {
    try {
      const res = await API.get("/resume/me");
      setResume(res.data);
    } catch (err) {
      setResume(null);
    }
  };

  useEffect(() => {
    fetchResume();
  }, []);

  const improveResume = async (tone) => {
    setLoading(true);
    await API.post("/ai/improve", { tone });
    await fetchResume();
    setLoading(false);
  };
  const exportPDF = () => {
  const doc = new jsPDF();

  const text = resume.originalText || "";
  const lines = doc.splitTextToSize(text, 180);

  doc.text(lines, 10, 10);
  doc.save("resume.pdf");
};


  return (
    <div className="container mt-4">

      <h2>Dashboard</h2>

      {/* SECTION 1 — UPLOAD */}
      {!resume && (
        <div style={box}>
          <h3>Upload Your Resume</h3>
          <ResumeUpload onUploaded={fetchResume} />
        </div>
      )}
<button className="btn btn-info"
  style={{ marginBottom: "10px" }}
  onClick={() => setResume(null)}
>
  Change Resume
</button>

      {/* SECTION 2 — RESUME VIEW */}
      {resume && (
        <>
          <div className="card mb-4">
  <div className="card-body">
    <h5 className="card-title">Your Resume</h5>

    <textarea
      className="form-control"
      rows="12"
      readOnly
      value={resume.originalText}
    />
  </div>
</div>


          {/* SECTION 3 — AI CONTROLS */}
         <div className="card mb-4">
  <div className="card-body">
    <h5 className="card-title">Improve with AI</h5>

    <div className="btn-group">
      <button
        className="btn btn-secondary"
        disabled={loading}
        onClick={() => improveResume("formal")}
      >
        Formal
      </button>

      <button
        className="btn btn-secondary"
        disabled={loading}
        onClick={() => improveResume("modern")}
      >
        Modern
      </button>

      <button
        className="btn btn-secondary"
        disabled={loading}
        onClick={() => improveResume("concise")}
      >
        Concise
      </button>
    </div>

    {loading && (
      <p className="mt-2 text-muted">Improving…</p>
    )}
  </div>
</div>

<button className="btn btn-info" onClick={exportPDF}>
  Download as PDF
</button>

          {/* SECTION 4 — VERSION HISTORY */}
          <div style={box}>
            <Versions onRestored={fetchResume} />
          </div>
        </>
      )}
    </div>
  );
}

const box = {
  padding: "20px",
  marginBottom: "20px",
  border: "1px solid #ddd",
  borderRadius: "5px",
  background: "#fafafa"
};
