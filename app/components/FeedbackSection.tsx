"use client";

import { useState } from "react";
import { site } from "@/config/site";

export default function FeedbackSection() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    // Compose a mailto link so the feedback reaches the site owner.
    // NOTE: requires a full email address (with @domain) in config/site.ts
    // for the visitor's mail client to actually deliver it.
    const subject = encodeURIComponent(
      `Feedback for ${site.name} from ${name || "a visitor"}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name || "Anonymous"}`
    );
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="feedback-card fade-in" style={{ animationDelay: "0.3s" }}>
      <div className="feedback-heading">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"
          strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        Feedback
      </div>
      <div className="feedback-title">Drop Me A Note</div>
      <p className="feedback-subtitle">
        Thoughts, ideas, or just a Suggestion
         — I&apos;d love to hear from you.
      </p>

      {sent ? (
        <div className="feedback-success">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round"
            strokeLinejoin="round" style={{ margin: "0 auto" }}>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <p>Thank you! Your mail app is opening now.</p>
          <small>If nothing opened, email me directly at {site.contact.email}</small>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="feedback-field">
            <label htmlFor="fb-name">Your name</label>
            <input
              id="fb-name"
              className="feedback-input"
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="feedback-field">
            <label htmlFor="fb-msg">Message</label>
            <textarea
              id="fb-msg"
              className="feedback-textarea"
              placeholder="Write your feedback…"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="feedback-button">
            Send Feedback
          </button>
        </form>
      )}
    </div>
  );
}
