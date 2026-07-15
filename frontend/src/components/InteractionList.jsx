import { useEffect, useState } from "react";
import api from "../services/api";

function InteractionList({ onEdit }) {
  const [interactions, setInteractions] = useState([]);

  useEffect(() => {
    fetchInteractions();
  }, []);

  const fetchInteractions = async () => {
    try {
      const response = await api.get("/interactions");
      setInteractions(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (item) => {
  console.log(JSON.stringify(item, null, 2));
  onEdit(item);
};
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this interaction?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/interactions/${id}`);

    alert("Interaction deleted successfully!");

    fetchInteractions();
  } catch (error) {
    console.error(error);
    alert("Failed to delete interaction.");
  }
};

  return (
    <div>
      {interactions.length === 0 ? (
        <p>No interactions found.</p>
      ) : (
        interactions.map((item) => (
          <div
            key={item.id}
            className="history-card"
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
              background: "#fff",
            }}
          >
            <h3>{item.hcp_name}</h3>

            <p>
              <b>Hospital:</b> {item.hospital}
            </p>

            <p>
              <b>Interaction Type:</b> {item.interaction_type}
            </p>

            <p>
              <b>Date:</b> {item.visit_date}
            </p>

            <p>
              <b>Notes:</b> {item.notes}
            </p>

            {item.summary && (
              <p>
                <b>AI Summary:</b> {item.summary}
              </p>
            )}

            {item.follow_up && (
              <p>
                <b>AI Follow-up:</b> {item.follow_up}
              </p>
            )}
        <div
  style={{
    marginTop: "10px",
    display: "flex",
    gap: "10px",
  }}
>
  <button
    onClick={() => handleEdit(item)}
    style={{
      padding: "8px 15px",
      cursor: "pointer",
    }}
  >
    ✏️ Edit
  </button>

  <button
    onClick={() => handleDelete(item.id)}
    style={{
      padding: "8px 15px",
      cursor: "pointer",
      background: "#dc3545",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
    }}
  >
    🗑 Delete
  </button>
</div>
            
          </div>
        ))
      )}
    </div>
  );
}

export default InteractionList;