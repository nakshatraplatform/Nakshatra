"use client";

import { useState } from "react";
import { readFilters, filterDefinitions, filterError } from "../lib/broker-filters.mjs";
import { Button, control } from "./ui";

export function BrokerFilters({ params, locations, onApply }) {
  const [draft, setDraft] = useState(() => readFilters(params));
  const error = filterError(draft, locations);
  const select = (key, label, options) => (
    <label className="grid min-w-0 gap-2">
      <span className="font-medium">{label}</span>
      <select aria-label={label} name={key} className={`${control} w-full min-w-0`} value={draft[key]} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })}>
        <option value="">Any</option>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
    </label>
  );
  return (
    <form className="space-y-5" onSubmit={(event) => { event.preventDefault(); if (!error) onApply(draft); }}>
      <div className="grid gap-4 sm:grid-cols-2">
        {filterDefinitions(locations).map((definition) => definition.key === "height"
          ? <fieldset key="height" className="min-w-0 space-y-3 rounded-xl border border-structure p-3 sm:col-span-2">
              <legend className="px-1 font-medium">Height range</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {select("heightMin", "Minimum height", definition.options)}
                {select("heightMax", "Maximum height", definition.options)}
              </div>
            </fieldset>
          : <div key={definition.key} className="min-w-0">{select(definition.key, definition.label, definition.options)}</div>)}
      </div>
      <p className="text-sm leading-relaxed text-muted">These filters help you find profiles. They do not choose a partner or change anyone’s answers. Blank optional answers appear when that filter is set to Any.</p>
      {error && <p role="alert" className="text-sm font-medium">{error}</p>}
      <div className="flex flex-wrap justify-between gap-3">
        <Button onClick={() => setDraft(readFilters(new URLSearchParams()))}>Clear choices</Button>
        <Button type="submit" variant="primary" disabled={Boolean(error)}>Show profiles</Button>
      </div>
    </form>
  );
}
