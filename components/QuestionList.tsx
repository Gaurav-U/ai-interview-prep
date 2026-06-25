interface QuestionListProps {
  result: string;
}

export default function QuestionList({ result }: QuestionListProps) {

  const questions = result
    .split(/\n\s*\n/)
    .filter((q) => q.trim());

  return (
    <div className="mt-12 w-full max-w-4xl">

      <h2 className="text-3xl font-bold mb-8">
        Technical Questions
      </h2>

      <div className="space-y-6">

        {questions.map((question, index) => (

          <div
            key={index}
            className="rounded-2xl border border-gray-700 bg-[#111827] p-6 transition hover:border-blue-500 hover:shadow-lg"
          >

            <div className="flex justify-between items-center">

              <h3 className="text-blue-400 font-semibold text-lg">
                Question {index + 1}
              </h3>

              <button
                onClick={() =>
                  navigator.clipboard.writeText(question)
                }
                className="text-sm text-gray-400 hover:text-white"
              >
                📋 Copy
              </button>

            </div>

            <p className="mt-4 leading-8 whitespace-pre-wrap">
              {question}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}