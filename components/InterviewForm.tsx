"use client";

import { useState, useRef } from "react";
import QuestionList from "./QuestionList";

export default function InterviewForm() {
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [skills, setSkills] = useState("");
  const [numQuestions, setNumQuestions] = useState(5);

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async () => {
    if (!role || !company || !skills) {
      alert("Please fill all the fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          role,
          company,
          skills,
          numQuestions,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        alert(error.error || "Request failed");
        setLoading(false);
        return;
      }

      const data = await response.json();
      setResult(data);

      setTimeout(() => {
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
        });
      }, 200);
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <div className="w-full max-w-3xl rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">

      <div className="space-y-6">

        <div>
          <label className="mb-2 block font-semibold text-gray-300">
            💼 Role
          </label>

          <input
            type="text"
            placeholder="Software Engineer Intern"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-xl border border-gray-700 bg-[#111827] p-4 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold text-gray-300">
            🏢 Company
          </label>

          <input
            type="text"
            placeholder="Amazon"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full rounded-xl border border-gray-700 bg-[#111827] p-4 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold text-gray-300">
            📚 Topics / Skills
          </label>

          <input
            type="text"
            placeholder="DSA, OOP, DBMS, OS"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="w-full rounded-xl border border-gray-700 bg-[#111827] p-4 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold text-gray-300">
            ❓ Number of Questions
          </label>

          <input
            type="number"
            min={1}
            max={20}
            value={numQuestions}
            onChange={(e) => setNumQuestions(Number(e.target.value))}
            className="w-full rounded-xl border border-gray-700 bg-[#111827] p-4 outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex gap-4">

          <button
            disabled={loading}
            onClick={handleSubmit}
            className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-4 text-lg font-semibold transition hover:scale-[1.02] disabled:opacity-60"
          >
            {loading ? "⏳ Generating..." : "✨ Generate Questions"}
          </button>

          <button
            onClick={() => {
              setRole("");
              setCompany("");
              setSkills("");
              setNumQuestions(5);
              setResult(null);
            }}
            className="rounded-xl border border-gray-600 px-6 hover:bg-white/10"
          >
            Clear
          </button>

        </div>

      </div>

      <div ref={resultRef}>
        {result && <QuestionList result={result.response} />}
      </div>

    </div>
  );
}