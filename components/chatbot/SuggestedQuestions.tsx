"use client";

interface SuggestedQuestionsProps {
  onSelect: (q: string) => void;
}

const questions = [
  "What are your strongest skills?",
  "Are you open to work?",
  "Tell me about your best project",
  "How can I contact you?",
];

export default function SuggestedQuestions({ onSelect }: SuggestedQuestionsProps) {
  return (
    <div className="grid grid-cols-2 gap-2 mt-2">
      {questions.map((q) => (
        <button
          key={q}
          onClick={() => onSelect(q)}
          className="text-left p-2.5 rounded-xl text-xs leading-tight transition-all hover:scale-[1.02]"
          style={{
            background: "rgba(83,58,253,0.08)",
            color: "#533afd",
            border: "1px solid rgba(83,58,253,0.15)",
          }}
        >
          {q}
        </button>
      ))}
    </div>
  );
}
