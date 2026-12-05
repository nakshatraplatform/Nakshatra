"use client";

import { useEffect, useEffectEvent, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { Link2, UserRound } from "lucide-react";
import { LoadingStatus } from "@/components/loading/LoadingStatus";
import { discoveryChoices, discoveryQuery, discoveryResult, type DiscoveryPage } from "@/features/broker-introductions/discovery.contract";
import styles from "./brokerdesk-customer-detail.module.css";

export function ProfileSuggestions({ workspaceRef, relationshipRef, initial, creating, revision, onCreate }: {
  workspaceRef: string;
  relationshipRef: string;
  initial: DiscoveryPage | null;
  creating: boolean;
  revision: number;
  onCreate: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const endpoint = `/api/v1/brokerdesk/workspaces/${workspaceRef}/customers/${relationshipRef}/profiles`;
  const [page, setPage] = useState(initial);
  const submittedFilters = useRef("");
  const requestSequence = useRef(0);
  const [pending, setPending] = useState(false);
  const [selected, setSelected] = useState("");
  const [error, setError] = useState("");
  const [brokenPhotos, setBrokenPhotos] = useState<string[]>([]);
  const lastRefresh = useRef(revision);
  const profiles = page?.available ? page.profiles : [];
  const available = page?.available ?? true;

  async function load(query: URLSearchParams) {
    if (!discoveryQuery.safeParse(Object.fromEntries(query)).success) {
      setError("Check the height range. For location, choose a state and enter a city.");
      return;
    }
    const requestId = ++requestSequence.current;
    const filters = new URLSearchParams(query);
    filters.delete("after");
    submittedFilters.current = filters.toString();
    setPending(true);
    setError("");
    setSelected("");
    setPage(null);
    try {
      const response = await fetch(`${endpoint}?${query}`, { cache: "no-store" });
      if (requestId !== requestSequence.current) return;
      if (response.status === 404) {
        setPage({ available: false });
        return;
      }
      if (!response.ok) throw new Error();
      const result = discoveryResult.parse(await response.json());
      if (requestId !== requestSequence.current) return;
      setPage(result);
      setBrokenPhotos([]);
    } catch {
      if (requestId === requestSequence.current) setError("We could not load profiles. Try again.");
    } finally {
      if (requestId === requestSequence.current) setPending(false);
    }
  }

  const refresh = useEffectEvent(() => { void load(new URLSearchParams(submittedFilters.current)); });
  useEffect(() => {
    if (lastRefresh.current === revision) return;
    lastRefresh.current = revision;
    refresh();
  }, [revision]);

  function filter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = new URLSearchParams();
    for (const [key, raw] of new FormData(event.currentTarget)) {
      if (typeof raw === "string" && raw.trim()) query.set(key, raw.trim());
    }
    void load(query);
  }

  const select = (name: string, label: string, choices: { value: string; label: string }[]) =>
    <label>{label}<select name={name} defaultValue=""><option value="">Any</option>
      {choices.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select></label>;

  return <>
    <form aria-label="Find profiles" className={styles.profileFilters} onSubmit={filter}
      onReset={() => { void load(new URLSearchParams()); }}>
      <fieldset disabled={pending || creating}>
        {select("gender", "Gender", discoveryChoices.gender)}
        <fieldset><legend>Height range</legend>
          {select("minInches", "Minimum height", discoveryChoices.height)}
          {select("maxInches", "Maximum height", discoveryChoices.height)}
        </fieldset>
        <fieldset><legend>Current location</legend>
          {select("regionCode", "State and country", discoveryChoices.regionCode)}
          <label>City<input name="city" maxLength={120} autoComplete="off" /></label>
        </fieldset>
        {select("qualification", "Highest qualification", discoveryChoices.qualification)}
        {select("rashi", "Rashi", discoveryChoices.rashi)}
        {select("nakshatra", "Nakshatra", discoveryChoices.nakshatra)}
        <div className={styles.filterActions}>
          <button type="submit">Show profiles</button>
          <button type="reset">Clear filters</button>
        </div>
      </fieldset>
    </form>
    {error && <p role="alert">{error}</p>}
    {!page && !error && !pending && <p className={styles.empty}>Choose Show profiles to load suggestions.</p>}
    {pending && <LoadingStatus compact title="Finding profiles" />}
    {page && !available && <p className={styles.empty}>These profiles are unavailable. Check your access and the customer’s permission to share.</p>}
    {page?.available && profiles.length === 0 && <p className={styles.empty}>No profiles found. Try clearing a filter.</p>}
    {profiles.length > 0 && <form onSubmit={onCreate} onReset={() => setSelected("")}>
      <fieldset className={styles.profileResults} disabled={creating || pending}>
        <legend>Suggested profiles</legend>
        <div className={styles.profileGrid}>{profiles.map(profile => <label className={styles.profileCard} key={profile.relationshipRef}>
          <span className={styles.profilePhoto}>
            {profile.hasPhoto && !brokenPhotos.includes(profile.relationshipRef) ?
              <Image src={`${endpoint}?photo=${profile.relationshipRef}`} alt="" fill unoptimized
                onError={() => setBrokenPhotos(current => [...current, profile.relationshipRef])} /> :
              <UserRound aria-hidden="true" />}
          </span>
          <span className={styles.profileSummary}>
            <strong>{profile.displayName}{profile.age ? ` · ${profile.age}` : ""}</strong>
            <span>{profile.profession || profile.qualification || "Ready to introduce"}</span>
            <span>{[profile.location, profile.heightInches && `${Math.floor(profile.heightInches / 12)}′${profile.heightInches % 12}″`].filter(Boolean).join(" · ")}</span>
            <span className={styles.profileSelect}>
              <input type="radio" name="recipientRelationshipRef" value={profile.relationshipRef}
                checked={selected === profile.relationshipRef} onChange={() => setSelected(profile.relationshipRef)} />
              Select {profile.displayName}
            </span>
          </span>
        </label>)}</div>
      </fieldset>
      <div className={styles.filterActions}>
        <button disabled={!selected || creating || pending} type="submit"><Link2 /> Create Introduction</button>
        {page?.available && page.hasMore && <button disabled={creating || pending} type="button" onClick={() => {
          const next = new URLSearchParams(submittedFilters.current);
          next.set("after", profiles[profiles.length - 1].relationshipRef);
          void load(next);
        }}>Next profiles</button>}
      </div>
    </form>}
  </>;
}
