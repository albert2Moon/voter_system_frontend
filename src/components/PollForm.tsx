import { useState } from "react";
import type {ChangeEvent, FormEvent} from "react";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

interface PollFormData {
  question: string;
  options: string[];
}

function PollForm() {
  const [formData, setFormData] = useState<PollFormData>({
    question: "",
    options: ["", ""],
  });
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await api.post("/api/polls", formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      navigate("/polls");
    } catch (error) {
      const err = error as AxiosError<{ error?: string }>;
      alert(err.response?.data?.error || "An error occurred");
    }
  };

  const addOption = () => {
    setFormData({ ...formData, options: [...formData.options, ""] });
  };

  const handleQuestionChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, question: e.target.value });
  };

  const handleOptionChange = (
    e: ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const newOptions = [...formData.options];
    newOptions[index] = e.target.value;
    setFormData({ ...formData, options: newOptions });
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Create Poll</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium">Question</label>
          <input
            type="text"
            className="w-full p-2 border rounded"
            value={formData.question}
            onChange={handleQuestionChange}
          />
        </div>
        {formData.options.map((option, index) => (
          <div key={index} className="mb-4">
            <label className="block text-sm font-medium">
              Option {index + 1}
            </label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              value={option}
              onChange={(e) => handleOptionChange(e, index)}
            />
          </div>
        ))}
        <button
          type="button"
          className="mb-4 bg-gray-200 p-2 rounded"
          onClick={addOption}
        >
          Add Option
        </button>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Create Poll
        </button>
      </form>
    </div>
  );
}

export default PollForm;
