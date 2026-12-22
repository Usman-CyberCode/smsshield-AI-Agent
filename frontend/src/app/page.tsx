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
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  LoaderCircle,
  Shield,
  LockKeyhole,
  ScanLine,
  Cpu,
  Fingerprint,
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
      const response = await fetch("https://smsshield-ai-agent.vercel.app/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: message.trim() }),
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
        "Cannot connect to the detection server. Make sure FastAPI is running on port 8000."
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
    <main className="app-shell">
      <aside className="rail">
        <a className="rail-brand" href="#" aria-label="SMS Shield home">
          <span className="brand-mark"><ShieldCheck size={22} strokeWidth={2.2} /></span>
        </a>
        <div className="rail-divider" />
        <a className="rail-link active" href="#overview" aria-label="Overview" title="Overview">
          <Activity size={19} />
        </a>
        <a className="rail-link" href="#scanner" aria-label="Message scanner" title="Message scanner">
          <ScanLine size={19} />
        </a>
        <a className="rail-link" href="#history" aria-label="Scan history" title="Scan history">
          <Clock3 size={19} />
        </a>
        <div className="rail-spacer" />
        <div className="rail-security" title="Protected workspace"><LockKeyhole size={17} /></div>
      </aside>

      <div className="workspace" id="overview">
        <header className="topbar">
          <div className="topbar-brand">
            <span className="wordmark">SMS<span>SHIELD</span></span>
            <span className="topbar-divider" />
            <span className="workspace-label">SECURITY WORKSPACE</span>
          </div>
          <div className="topbar-right">
            <div className="system-status"><span className="status-pulse" /> DETECTION ENGINE READY</div>
            <div className="version-tag">BUILD 01.0</div>
          </div>
        </header>

        <section className="intro">
          <div className="intro-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> MESSAGE THREAT INTELLIGENCE</div>
            <h1>Stay one step<br /><em>ahead of the threat.</em></h1>
            <p>Inspect suspicious messages before they put your privacy, money, or data at risk.</p>
          </div>
          <div className="intro-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit-core"><ShieldCheck size={43} strokeWidth={1.25} /></div>
            <span className="orbit-label orbit-label-top">SMS / 01</span>
            <span className="orbit-label orbit-label-bottom">THREAT MONITOR</span>
            <span className="orbit-node node-one" />
            <span className="orbit-node node-two" />
          </div>
        </section>

        <section className="metrics" aria-label="Session statistics">
          <div className="metric-card metric-primary">
            <div className="metric-top"><span>SESSION ACTIVITY</span><Activity size={16} /></div>
            <div className="metric-value">{history.length.toString().padStart(2, "0")}<small> scans</small></div>
            <div className="metric-foot"><span className="metric-bar"><i style={{ width: `${Math.min(history.length * 20, 100)}%` }} /></span><span>THIS SESSION</span></div>
          </div>
          <div className="metric-card">
            <div className="metric-top"><span>THREATS FLAGGED</span><ShieldAlert size={16} /></div>
            <div className="metric-value">{spamCount.toString().padStart(2, "0")}</div>
            <div className="metric-foot"><span className="metric-dot danger-dot" /> SPAM CLASSIFIED</div>
          </div>
          <div className="metric-card">
            <div className="metric-top"><span>MESSAGES CLEARED</span><ShieldCheck size={16} /></div>
            <div className="metric-value">{safeCount.toString().padStart(2, "0")}</div>
            <div className="metric-foot"><span className="metric-dot safe-dot" /> NORMAL CLASSIFIED</div>
          </div>
          <div className="metric-card metric-engine">
            <div className="metric-top"><span>MODEL STATUS</span><Cpu size={16} /></div>
            <div className="engine-state"><span className="status-pulse" /> OPERATIONAL</div>
            <div className="metric-foot">TF-IDF · NAIVE BAYES</div>
          </div>
        </section>

        <section className="content-grid">
          <div className="scanner-panel panel" id="scanner">
            <div className="panel-header">
              <div className="panel-title-wrap">
                <div className="section-index">01 / ANALYSIS</div>
                <h2>Message inspection</h2>
                <p>Submit an SMS to evaluate its threat classification.</p>
              </div>
              <div className="secure-chip"><LockKeyhole size={13} /> PRIVATE SCAN</div>
            </div>

            <label htmlFor="sms-message" className="field-label">MESSAGE CONTENT <span>REQUIRED</span></label>
            <div className="textarea-wrap">
              <div className="textarea-gutter"><MessageSquareText size={17} /><span>SMS</span></div>
              <textarea
                id="sms-message"
                value={message}
                onChange={(e) => { setMessage(e.target.value); setError(""); }}
                maxLength={5000}
                placeholder={"Paste the message you want to inspect...\n\nExample: You have won a prize! Click this link to claim now."}
              />
              <div className="textarea-meta"><span>TEXT INPUT / UTF-8</span><span>{message.length} <b>/ 5000</b></span></div>
            </div>

            {error && <div className="error-message"><AlertTriangle size={16} />{error}</div>}

            <div className="scanner-actions">
              <button className="analyze-btn" onClick={analyzeMessage} disabled={loading || !message.trim()}>
                {loading ? <><LoaderCircle className="spin" size={18} /> ANALYZING MESSAGE</> : <><ScanSearch size={18} /> RUN SECURITY SCAN <ArrowUpRight size={17} /></>}
              </button>
              <button className="clear-btn" onClick={clearAll}><Trash2 size={16} /> CLEAR</button>
            </div>

            <div className="result-section">
              <div className="result-section-heading"><span>ANALYSIS OUTPUT</span><span className="output-line" /></div>
              {!result && !loading && (
                <div className="empty-result">
                  <div className="empty-symbol"><Fingerprint size={26} /></div>
                  <div><h3>Awaiting message input</h3><p>Your classification and confidence score will appear here after scanning.</p></div>
                  <span className="empty-code">NO DATA</span>
                </div>
              )}
              {loading && (
                <div className="empty-result loading-result">
                  <LoaderCircle className="spin" size={27} />
                  <div><h3>Inspecting message</h3><p>The detection model is processing the submitted text.</p></div>
                  <span className="empty-code">RUNNING</span>
                </div>
              )}
              {result && (
                <div className={`result-box ${result.is_spam ? "spam-result" : "safe-result"}`}>
                  <div className="result-top">
                    <div className="result-status-icon">{result.is_spam ? <ShieldAlert size={25} /> : <ShieldCheck size={25} />}</div>
                    <div className="result-copy">
                      <span className="result-small">CLASSIFICATION COMPLETE</span>
                      <h3>{result.is_spam ? "Potential spam detected" : "Message classified as normal"}</h3>
                    </div>
                    <span className={`result-pill ${result.is_spam ? "danger-pill" : "safe-pill"}`}>{result.prediction}</span>
                  </div>
                  <p className="result-description">{result.is_spam
                    ? "The model has identified patterns associated with spam. Avoid opening links or sharing personal information unless you can verify the sender."
                    : "The model classified this message as normal. This is an automated estimate, so continue to verify unexpected requests."}</p>
                  <div className="confidence-heading"><span>MODEL CONFIDENCE</span><strong>{result.confidence.toFixed(2)}%</strong></div>
                  <div className="confidence-track"><div className="confidence-fill" style={{ width: `${Math.max(0, Math.min(100, result.confidence))}%` }} /></div>
                  <div className="result-bottom"><span>MODEL OUTPUT</span><strong>{result.prediction}</strong></div>
                  <p className="disclaimer">Confidence is a model estimate, not a guarantee that a message is safe or malicious.</p>
                </div>
              )}
            </div>
          </div>

          <aside className="side-stack">
            <div className="history-panel panel" id="history">
              <div className="side-panel-heading">
                <div><span className="section-index">02 / ACTIVITY</span><h2>Recent inspections</h2></div>
                <span className="count-badge">{history.length.toString().padStart(2, "0")}</span>
              </div>
              {history.length === 0 ? (
                <div className="history-empty"><Clock3 size={23} /><p>No inspection activity</p><span>Completed scans will be listed here.</span></div>
              ) : (
                <div className="history-list">
                  {history.map((item) => (
                    <div className="history-item" key={item.id}>
                      <div className={`history-icon ${item.is_spam ? "history-spam" : "history-safe"}`}>{item.is_spam ? <ShieldAlert size={17} /> : <CheckCircle2 size={17} />}</div>
                      <div className="history-content"><strong>{item.prediction === "SPAM" ? "Spam detected" : "Normal message"}</strong><span>{item.message.slice(0, 42)}{item.message.length > 42 ? "..." : ""}</span></div>
                      <span className="history-time">{item.time}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="history-foot"><span>LOCAL SESSION LOG</span><span>LAST 05</span></div>
            </div>

            <div className="model-panel panel">
              <div className="model-panel-top"><div className="model-icon"><Sparkles size={19} /></div><span>DETECTION ARCHITECTURE</span></div>
              <h3>Machine learning<br />at the message layer.</h3>
              <p>Text is transformed into numerical features and classified by a trained model to identify likely spam patterns.</p>
              <div className="tech-stack"><span>TF–IDF</span><span>NAIVE BAYES</span><span>PYTHON</span></div>
              <div className="model-foot"><span>MODEL PIPELINE</span><ArrowUpRight size={15} /></div>
            </div>

            <div className="privacy-note"><Shield size={16} /><p><strong>Scan responsibly.</strong> Never share passwords, verification codes, or sensitive personal details in a message.</p></div>
          </aside>
        </section>

        <footer className="footer">
          <div className="footer-brand"><span className="footer-mark"><ShieldCheck size={15} /></span> SMS SHIELD <span className="footer-separator">/</span> MESSAGE DEFENSE</div>
          <span>BUILT FOR A SAFER INBOX · 2026</span>
        </footer>
      </div>
    </main>
  );
}
