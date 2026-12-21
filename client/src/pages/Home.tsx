import { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronLeft,
  CircleHelp,
  Clock3,
  Copy,
  Leaf,
  MapPin,
  Plus,
  Share2,
  Sparkles,
  Users,
  Utensils,
  Vote,
  WalletCards,
  X,
} from "lucide-react";
import { toast } from "sonner";

type Mode = "delivery" | "dineout";
type Step = "brief" | "compare" | "vote" | "locked";

const options = [
  {
    id: "bowl",
    mode: "delivery" as Mode,
    emoji: "🥗",
    name: "Green Bowl Co.",
    detail: "Bowls, wraps & sides",
    rating: "4.6",
    eta: "35–45 min",
    location: "0.8 km away",
    price: 168,
    total: 1008,
    fit: 96,
    accent: "mint",
    tags: ["Veg-friendly", "High protein"],
    note: "Best fit for your budget + dietary mix",
  },
  {
    id: "dosa",
    mode: "delivery" as Mode,
    emoji: "🥘",
    name: "South Street Kitchen",
    detail: "South Indian comfort food",
    rating: "4.4",
    eta: "30–40 min",
    location: "1.2 km away",
    price: 142,
    total: 852,
    fit: 89,
    accent: "gold",
    tags: ["Jain options", "Great value"],
    note: "Lowest per-person cost",
  },
  {
    id: "table",
    mode: "dineout" as Mode,
    emoji: "🍜",
    name: "The Courtyard Kitchen",
    detail: "Casual Asian · table for 6",
    rating: "4.7",
    eta: "7:30 PM available",
    location: "450 m away",
    price: 199,
    total: 1194,
    fit: 93,
    accent: "coral",
    tags: ["Walkable", "No waiting"],
    note: "Best group experience",
  },
  {
    id: "pizza",
    mode: "dineout" as Mode,
    emoji: "🍕",
    name: "Slice Society",
    detail: "Pizza & shared plates",
    rating: "4.5",
    eta: "7:45 PM available",
    location: "650 m away",
    price: 182,
    total: 1092,
    fit: 86,
    accent: "lavender",
    tags: ["Big portions", "Student deal"],
    note: "Most popular with crews",
  },
];

const crew = [
  { name: "Aarav", initials: "A", tone: "orange", vote: "bowl" },
  { name: "Meera", initials: "M", tone: "violet", vote: "table" },
  { name: "Kabir", initials: "K", tone: "blue", vote: "bowl" },
  { name: "You", initials: "Y", tone: "green", vote: "bowl" },
  { name: "Riya", initials: "R", tone: "pink", vote: null },
  { name: "Dev", initials: "D", tone: "slate", vote: null },
];

function money(value: number) {
  return `₹${value}`;
}

export default function Home() {
  const [step, setStep] = useState<Step>("brief");
  const [count, setCount] = useState(6);
  const [budget, setBudget] = useState(200);
  const [occasion, setOccasion] = useState("Friday dinner");
  const [diet, setDiet] = useState<string[]>(["Vegetarian-friendly"]);
  const [selected, setSelected] = useState("bowl");
  const [votes, setVotes] = useState<Record<string, number>>({ bowl: 3, table: 1, dosa: 0, pizza: 0 });

  const visibleOptions = useMemo(() => options.filter((option) => option.price <= budget + 20), [budget]);
  const chosen = options.find((option) => option.id === selected) ?? options[0];
  const totalVotes = Object.values(votes).reduce((sum, value) => sum + value, 0);
  const hasMajority = votes[selected] >= Math.ceil(count / 2);

  const toggleDiet = (item: string) => {
    setDiet((current) => current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]);
  };

  const next = () => {
    if (step === "brief") setStep("compare");
    else if (step === "compare") setStep("vote");
    else if (step === "vote") setStep("locked");
  };

  const copyInvite = () => {
    navigator.clipboard?.writeText("swiggy.in/campus-crew/FRIDAY6");
    toast.success("Crew link copied", { description: "Share it in your group chat to collect votes." });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">S</span><span>swiggy</span><span className="brand-divider">/</span><strong>Campus Crew</strong></div>
        <div className="topbar-right"><span className="campus-pill"><span className="status-dot" /> IIT Delhi campus</span><button className="icon-button" aria-label="Help"><CircleHelp size={19} /></button><div className="avatar avatar-orange">Y</div></div>
      </header>

      <main className="page-wrap">
        <section className="hero-row">
          <div>
            <p className="eyebrow"><Sparkles size={14} /> GROUP MEALS, WITHOUT THE GROUP CHAT CHAOS</p>
            <h1>Make the plan.<br /><em>Make it happen.</em></h1>
            <p className="hero-copy">One brief, two ways to eat, one decision everyone can get behind.</p>
          </div>
          <div className="occasion-card"><div className="occasion-icon"><Utensils size={20} /></div><div><span>Active occasion</span><strong>{occasion}</strong><small>{count} crew members · Friday, 7:30 PM</small></div><button className="round-ghost"><Plus size={16} /></button></div>
        </section>

        <div className="stepper">
          {([['brief', '01', 'Set the brief'], ['compare', '02', 'Compare options'], ['vote', '03', 'Crew vote'], ['locked', '04', 'Locked plan']] as const).map(([key, number, label], index) => (
            <div className={`step ${step === key ? "active" : ""} ${["compare", "vote", "locked"].indexOf(step) >= index ? "visited" : ""}`} key={key}>
              <span className="step-number">{key === "locked" && step === "locked" ? <Check size={14} /> : number}</span><span>{label}</span>{index < 3 && <span className="step-line" />}
            </div>
          ))}
        </div>

        {step === "brief" && <section className="content-grid">
          <div className="panel brief-panel"><div className="panel-head"><div><p className="section-kicker">START WITH THE GROUP</p><h2>What are we planning?</h2><p className="muted">Set the constraints. We’ll do the shortlisting.</p></div><span className="panel-index">1 / 4</span></div>
            <div className="form-block"><label>Occasion</label><div className="choice-row">{["Friday dinner", "Movie night", "Post-match", "Birthday"].map((item) => <button key={item} onClick={() => setOccasion(item)} className={`choice ${occasion === item ? "selected" : ""}`}>{item}</button>)}</div></div>
            <div className="form-two"><div className="form-block"><label><Users size={15} /> Crew size</label><div className="stepper-input"><button onClick={() => setCount(Math.max(2, count - 1))}>−</button><strong>{count} people</strong><button onClick={() => setCount(Math.min(12, count + 1))}>+</button></div></div><div className="form-block"><label><WalletCards size={15} /> Per-person ceiling</label><div className="budget-input"><span>₹</span><input value={budget} onChange={(event) => setBudget(Number(event.target.value) || 0)} type="number" /><small>/ person</small></div></div></div>
            <div className="form-block"><label>Dietary needs <span className="label-hint">Choose all that apply</span></label><div className="choice-row wrap">{["Vegetarian-friendly", "Jain options", "No peanuts", "High protein"].map((item) => <button key={item} onClick={() => toggleDiet(item)} className={`choice ${diet.includes(item) ? "selected" : ""}`}>{diet.includes(item) && <Check size={14} />}{item}</button>)}</div></div>
            <div className="info-callout"><Leaf size={18} /><div><strong>We’ll protect the floor, not just the average.</strong><p>Every recommendation must fit the ₹{budget} ceiling and your crew’s dietary mix before it reaches the vote.</p></div></div>
            <button className="primary-button full" onClick={next}>Show my crew’s options <ArrowRight size={17} /></button>
          </div>
          <aside className="insight-card"><div className="insight-top"><span className="sparkle-chip"><Sparkles size={13} /> WHY THIS MATTERS</span><span className="mini-source">Campus pulse · n=42</span></div><h3>“We spend longer deciding than eating.”</h3><p>68% of students we spoke to said a group meal falls apart when nobody wants to be the person who picks the place or collects money.</p><div className="quote-person"><div className="avatar avatar-violet">N</div><span><strong>Nisha, 2nd year</strong><small>Hostel 3 · campus interview</small></span></div><div className="insight-stat"><strong>+15%</strong><span>target lift in completed group occasions</span></div></aside>
        </section>}

        {step === "compare" && <section className="content-area"><div className="section-header"><div><p className="section-kicker">SHORTLISTED FOR YOUR CREW</p><h2>Two ways to make Friday work.</h2><p className="muted">All options fit the {money(budget)} per-person ceiling. Compare the trade-offs, then choose what to send to the crew.</p></div><div className="fit-legend"><span><i className="dot green" /> Best fit</span><span><i className="dot amber" /> Good fit</span></div></div><div className="option-tabs"><button className="tab active"><span>All options</span><b>{visibleOptions.length}</b></button><button className="tab"><MapPin size={15} /> Delivery</button><button className="tab"><Utensils size={15} /> Dine-out</button></div><div className="options-grid">{visibleOptions.map((option) => <button className={`option-card ${selected === option.id ? "chosen" : ""}`} key={option.id} onClick={() => setSelected(option.id)}><div className={`option-visual ${option.accent}`}><span className="food-emoji">{option.emoji}</span><span className="mode-tag">{option.mode === "delivery" ? <><MapPin size={11} /> DELIVERY</> : <><Utensils size={11} /> DINE-OUT</>}</span>{selected === option.id && <span className="selected-check"><Check size={14} /></span>}</div><div className="option-body"><div className="option-title"><div><h3>{option.name}</h3><p>{option.detail}</p></div><span className="rating">★ {option.rating}</span></div><div className="option-meta"><span><Clock3 size={14} /> {option.eta}</span><span><MapPin size={14} /> {option.location}</span></div><div className="tag-row">{option.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="option-bottom"><div><strong>{money(option.price)}</strong><small>/ person · {money(option.total)} total</small></div><div className="fit-score"><span>FIT</span><strong>{option.fit}%</strong></div></div><p className="option-note"><Sparkles size={13} /> {option.note}</p></div></button>)}</div><div className="sticky-cta"><div><span>Selected for voting</span><strong>{chosen.emoji} {chosen.name} <small>· {money(chosen.price)} / person</small></strong></div><button className="primary-button" onClick={next}>Share with crew <Share2 size={17} /></button></div></section>}

        {step === "vote" && <section className="content-area"><div className="section-header vote-header"><div><p className="section-kicker">THE DECISION IS SHARED</p><h2>Let the crew pick the plan.</h2><p className="muted">Everyone sees the same price, the same fit score, and the same next step.</p></div><button className="secondary-button" onClick={copyInvite}><Copy size={16} /> Copy invite link</button></div><div className="vote-layout"><div className="vote-card"><div className="vote-card-head"><div><span className="live-pill"><i /> LIVE VOTE</span><h3>Friday dinner · {count} people</h3></div><span className="vote-count">{totalVotes} of {count} voted</span></div><div className="progress-track"><span style={{ width: `${Math.min(100, (totalVotes / count) * 100)}%` }} /></div><div className="vote-options">{options.slice(0, 3).map((option) => <button key={option.id} className={`vote-option ${selected === option.id ? "voted" : ""}`} onClick={() => { setSelected(option.id); setVotes((current) => ({ ...current, [option.id]: (current[option.id] || 0) + 1 })); }}><span className="vote-icon">{option.emoji}</span><span className="vote-option-text"><strong>{option.name}</strong><small>{option.mode === "delivery" ? "Delivery" : "Dine-out"} · {money(option.price)} / person</small></span><span className="vote-bar"><i style={{ width: `${Math.max(8, (votes[option.id] / Math.max(1, totalVotes)) * 100)}%` }} /></span><b>{votes[option.id]}</b>{selected === option.id && <span className="your-vote">Your vote</span>}</button>)}</div><div className="threshold"><div className="threshold-icon"><Vote size={18} /></div><p><strong>Decision threshold: {Math.ceil(count / 2)} votes</strong><span>{hasMajority ? "Your crew has a clear leader. You can lock this plan now." : "The leading option needs a few more votes to lock."}</span></p></div><button className="primary-button full" onClick={next} disabled={!hasMajority}>Lock {chosen.name} as the plan <ArrowRight size={17} /></button></div><aside className="crew-card"><div className="crew-head"><div><p className="section-kicker">YOUR CREW</p><h3>Friday Foodies</h3></div><button className="round-ghost" onClick={copyInvite}><Plus size={16} /></button></div><div className="avatars">{crew.map((person) => <div className={`crew-person ${person.vote ? "has-voted" : ""}`} key={person.name}><div className={`avatar avatar-${person.tone}`}>{person.initials}{person.vote && <span className="tiny-check"><Check size={9} /></span>}</div><span>{person.name}</span><small>{person.vote ? "Voted" : "Waiting"}</small></div>)}</div><div className="crew-note"><Share2 size={16} /><span>Share the link once. Everyone votes from their own phone.</span></div></aside></div></section>}

        {step === "locked" && <section className="content-area locked-view"><div className="success-banner"><div className="success-mark"><Check size={26} /></div><div><p className="section-kicker">PLAN LOCKED</p><h2>{chosen.name} is happening.</h2><p>The crew has a shared answer. Now Swiggy can hand off to the right rail.</p></div><span className="confetti-dot one" /><span className="confetti-dot two" /><span className="confetti-dot three" /></div><div className="locked-grid"><div className="locked-plan"><div className={`option-visual ${chosen.accent}`}><span className="food-emoji">{chosen.emoji}</span><span className="mode-tag">{chosen.mode === "delivery" ? <><MapPin size={11} /> DELIVERY</> : <><Utensils size={11} /> DINE-OUT</>}</span></div><div className="locked-plan-body"><div className="locked-label"><span>YOUR LOCKED PLAN</span><span className="success-text"><Check size={14} /> Crew agreed</span></div><h3>{chosen.name}</h3><p>{chosen.detail} · {count} people · Friday, 7:30 PM</p><div className="locked-price"><strong>{money(chosen.total)}</strong><span>total · {money(chosen.price)} each</span></div><div className="handoff"><div className="handoff-icon">{chosen.mode === "delivery" ? <MapPin size={17} /> : <Utensils size={17} />}</div><div><strong>{chosen.mode === "delivery" ? "Order together on Swiggy" : "Reserve your table on Swiggy"}</strong><span>{chosen.mode === "delivery" ? "One shared cart. One checkout. Zero chasing." : "Table held for 15 min · show your Campus Crew code."}</span></div><ArrowRight size={18} /></div><button className="primary-button full" onClick={() => toast.success("Handoff ready", { description: "This demo would now open the Swiggy order or reservation flow." })}>{chosen.mode === "delivery" ? "Open shared cart" : "Reserve table"} <ArrowRight size={17} /></button></div></div><aside className="impact-card"><div className="impact-head"><div><p className="section-kicker">PILOT IMPACT VIEW</p><h3>Why this matters to Swiggy</h3></div><BarChart3 size={20} /></div><div className="impact-metrics"><div><strong>+15%</strong><span>group occasions target</span></div><div><strong>60%</strong><span>plan completion bar</span></div><div><strong>₹0+</strong><span>contribution guardrail</span></div><div><strong>30%</strong><span>crew repeat in 30 days</span></div></div><div className="pilot-strip"><div className="pilot-icon"><Clock3 size={17} /></div><p><strong>3-week campus pilot</strong><span>200 crews · 3 hostels · 8 restaurants</span></p><ChevronLeft size={16} className="rotate-180" /></div><button className="text-button" onClick={() => setStep("brief")}>Start another crew plan <ArrowRight size={15} /></button></aside></div></section>}

        <footer className="footer"><span><span className="footer-mark">S</span> Campus Crew prototype</span><span>Designed for the Swiggy campus innovation challenge · <button onClick={() => toast("Prototype note", { description: "Simulated data for concept demonstration. No real orders are placed." })}>About this demo</button></span></footer>
      </main>
    </div>
  );
}
