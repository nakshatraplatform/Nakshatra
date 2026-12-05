"use client";

import { useState } from "react";
import { Button, control } from "./ui";

// Fictional recording form. Production authority stays in the existing scoped RPC.
export function RecordResponse({ candidate, opposite, onRecord }) {
  const [response, setResponse] = useState("interested");
  const [attested, setAttested] = useState(false);
  return (
    <form className="space-y-4" onSubmit={(event) => {
      event.preventDefault();
      if (!attested) return;
      const data = new FormData(event.currentTarget);
      onRecord(response, {
        source: String(data.get("source")),
        channel: String(data.get("channel")),
        comment: String(data.get("comment") || "").trim(),
        recordedBy: "Maya · broker",
      });
    }}>
      <p className="rounded-xl bg-sage/25 p-4 leading-relaxed">
        Record {candidate.name.split(" ")[0]}’s decision from your conversation.
        They will not need to confirm it again in the app.
      </p>
      <label className="grid gap-2 font-medium">
        Decision
        <select className={control} value={response} onChange={(event) => {
          setResponse(event.target.value);
          setAttested(false);
        }}>
          <option value="interested">Interested</option>
          <option value="declined">Decline</option>
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 font-medium">
          Who gave this decision?
          <select className={control} name="source" required>
            <option value="">Choose a source</option>
            <option>The candidate</option>
            <option>A parent authorized by the candidate</option>
          </select>
        </label>
        <label className="grid gap-2 font-medium">
          How did they tell you?
          <select className={control} name="channel" required>
            <option value="">Choose a conversation</option>
            <option>WhatsApp</option><option>Phone call</option><option>In person</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 font-medium">
        Private broker note (optional)
        <textarea className={control} name="comment" maxLength={500} rows={3}
          placeholder="Keep the useful context from your conversation." />
      </label>
      <label className="flex items-start gap-3 rounded-xl border border-structure p-4">
        <input type="checkbox" className="mt-1 h-6 w-6 shrink-0 accent-navy" checked={attested}
          onChange={(event) => setAttested(event.target.checked)} required />
        <span className="leading-relaxed">
          {response === "interested"
            ? `I confirm this decision came from the candidate or a parent they authorized. They explicitly agreed that, if interest is mutual, their Full profile and contact details will be available for 30 days to ${opposite.name.split(" ")[0]} and their eligible family viewers (currently ${opposite.familyViewers.filter((viewer) => viewer.status === "active").length}, maximum 3). Eligible viewers are fixed when both choose Interested.`
            : "I confirm this is the candidate’s decision, received from them or a parent they authorized. I am recording a final Decline, not an informal family comment."}
        </span>
      </label>
      <p className="text-sm leading-relaxed text-muted">
        This decision cannot be edited. Use a family note for an uncertain or informal reply.
        A private note is visible only in your agency.
      </p>
      <Button type="submit" variant="primary" className="w-full" disabled={!attested}>
        Record {response === "interested" ? "Interested" : "Decline"}
      </Button>
    </form>
  );
}
