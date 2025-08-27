import { useState, useEffect } from "react";
import { AxiosError } from "axios";
import { Link } from "react-router-dom";
import api from "../utils/api";

// Define types for Poll, Option, and User
interface Poll {
  id: number;
  question: string;
  options: string[];
}

interface User {
  id: number;
  username: string;
  role: "admin" | "user"; // Adjust based on your backend's role values
}

function PollList() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [selectedPoll, setSelectedPoll] = useState<Poll | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch current user details
    const fetchUser = async () => {
      try {
        const res = await api.get<User>("/api/auth/me", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setUser(res.data);
      } catch (error) {
        const err = error as AxiosError<{ error?: string }>;
        setError(err.response?.data?.error || "Failed to fetch user details");
      }
    };

    // Fetch polls
    const fetchPolls = async () => {
      try {
        const res = await api.get<Poll[]>("/api/polls", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setPolls(res.data);
      } catch (error) {
        const err = error as AxiosError<{ error?: string }>;
        setError(err.response?.data?.error || "Failed to fetch polls");
      }
    };

    fetchUser();
    fetchPolls();
  }, []);

  const handleVote = async (optionIndex: number) => {
    if (!selectedPoll) return;

    try {
      await api.post(
        "/api/votes",
        { pollId: selectedPoll.id, optionId: optionIndex + 1 },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      alert("Vote cast successfully");
      setSelectedPoll(null);
    } catch (error) {
      const err = error as AxiosError<{ error?: string }>;
      alert(err.response?.data?.error || "An error occurred");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Active Polls</h2>
      {error && <div className="text-red-500 mb-4">{error}</div>}
      {user?.role === "admin" && (
        <Link
          to="/polls/new"
          className="mb-4 inline-block bg-blue-500 text-white p-2 rounded"
        >
          Create New Poll
        </Link>
      )}
      {polls.map((poll) => (
        <div
          key={poll.id}
          className="bg-white p-4 rounded-lg shadow-md mb-4"
        >
          <h3 className="text-lg font-semibold">{poll.question}</h3>
          <button
            className="text-blue-500 mr-2"
            onClick={() => setSelectedPoll(poll)}
          >
            Vote
          </button>
          <Link to={`/polls/${poll.id}/results`} className="text-blue-500">
            View Results
          </Link>
          {selectedPoll?.id === poll.id && (
            <div className="mt-4">
              {poll.options.map((option, index) => (
                <button
                  key={index}
                  className="block w-full p-2 mb-2 bg-gray-200 rounded"
                  onClick={() => handleVote(index)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default PollList;