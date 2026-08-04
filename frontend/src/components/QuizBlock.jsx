import { useState } from "react";
import tracker from "../utils/tracker";

function scoreBand(score, total) {
  if (total === 0) return "low";
  const pct = (score / total) * 100;
  if (pct < 40) return "low";
  if (pct < 60) return "medium";
  if (pct < 80) return "fair";
  return "high";
}

export default function QuizBlock({ module, courseId }) {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  function submit() {
    const correct = module.questions.filter((q) => answers[q.id] === q.answerIndex).length;
    setScore(correct);

    tracker.log("quiz_submit", {
      component: "quiz_module",
      eventContext: module.eventContext || module.title,
      description: `Scored ${correct}/${module.questions.length} on "${module.title}"`,
      courseId,
      courseModuleId: module.id,
    });
  }

  return (
    <div className="quiz-block">
      {module.questions.map((q) => (
        <div className="quiz-block__question" key={q.id}>
          <p className="quiz-block__prompt">{q.prompt}</p>
          <div className="quiz-block__options">
            {q.options.map((opt, i) => {
              let optionClass = "quiz-block__option";
              if (score !== null) {
                if (i === q.answerIndex) {
                  optionClass += " quiz-block__option--correct";
                } else if (answers[q.id] === i) {
                  optionClass += " quiz-block__option--incorrect";
                }
              }

              return (
                <label key={i} className={optionClass}>
                  <input
                    type="radio"
                    name={q.id}
                    checked={answers[q.id] === i}
                    onChange={() => setAnswers({ ...answers, [q.id]: i })}
                    disabled={score !== null}
                  />
                  {opt}
                </label>
              );
            })}
          </div>
        </div>
      ))}

      {score === null ? (
        <button className="btn btn--primary" onClick={submit}>
          Submit answers
        </button>
      ) : (
        <p className={`quiz-block__result quiz-block__result--${scoreBand(score, module.questions.length)}`}>
          You scored {score} / {module.questions.length}
        </p>
      )}
    </div>
  );
}