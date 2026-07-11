"use client";

import { useState } from "react";
import api from "@/services/api";
import { Interaction } from "@/types/interaction";
import toast from "react-hot-toast";

const initialForm: Interaction = {
  hcp_name: "",
  interaction_type: "Meeting",
  date: "",
  time: "",
  attendees: "",
  topics_discussed: "",
  materials_shared: "",
  samples_distributed: "",
  sentiment: "Positive",
  outcomes: "",
  follow_up_actions: "",
};

export default function InteractionForm() {
  const [formData, setFormData] = useState<Interaction>(initialForm);

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const response = await api.post("/interactions", formData);

      toast.error("Something went wrong");

      setFormData(initialForm);
    } catch (error) {
      console.error(error);
      toast.error("Failed to save interaction.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">
        Log HCP Interaction
      </h2>

      <div className="space-y-5">

        <input
          name="hcp_name"
          value={formData.hcp_name}
          onChange={handleChange}
          placeholder="HCP Name"
          className="w-full border rounded-xl p-3"
        />

        <select
          name="interaction_type"
          value={formData.interaction_type}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
        >
          <option>Meeting</option>
          <option>Phone Call</option>
          <option>Video Call</option>
          <option>Email</option>
          <option>Conference</option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
        />

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
        />

        <input
          name="attendees"
          value={formData.attendees}
          onChange={handleChange}
          placeholder="Attendees"
          className="w-full border rounded-xl p-3"
        />

        <textarea
          name="topics_discussed"
          value={formData.topics_discussed}
          onChange={handleChange}
          placeholder="Topics Discussed"
          className="w-full border rounded-xl p-3 h-28 resize-none"
        />

        <input
          name="materials_shared"
          value={formData.materials_shared}
          onChange={handleChange}
          placeholder="Materials Shared"
          className="w-full border rounded-xl p-3"
        />

        <input
          name="samples_distributed"
          value={formData.samples_distributed}
          onChange={handleChange}
          placeholder="Samples Distributed"
          className="w-full border rounded-xl p-3"
        />

        <select
          name="sentiment"
          value={formData.sentiment}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
        >
          <option>Positive</option>
          <option>Neutral</option>
          <option>Negative</option>
        </select>

        <textarea
          name="outcomes"
          value={formData.outcomes}
          onChange={handleChange}
          placeholder="Outcome"
          className="w-full border rounded-xl p-3 h-24 resize-none"
        />

        <textarea
          name="follow_up_actions"
          value={formData.follow_up_actions}
          onChange={handleChange}
          placeholder="Follow-up Actions"
          className="w-full border rounded-xl p-3 h-24 resize-none"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold disabled:bg-gray-400"
        >
          {loading ? "Saving..." : "💾 Save Interaction"}
        </button>

      </div>
    </div>
  );
}