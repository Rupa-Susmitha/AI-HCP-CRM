import { useState, useEffect } from "react";
import api from "../services/api";

function InteractionForm({
  selectedInteraction,
  clearSelection,
}) {

  const emptyForm = {
    hcp_name: "",
    hospital: "",
    interaction_type: "",
    visit_date: "",
    notes: "",
    time: "",
    attendees: "",
    materials: "",
    samples: "",
    sentiment: "Neutral",
    outcomes: "",
    followup: "",
  };

  const [form, setForm] = useState(emptyForm);

  const [aiSummary, setAiSummary] = useState("");
  const [aiFollowup, setAiFollowup] = useState("");

  const [isListening, setIsListening] = useState(false);

  useEffect(() => {

    if (selectedInteraction) {

      setForm({
        hcp_name: selectedInteraction.hcp_name || "",
        hospital: selectedInteraction.hospital || "",
        interaction_type: selectedInteraction.interaction_type || "",
        visit_date: selectedInteraction.visit_date || "",
        notes: selectedInteraction.notes || "",
        time: selectedInteraction.time || "",
        attendees: selectedInteraction.attendees || "",
        materials: selectedInteraction.materials || "",
        samples: selectedInteraction.samples || "",
        sentiment: selectedInteraction.sentiment || "Neutral",
        outcomes: selectedInteraction.outcomes || "",
        followup: selectedInteraction.followup || "",
      });

      setAiSummary(selectedInteraction.summary || "");
      setAiFollowup(selectedInteraction.follow_up || "");

    } else {

      setForm(emptyForm);
      setAiSummary("");
      setAiFollowup("");

    }

  }, [selectedInteraction]);



  const handleChange = (e) => {

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  };



  const startVoiceRecognition = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      alert("Speech Recognition is not supported in this browser.");

      return;

    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onstart = () => {

      setIsListening(true);

    };

    recognition.onresult = (event) => {

      let transcript = "";

      for (let i = 0; i < event.results.length; i++) {

        transcript +=
          event.results[i][0].transcript + " ";

      }

      setForm((prev) => ({
        ...prev,
        notes: transcript.trim(),
      }));

    };

    recognition.onerror = (event) => {

      console.error(event.error);

      setIsListening(false);

    };

    recognition.onend = () => {

      setIsListening(false);

    };

  };



  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (selectedInteraction) {

        await api.put(
          `/interactions/${selectedInteraction.id}`,
          {
            ...form,
          }
        );

        alert("Interaction Updated Successfully!");

        clearSelection();

      } else {

        await api.post(
          "/interactions",
          {
            ...form,
          }
        );

        alert("Interaction Saved Successfully!");

      }

      const summary = await api.post("/chat", {
        message: `summary ${form.notes}`,
      });

      setAiSummary(summary.data.response);

      const follow = await api.post("/chat", {
        message: `follow up ${form.notes}`,
      });

      setAiFollowup(follow.data.response);
      await api.put(
  `/interactions/${
    selectedInteraction
      ? selectedInteraction.id
      : saved.data.id
  }/ai`,
  {
    summary: summary.data.response,
    follow_up: follow.data.response,
  }
);

      if (!selectedInteraction) {

        setForm(emptyForm);

      }

    } catch (err) {

      console.error(err);

      alert("Something went wrong.");

    }

  };



  return (

    <form onSubmit={handleSubmit}>

      <div className="interaction-form">

        <div>

          <label>HCP Name</label>

          <input
            type="text"
            name="hcp_name"
            value={form.hcp_name}
            onChange={handleChange}
          />

        </div>

        <div>

          <label>Interaction Type</label>

          <select
            name="interaction_type"
            value={form.interaction_type}
            onChange={handleChange}
          >

            <option value="">Select</option>
            <option>Visit</option>
            <option>Meeting</option>
            <option>Call</option>
            <option>Follow-up Visit</option>

          </select>

        </div>

        <div>

          <label>Date</label>

          <input
            type="date"
            name="visit_date"
            value={form.visit_date}
            onChange={handleChange}
          />

        </div>

        <div>

          <label>Time</label>

          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
          />

        </div>
                <div className="full-width">
          <label>Hospital</label>

          <input
            type="text"
            name="hospital"
            value={form.hospital}
            onChange={handleChange}
          />
        </div>

        <div className="full-width">
          <label>Attendees</label>

          <input
            type="text"
            name="attendees"
            value={form.attendees}
            onChange={handleChange}
          />
        </div>

        <div className="full-width">
          <label>Topics Discussed</label>

          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={5}
          />
        </div>

        <div className="full-width">

          <button
            type="button"
            className="secondary-btn"
            onClick={startVoiceRecognition}
          >
            {isListening
              ? "🎤 Listening..."
              : "🎤 Summarize from Voice Note"}
          </button>

        </div>

        <div className="full-width">

          <label>Materials Shared</label>

          <select
            name="materials"
            value={form.materials}
            onChange={handleChange}
          >

            <option value="">Select</option>
            <option value="Brochure">Brochure</option>
            <option value="Presentation">Presentation</option>
            <option value="Clinical Study">Clinical Study</option>
            <option value="Leaflet">Leaflet</option>
            <option value="None">None</option>

          </select>

        </div>

        <div className="full-width">

          <label>Samples Distributed</label>

          <select
            name="samples"
            value={form.samples}
            onChange={handleChange}
          >

            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>

          </select>

        </div>

        <div className="full-width">

          <label>Observed / Inferred HCP Sentiment</label>

          <div className="radio-group">

            <label>

              <input
                type="radio"
                name="sentiment"
                value="Positive"
                checked={form.sentiment === "Positive"}
                onChange={handleChange}
              />

              Positive

            </label>

            <label>

              <input
                type="radio"
                name="sentiment"
                value="Neutral"
                checked={form.sentiment === "Neutral"}
                onChange={handleChange}
              />

              Neutral

            </label>

            <label>

              <input
                type="radio"
                name="sentiment"
                value="Negative"
                checked={form.sentiment === "Negative"}
                onChange={handleChange}
              />

              Negative

            </label>

          </div>

        </div>

        <div className="full-width">

          <label>Outcomes</label>

          <textarea
            name="outcomes"
            value={form.outcomes}
            onChange={handleChange}
            rows={4}
          />

        </div>

        <div className="full-width">

          <label>Follow-up Actions</label>

          <textarea
            name="followup"
            value={form.followup}
            onChange={handleChange}
            rows={4}
          />

        </div>
                <div className="full-width">

          <label>AI Summary</label>

          <div
            style={{
              background: "#eef5ff",
              padding: "12px",
              borderRadius: "6px",
              minHeight: "120px",
              whiteSpace: "pre-wrap",
            }}
          >
            {aiSummary ||
              "AI summary will appear here after saving the interaction."}
          </div>

        </div>

        <div className="full-width">

          <label>AI Suggested Follow-ups</label>

          <div
            style={{
              background: "#eef5ff",
              padding: "12px",
              borderRadius: "6px",
              minHeight: "120px",
              whiteSpace: "pre-wrap",
            }}
          >
            {aiFollowup ||
              "AI recommendations will appear here after saving the interaction."}
          </div>

        </div>

        <div className="full-width">

          <button type="submit">

            {selectedInteraction
              ? "Update Interaction"
              : "Save Interaction"}

          </button>

          {selectedInteraction && (

            <button
              type="button"
              style={{ marginLeft: "10px" }}
              onClick={() => {

                setForm(emptyForm);
                clearSelection();

                setAiSummary("");
                setAiFollowup("");

              }}
            >
              Cancel
            </button>

          )}

        </div>

      </div>

    </form>

  );

}

export default InteractionForm;