import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AxiosError } from "axios";
import api from "../utils/api";

// Define the type for each poll result
interface PollResult {
  option_text: string;
  vote_count: number;
}

function PollResults() {
  const { id } = useParams<{ id: string }>();
  const [results, setResults] = useState<PollResult[]>([]);

  useEffect(() => {
    const fetchResults = async () => {
      if (!id) return;

      try {
        const res = await api.get<PollResult[]>(`/api/polls/${id}/results`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setResults(res.data);
      } catch (error) {
        const err = error as AxiosError<{ error?: string }>;
        alert(err.response?.data?.error || "An error occurred");
      }
    };

    fetchResults();
  }, [id]);

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Poll Results</h2>
      {results.map((result, index) => (
        <div key={index} className="mb-2">
          <p>
            {result.option_text}: {result.vote_count} votes
          </p>
        </div>
      ))}
    </div>
  );
}

export default PollResults;
