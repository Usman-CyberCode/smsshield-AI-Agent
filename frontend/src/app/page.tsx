
"use client";

import { useState } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  ScanSearch,
  MessageSquareText,
  Activity,
  Clock3,
  Trash2,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  LoaderCircle,
  Shield,
} from "lucide-react";

type ScanResult = {
  message: string;
  prediction: "SPAM" | "NORMAL";
  confidence: number;
  is_spam: boolean;
};

type HistoryItem = ScanResult & {
  id: number;
  time: string;
};

export default function Home() {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeMessage = async () => {
    if (!message.trim()) {
      setError("Please enter a message first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to analyze message. Please try again.");
      }

      const data: ScanResult = await response.json();

      setResult(data);

      const newHistory: HistoryItem = {
        ...data,
        id: Date.now(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setHistory((previous) => [newHistory, ...previous].slice(0, 5));
    } catch {
      setError(
        "Cannot connect to AI server. Make sure FastAPI is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setMessage("");
    setResult(null);
    setError("");
  };

  const spamCount = history.filter((item) => item.is_spam).length;
  const safeCount = history.filter((item) => !item.is_spam).length;

  return (
    <main className="dashboard">
      <nav className="navbar">
        <a href="#" className="brand">
          <div className="brand-icon">
            <ShieldCheck size={25} />
          </div>
          <span>
            SMS<span className="brand-highlight">SHIELD</span>
          </span>
        </a>

        <div className="nav-center">
          <span className="online-dot" />
          AI SYSTEM ONLINE
        </div>

        <div className="nav-right">
          <span className="version">VERSION 1.0</span>
          <div className="nav-avatar">S</div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-tag">
          <Sparkles size={14} />
          INTELLIGENT MESSAGE PROTECTION
        </div>

        <h1>
          Your Messages.
          <br />
          <span>Our Protection.</span>
        </h1>

        <p>
          Detect suspicious SMS messages with our Machine Learning
          powered spam detection system.
        </p>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Activity size={20} />
          </div>
          <div>
            <span className="stat-label">TOTAL SCANS</span>
            <h3>{history.length}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon red">
            <ShieldAlert size={20} />
          </div>
          <div>
            <span className="stat-label">SPAM DETECTED</span>
            <h3>{spamCount}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <ShieldCheck size={20} />
          </div>
          <div>
            <span className="stat-label">NORMAL MESSAGES</span>
            <h3>{safeCount}</h3>
          </div>
        </div>
      </section>

      <section className="main-grid">
        <div className="analyzer-card">
          <div className="card-heading">
            <div>
              <div className="heading-icon">
                <MessageSquareText size={20} />
              </div>
              <h2>Message Analyzer</h2>
              <p>Paste your SMS below to check its safety.</p>
            </div>

            <span className="secure-label">
              <Shield size={14} />
              SECURE SCAN
            </span>
          </div>

          <label htmlFor="sms-message" className="input-label">
            YOUR MESSAGE
          </label>

          <textarea
            id="sms-message"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setError("");
            }}
            maxLength={5000}
            placeholder="Paste your suspicious SMS message here..."
          />

          <div className="textarea-footer">
            <span>Enter or paste your SMS message</span>
            <span>{message.length}/5000</span>
          </div>

          {error && (
            <div className="error-message">
              <AlertTriangle size={16} />
              {error}
            </div>
          )}

          <div className="action-buttons">
            <button
              className="analyze-btn"
              onClick={analyzeMessage}
              disabled={loading || !message.trim()}
            >
              {loading ? (
                <>
                  <LoaderCircle className="spin" size={19} />
                  Analyzing...
                </>
              ) : (
                <>
                  <ScanSearch size={19} />
                  Analyze Message
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            <button className="clear-btn" onClick={clearAll}>
              <Trash2 size={17} />
              Clear
            </button>
          </div>

          <div className="result-area">
            {!result && !loading && (
              <div className="empty-result">
                <div className="empty-icon">
                  <ShieldCheck size={30} />
                </div>
                <h3>Ready to Protect</h3>
                <p>Your analysis result will appear here.</p>
              </div>
            )}

            {loading && (
              <div className="empty-result">
                <LoaderCircle className="spin" size={32} />
                <h3>Analyzing Message...</h3>
                <p>Our AI model is checking your SMS.</p>
              </div>
            )}

            {result && (
              <div
                className={`result-box ${
                  result.is_spam ? "spam-result" : "safe-result"
                }`}
              >
                <div className="result-top">
                  <div className="result-status-icon">
                    {result.is_spam ? (
                      <ShieldAlert size={27} />
                    ) : (
                      <ShieldCheck size={27} />
                    )}
                  </div>

                  <div>
                    <span className="result-small">
                      AI DETECTION RESULT
                    </span>
                    <h2>
                      {result.is_spam
                        ? "Spam Detected!"
                        : "Message Looks Normal"}
                    </h2>
                  </div>
                </div>

                <p className="result-description">
                  {result.is_spam
                    ? "Our model has classified this message as spam. Be careful before interacting with it."
                    : "Our model has classified this message as a normal SMS."}
                </p>

                <div className="confidence-heading">
                  <span>MODEL CONFIDENCE</span>
                  <strong>{result.confidence.toFixed(2)}%</strong>
                </div>

                <div className="confidence-track">
                  <div
                    className="confidence-fill"
                    style={{ width: `${result.confidence}%` }}
                  />
                </div>

                <div className="result-bottom">
                  <span>Classification</span>
                  <strong>
                    {result.prediction}
                  </strong>
                </div>

                <p className="disclaimer">
                  Prediction is an estimate, not a guarantee of message safety.
                </p>
              </div>
            )}
          </div>
        </div>

        <aside className="side-column">
          <div className="history-card">
            <div className="side-heading">
              <div>
                <Clock3 size={19} />
                <h3>Recent Scans</h3>
              </div>
              <span className="history-count">{history.length}</span>
            </div>

            {history.length === 0 ? (
              <div className="history-empty">
                <MessageSquareText size={26} />
                <p>No scans yet</p>
                <span>Your recent results will appear here.</span>
              </div>
            ) : (
              <div className="history-list">
                {history.map((item) => (
                  <div className="history-item" key={item.id}>
                    <div
                      className={`history-icon ${
                        item.is_spam ? "history-spam" : "history-safe"
                      }`}
                    >
                      {item.is_spam ? (
                        <ShieldAlert size={18} />
                      ) : (
                        <CheckCircle2 size={18} />
                      )}
                    </div>

                    <div className="history-content">
                      <strong>
                        {item.prediction === "SPAM" ? "Spam" : "Normal"}
                      </strong>
                      <span>{item.message.slice(0, 32)}...</span>
                    </div>

                    <span className="history-time">{item.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Sparkles size={21} />
            </div>
            <h3>Powered by Machine Learning</h3>
            <p>
              SMS Shield uses TF-IDF text processing and a trained
              Multinomial Naive Bayes classifier to identify spam messages.
            </p>
            <div className="tech-tags">
              <span>TF-IDF</span>
              <span>Naive Bayes</span>
              <span>Python</span>
            </div>
          </div>
        </aside>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <ShieldCheck size={17} />
          SMS SHIELD
        </div>
        <p>AI-powered message protection. Built with Machine Learning.</p>
        <span>© 2026 SMS SHIELD</span>
      </footer>
    </main>
  );
}
