"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { agentProfileMarkdown } from "@/content/agent-profile";

export function CopyProfileButton() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const feedbackTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
  }, []);

  const copy = async () => {
    setFailed(false);
    try {
      await navigator.clipboard.writeText(agentProfileMarkdown);
      setCopied(true);
      if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
      feedbackTimer.current = window.setTimeout(() => {
        feedbackTimer.current = null;
        setCopied(false);
      }, 2400);
    } catch {
      setFailed(true);
    }
  };

  return <div className="copy-profile-wrap">
    <button type="button" className="copy-profile-button" onClick={copy}>
      {copied ? <Check size={15} /> : <Copy size={15} />}
      {copied ? "Copied for your agent" : "Copy profile as Markdown"}
    </button>
    <span className="sr-only" aria-live="polite">{failed ? "Could not copy. Please check clipboard permissions." : copied ? "Profile copied to clipboard." : ""}</span>
    {failed && <span className="copy-error" role="status">Clipboard access is unavailable.</span>}
  </div>;
}
