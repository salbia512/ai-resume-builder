import { useState } from "react";
import API from "../api/api";

export default function ResumeUpload({ onUploaded }) {
  const [status, setStatus] = useState("");

const handleUpload = async (e) => {
  try {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("resume", file);

    const res = await API.post("/resume/upload", formData);
    
    // Check if the response actually succeeded
    if (res.status === 201 || res.status === 200) {
      setStatus("Upload successful ✅");
      if (onUploaded) {
        // Add a tiny delay to give the database a breath
        setTimeout(() => onUploaded(), 500);
      }
    }
  }  catch (err) {
  console.log("--- UPLOAD ERROR DEBUG ---");
  console.log("Status:", err.response?.status);
  console.log("Data:", err.response?.data);
  console.log("Message:", err.message);
  setStatus("Upload failed: Check Console");
}
};

 return (
  <div>
    <label style={{ display: "block", marginBottom: "10px" }}>
      Select resume file:
    </label>

    <input type="file" accept=".pdf,.docx" onChange={handleUpload} />

    {status && <p>{status}</p>}
  </div>
);

}
