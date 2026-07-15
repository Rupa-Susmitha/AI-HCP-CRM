import { useState } from "react";
import Navbar from "../components/Navbar";
import InteractionForm from "../components/InteractionForm";
import InteractionList from "../components/InteractionList";
import ChatBox from "../components/ChatBox";

function Home() {
  const [selectedInteraction, setSelectedInteraction] = useState(null);

  return (
    <>
      <Navbar />

      <div
        style={{
          display: "flex",
          gap: "25px",
          padding: "30px",
          alignItems: "flex-start",
        }}
      >
        {/* Left Section */}
        <div style={{ flex: 2 }}>
          <h2>Log Interaction</h2>

          <InteractionForm
            selectedInteraction={selectedInteraction}
            clearSelection={() => setSelectedInteraction(null)}
          />

          <hr />

          <h2>Interaction History</h2>

          <InteractionList
            onEdit={setSelectedInteraction}
          />
        </div>

        {/* Right Section */}
        <div
          style={{
            flex: 1,
            position: "sticky",
            top: "20px",
          }}
        >
          <ChatBox />
        </div>
      </div>
    </>
  );
}

export default Home;