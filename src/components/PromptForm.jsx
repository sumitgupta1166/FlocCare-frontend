import { useState } from "react";
import Loader from "./Loader";

function PromptForm({ onGenerate, loading }) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim().length < 10) {
      alert("Please enter a longer prompt (at least 10 characters).");
      return;
    }
    onGenerate(prompt);
    setPrompt("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-2xl shadow-md flex flex-col gap-4"
    >
      <textarea
        className="border rounded-lg p-2 w-full h-28 resize-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Enter your blog topic..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        disabled={loading}
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? <Loader /> : "Generate Blog"}
      </button>
    </form>
  );
}

export default PromptForm;
