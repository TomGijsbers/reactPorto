import React, { useContext, useState } from "react";
import { ThemeContext } from "../App";
import { portfolioQuotes } from "../data/portfolioData";
import "./css/Game.css";

const FALLBACK_QUOTES = [
  {
    person: "Socrates",
    sentence: "The only true wisdom is in knowing you know ______.",
    options: ["Nothing", "Everything", "Enough"],
    correct: "Nothing",
  },
];

const OPTION_KEYS = ["A", "B", "C", "D"];

const Game = () => {
  const { darkMode } = useContext(ThemeContext);
  const [quotesList] = useState(() =>
    Array.isArray(portfolioQuotes) && portfolioQuotes.length > 0
      ? portfolioQuotes
      : FALLBACK_QUOTES
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [answeredCorrectlyOnFirstTry, setAnsweredCorrectlyOnFirstTry] =
    useState(false);
  const [hasAttemptedCurrent, setHasAttemptedCurrent] = useState(false);

  const currentQuote = quotesList[currentIndex] || FALLBACK_QUOTES[0];
  const isCorrect =
    selectedAnswer !== null && selectedAnswer === currentQuote.correct;

  const handleAnswerSelect = (option) => {
    setSelectedAnswer(option);
    const correctNow = option === currentQuote.correct;

    if (!hasAttemptedCurrent) {
      setHasAttemptedCurrent(true);
      if (correctNow) {
        setScore((prev) => prev + 1);
        setAnsweredCorrectlyOnFirstTry(true);
      }
    }
  };

  const nextQuote = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % quotesList.length);
    setSelectedAnswer(null);
    setHasAttemptedCurrent(false);
    setAnsweredCorrectlyOnFirstTry(false);
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setHasAttemptedCurrent(false);
    setAnsweredCorrectlyOnFirstTry(false);
  };

  const renderQuoteSentence = (sentence) => {
    if (!sentence) return null;
    const parts = sentence.split(/_{2,}/);
    if (parts.length < 2) return sentence;

    return (
      <>
        {parts[0]}
        <span
          className={`quote-blank ${
            selectedAnswer
              ? isCorrect
                ? "filled-correct"
                : "filled-incorrect"
              : ""
          }`}
        >
          {selectedAnswer || "______"}
        </span>
        {parts.slice(1).join("______")}
      </>
    );
  };

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <main className="game-page-container">
        <section className="game-card" aria-labelledby="game-heading">
          {/* Top Metadata Bar */}
          <div className="game-card-header">
            <span className="bento-section-label">
              01 // FILOSOFIE &amp; LOGICA QUIZ
            </span>
            <div className="game-stats-group" aria-label="Spelvoortgang en score">
              <span className="game-stat-pill">
                Vraag {currentIndex + 1} / {quotesList.length}
              </span>
              <span className="game-stat-pill accent">
                Score: {score}
              </span>
            </div>
          </div>

          <header className="game-intro">
            <h1 id="game-heading" className="game-title">
              Quote Challenge
            </h1>
            <p className="game-subtitle">
              Kies het ontbrekende begrip dat het citaat van de filosoof of
              denker compleet maakt.
            </p>
          </header>

          {quotesList.length > 0 ? (
            <div className="game-body">
              {/* Quote Display Block */}
              <blockquote className="quote-box">
                <svg
                  className="quote-watermark"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="game-question">
                  &ldquo;{renderQuoteSentence(currentQuote.sentence)}&rdquo;
                </p>
                <footer className="game-author">
                  <span className="author-dash" aria-hidden="true">
                    &mdash;
                  </span>{" "}
                  <cite>{currentQuote.person}</cite>
                </footer>
              </blockquote>

              {/* Interactive Options */}
              <div
                className="options-container"
                role="radiogroup"
                aria-label="Antwoordopties"
              >
                {currentQuote.options.map((option, index) => {
                  const isSelected = selectedAnswer === option;
                  const isOptionCorrect = option === currentQuote.correct;
                  let stateClass = "";
                  if (isSelected) {
                    stateClass = isOptionCorrect
                      ? "is-selected is-correct"
                      : "is-selected is-incorrect";
                  }

                  return (
                    <button
                      key={`${currentIndex}-${option}`}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={`option-btn ${stateClass}`}
                      onClick={() => handleAnswerSelect(option)}
                    >
                      <span className="option-key" aria-hidden="true">
                        {OPTION_KEYS[index] || index + 1}
                      </span>
                      <span className="option-text">{option}</span>
                      <span className="option-status-icon" aria-hidden="true">
                        {isSelected && isOptionCorrect && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                        {isSelected && !isOptionCorrect && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Accessible Feedback Banner */}
              {selectedAnswer && (
                <div
                  className={`feedback-banner ${
                    isCorrect ? "correct" : "incorrect"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <span className="feedback-icon" aria-hidden="true">
                    {isCorrect ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                    )}
                  </span>
                  <span className="feedback-text">
                    {isCorrect
                      ? answeredCorrectlyOnFirstTry
                        ? "Correct! Dat is het juiste woord."
                        : "Correct gevonden! Ga door naar het volgende citaat."
                      : "Niet helemaal juist. Probeer een andere optie of ga verder."}
                  </span>
                </div>
              )}

              {/* Footer Controls */}
              <div className="game-actions">
                <button
                  type="button"
                  className="game-reset-btn"
                  onClick={resetGame}
                >
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="1 4 1 10 7 10" />
                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                  </svg>
                  <span>Opnieuw starten</span>
                </button>

                <button
                  type="button"
                  className="next-button"
                  onClick={nextQuote}
                  disabled={!selectedAnswer}
                >
                  <span>Volgende vraag</span>
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            <p className="game-empty">Geen vragen beschikbaar.</p>
          )}
        </section>
      </main>
    </div>
  );
};

export default Game;
