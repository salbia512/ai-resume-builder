import { useEffect, useState } from "react";
import API from "../api/api";

export default function Versions({ onRestored }) {
  const [versions, setVersions] = useState([]);

  const fetchVersions = async () => {
    try {
      const res = await API.get("/versions");
      setVersions(res.data);
    } catch (err) {
      console.error("Failed to fetch versions");
    }
  };

  const restoreVersion = async (id) => {
    try {
      await API.post(`/versions/restore/${id}`);
      alert("Version restored ✅");
      if (onRestored) onRestored(); // This refreshes the main dashboard
    } catch (err) {
      alert("Restore failed ❌");
    }
  };

  useEffect(() => {
    fetchVersions();
  }, []);

  return (
    <div className="mt-4">
      <h3>Version History</h3>
      
      {versions.length === 0 && <p className="text-muted">No versions yet</p>}

      <div className="list-group">
        {versions.map((v) => (
          /* REPLACE STARTS HERE */
          <div 
            key={v._id} 
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <strong style={{ textTransform: 'capitalize' }}>{v.tone || "Original"}</strong>
              <br />
              <small className="text-muted">
                {new Date(v.createdAt).toLocaleString()}
              </small>
            </div>

            <button 
              className="btn btn-sm btn-outline-primary"
              onClick={() => restoreVersion(v._id)}
            >
              Restore
            </button>
          </div>
          /* REPLACE ENDS HERE */
        ))}
      </div>
    </div>
  );
}