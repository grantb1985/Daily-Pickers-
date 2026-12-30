import { useEffect, useMemo, useState } from "react";
import {
  COMING_SOON,
  DAYS,
  closenessLabel,
  money,
  priceEmoji,
  priceRank,
  scorePriceGuess,
  sleeperRank,
} from "./data.js";
import {
  applyStreak,
  dateForOffset,
  formatDayLabel,
  formatLongDate,
  loadState,
  saveState,
  shelfHas,
  toShelfItem,
} from "./storage.js";

function arrangedShelfItems(shelf) {
  const items = [...shelf.items];
  const shift = shelf.id.length % items.length;
  return items.slice(shift).concat(items.slice(0, shift));
}

function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#1E4A38" />
      <g fill="#F3C14A">
        <circle cx="32" cy="32" r="23" />
      </g>
      <circle cx="32" cy="32" r="17.5" fill="#FFF6E4" />
      <path d="M21 18.5h15.5L46 28v17.5H21z" fill="#C4513A" />
      <circle cx="36.5" cy="25.5" r="2.3" fill="#FFF6E4" />
      <path d="M25 33h12M25 38h8" stroke="#FFF6E4" strokeWidth="2" strokeLinecap="round" />
      <circle cx="41" cy="41" r="7.2" fill="none" stroke="#1E4A38" strokeWidth="3" />
      <path d="M46.2 46.2 53 53" stroke="#1E4A38" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

function GameArt({ kind }) {
  if (kind === "price") {
    return (
      <svg className="game-art" viewBox="0 0 88 88" aria-hidden="true">
        <circle cx="44" cy="44" r="40" fill="#F6D2C4" />
        <path d="M24 22h28l14 14v32H24z" fill="#FFF6E4" />
        <circle cx="52" cy="32" r="3.4" fill="#C4513A" />
        <path d="M32 48h24M32 56h16" stroke="#C4513A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="58" cy="60" r="12" fill="none" stroke="#1E4A38" strokeWidth="4" />
        <path d="M67 69l9 9" stroke="#1E4A38" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "sleeper") {
    return (
      <svg className="game-art" viewBox="0 0 88 88" aria-hidden="true">
        <circle cx="44" cy="44" r="40" fill="#F8E7B0" />
        <rect x="16" y="52" width="56" height="10" rx="2" fill="#8A5A32" />
        <rect x="20" y="30" width="16" height="22" rx="3" fill="#FFF6E4" />
        <rect x="40" y="26" width="14" height="26" rx="3" fill="#C4513A" />
        <rect x="58" y="34" width="12" height="18" rx="3" fill="#1E4A38" />
        <path d="M42 22h10l3 4v4H39v-4z" fill="#F3C14A" />
      </svg>
    );
  }
  if (kind === "era") {
    return (
      <svg className="game-art" viewBox="0 0 88 88" aria-hidden="true">
        <circle cx="44" cy="44" r="40" fill="#D5EBE3" />
        <rect x="22" y="24" width="44" height="40" rx="6" fill="#FFF6E4" />
        <path d="M22 36h44" stroke="#2F6F62" strokeWidth="3" />
        <circle cx="32" cy="30" r="2" fill="#2F6F62" />
        <circle cx="56" cy="30" r="2" fill="#2F6F62" />
        <text x="44" y="56" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2F6F62">
          70s
        </text>
      </svg>
    );
  }
  return (
    <svg className="game-art" viewBox="0 0 88 88" aria-hidden="true">
      <circle cx="44" cy="44" r="40" fill="#E4D7F0" />
      <rect x="20" y="28" width="22" height="30" rx="4" fill="#FFF6E4" />
      <rect x="46" y="28" width="22" height="30" rx="4" fill="#5C4A86" />
      <path d="M26 40h10M26 46h8" stroke="#5C4A86" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M52 40h10M52 46h8" stroke="#F6F0E4" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  }
}

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [tab, setTab] = useState("play");
  const [screen, setScreen] = useState("hub");
  const [dayOffset, setDayOffset] = useState(0);
  const [toast, setToast] = useState("");
  const [shelfFilter, setShelfFilter] = useState("all");

  const playDate = dateForOffset(dayOffset);
  const day = DAYS[dayOffset];
  const dayResult = state.results[playDate] || {};

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(""), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  function update(next) {
    setState(next);
  }

  function recordResult(game, payload) {
    setState((prev) => {
      const results = {
        ...prev.results,
        [playDate]: {
          ...(prev.results[playDate] || {}),
          [game]: payload,
        },
      };
      return applyStreak({ ...prev, results }, dateForOffset(0));
    });
  }

  function toggleShelf(item, source) {
    setState((prev) => {
      const exists = shelfHas(prev.shelf, item);
      const shelf = exists
        ? prev.shelf.filter((entry) => entry.id !== item.id && entry.image !== item.image)
        : [toShelfItem(item, source), ...prev.shelf];
      return { ...prev, shelf };
    });
    setToast(shelfHas(state.shelf, item) ? "Removed from Hunt Shelf" : "Saved to Hunt Shelf");
  }

  function markFound(id) {
    setState((prev) => ({
      ...prev,
      shelf: prev.shelf.map((item) =>
        item.id === id
          ? {
              ...item,
              found: !item.found,
              foundDate: !item.found ? dateForOffset(0) : null,
            }
          : item
      ),
    }));
  }

  function removeShelf(id) {
    setState((prev) => ({
      ...prev,
      shelf: prev.shelf.filter((item) => item.id !== id),
    }));
    setToast("Removed from Hunt Shelf");
  }

  const filteredShelf = useMemo(() => {
    if (shelfFilter === "hunting") return state.shelf.filter((item) => !item.found);
    if (shelfFilter === "found") return state.shelf.filter((item) => item.found);
    return state.shelf;
  }, [state.shelf, shelfFilter]);

  return (
    <div className={`app-shell ${screen === "price" || screen === "sleeper" ? "playing" : ""}`}>
      <header className="topbar">
        <div className="brand">
          <LogoMark />
          <div>
            <p className="brand-kicker">Daily games for pickers</p>
            <h1>Daily Picker</h1>
          </div>
        </div>
        <div className="streak-badge" aria-label={`Daily streak ${state.streak}`}>
          <span className="streak-flame">🔥</span>
          <strong>{state.streak}</strong>
          <small>day streak</small>
        </div>
      </header>

      <nav className="tabs" aria-label="Main">
        <button className={tab === "play" ? "active" : ""} onClick={() => { setTab("play"); setScreen("hub"); }}>
          Play
        </button>
        <button className={tab === "shelf" ? "active" : ""} onClick={() => { setTab("shelf"); setScreen("hub"); }}>
          My Hunt Shelf
          <em>{state.shelf.length}</em>
        </button>
        <button className={tab === "pro" ? "active" : ""} onClick={() => { setTab("pro"); setScreen("hub"); }}>
          Pro
        </button>
      </nav>

      <main className="main">
        {tab === "play" && screen === "hub" && (
          <Hub
            dayOffset={dayOffset}
            setDayOffset={setDayOffset}
            playDate={playDate}
            day={day}
            dayResult={dayResult}
            onPrice={() => setScreen("price")}
            onSleeper={() => setScreen("sleeper")}
          />
        )}
        {tab === "play" && screen === "price" && (
          <PriceGuess
            day={day}
            playDate={playDate}
            savedIds={state.shelf.flatMap((item) => [item.id, item.image])}
            existing={dayResult.price}
            onExit={() => setScreen("hub")}
            onToggleShelf={(item) => toggleShelf(item, `Price Guess · ${formatLongDate(playDate)}`)}
            onComplete={(payload) => recordResult("price", payload)}
            onShare={async (text) => {
              const ok = await copyText(text);
              setToast(ok ? "Copied!" : "Could not copy");
            }}
          />
        )}
        {tab === "play" && screen === "sleeper" && (
          <SleeperGame
            day={day}
            playDate={playDate}
            savedIds={state.shelf.flatMap((item) => [item.id, item.image])}
            existing={dayResult.sleeper}
            onExit={() => setScreen("hub")}
            onToggleShelf={(item) => toggleShelf(item, `Pick the Sleeper · ${formatLongDate(playDate)}`)}
            onComplete={(payload) => recordResult("sleeper", payload)}
            onShare={async (text) => {
              const ok = await copyText(text);
              setToast(ok ? "Copied!" : "Could not copy");
            }}
          />
        )}
        {tab === "shelf" && (
          <HuntShelf
            items={filteredShelf}
            total={state.shelf.length}
            filter={shelfFilter}
            setFilter={setShelfFilter}
            onFound={markFound}
            onRemove={removeShelf}
          />
        )}
        {tab === "pro" && (
          <ProPreview
            waitlist={state.waitlist}
            onWaitlist={() => {
              update({ ...state, waitlist: true });
              setToast("You’re on the waitlist");
            }}
          />
        )}
      </main>
      <Toast message={toast} />
    </div>
  );
}

function Hub({ dayOffset, setDayOffset, playDate, day, dayResult, onPrice, onSleeper }) {
  return (
    <section className="hub">
      <div className="day-switch" role="tablist" aria-label="Daily sets">
        {[0, 1, 2].map((offset) => {
          const iso = dateForOffset(offset);
          return (
            <button
              key={offset}
              className={dayOffset === offset ? "active" : ""}
              onClick={() => setDayOffset(offset)}
            >
              <strong>{formatDayLabel(iso, offset)}</strong>
              <span>{iso.slice(5).replace("-", "/")}</span>
            </button>
          );
        })}
      </div>

      <div className="hub-intro">
        <p className="eyebrow">{formatLongDate(playDate)}</p>
        <h2>{day.theme}</h2>
        <p>Two short rounds. Guess the sold price, then spot the sleeper on the shelf.</p>
      </div>

      <div className="game-grid">
        <article className="game-card tone-terra">
          <div className="stamp">Flagship</div>
          <GameArt kind="price" />
          <p className="game-kicker">Game 1 · 5 items</p>
          <h3>Price Guess</h3>
          <p>Study the photo and clues, lock in a sold-price guess, then learn the tell.</p>
          {dayResult.price?.completed ? (
            <p className="score-line">
              Done · {dayResult.price.score} / 500 · {priceRank(dayResult.price.score)}
            </p>
          ) : (
            <p className="score-line muted">Not played yet</p>
          )}
          <button className="primary" onClick={onPrice}>
            {dayResult.price?.completed ? "Review round" : "Play Price Guess"}
          </button>
        </article>

        <article className="game-card tone-gold">
          <div className="stamp gold">Daily shelf</div>
          <GameArt kind="sleeper" />
          <p className="game-kicker">Game 2 · 3 shelves</p>
          <h3>Pick the Sleeper</h3>
          <p>Four finds on a shelf. Three are everyday. One is the $100+ hidden sleeper.</p>
          {dayResult.sleeper?.completed ? (
            <p className="score-line">
              Done · {dayResult.sleeper.score} / 300 · {sleeperRank(dayResult.sleeper.score)}
            </p>
          ) : (
            <p className="score-line muted">Not played yet</p>
          )}
          <button className="primary" onClick={onSleeper}>
            {dayResult.sleeper?.completed ? "Review round" : "Play Pick the Sleeper"}
          </button>
        </article>

        {COMING_SOON.map((game) => (
          <article key={game.id} className={`game-card soon ${game.id === "era-match" ? "tone-sage" : "tone-plum"}`}>
            <div className="stamp muted-stamp">Coming soon</div>
            <GameArt kind={game.id === "era-match" ? "era" : "repro"} />
            <p className="game-kicker">Next up</p>
            <h3>{game.title}</h3>
            <p>{game.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function PriceGuess({ day, playDate, savedIds, existing, onExit, onToggleShelf, onComplete, onShare }) {
  const items = day.price;
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState("40");
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState(existing?.results || []);
  const [done, setDone] = useState(Boolean(existing?.completed));
  const item = items[index];
  const points = revealed ? scorePriceGuess(Number(guess), item.sold) : 0;
  const total = results.reduce((sum, row) => sum + row.points, 0);
  const gauge = revealed ? Math.max(8, points) : 0;

  function press(key) {
    if (revealed) return;
    if (key === "⌫") {
      setGuess((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
      return;
    }
    setGuess((prev) => {
      const next = prev === "0" ? key : `${prev}${key}`;
      return next.slice(0, 5);
    });
  }

  function lockIn() {
    const value = Math.max(0, Number(guess) || 0);
    const pts = scorePriceGuess(value, item.sold);
    const row = { id: item.id, guess: value, points: pts, sold: item.sold };
    setGuess(String(value));
    setResults((prev) => [...prev.filter((entry) => entry.id !== item.id), row]);
    setRevealed(true);
  }

  function next() {
    if (index === items.length - 1) {
      const finalRows = [...results];
      const score = finalRows.reduce((sum, row) => sum + row.points, 0);
      onComplete({ completed: true, score, results: finalRows });
      setDone(true);
      return;
    }
    setIndex((prev) => prev + 1);
    setGuess("40");
    setRevealed(false);
  }

  function replay() {
    setIndex(0);
    setGuess("40");
    setRevealed(false);
    setResults([]);
    setDone(false);
  }

  if (done) {
    const score = existing?.completed && results.length === 0 ? existing.score : total;
    const rows = results.length ? results : existing?.results || [];
    const share = [
      "Daily Picker",
      `Price Guess · ${formatLongDate(playDate)}`,
      rows.map((row) => priceEmoji(row.points)).join(""),
      `${score} / 500`,
    ].join("\n");
    return (
      <section className="summary-card tone-terra">
        <p className="eyebrow">Price Guess complete</p>
        <h2>{score} / 500</h2>
        <div className="rank-badge">{priceRank(score)}</div>
        <p className="emoji-row">{rows.map((row) => priceEmoji(row.points)).join(" ")}</p>
        <p>Streak updates when you finish a game on a calendar day.</p>
        <div className="summary-actions">
          <button className="primary" onClick={() => onShare(share)}>
            Share Score
          </button>
          <button className="ghost" onClick={replay}>
            Play again
          </button>
          <button className="ghost" onClick={onExit}>
            Back to hub
          </button>
        </div>
      </section>
    );
  }

  const saved = savedIds.includes(item.id) || savedIds.includes(item.image);

  return (
    <section className="play-screen">
      <div className="play-top">
        <button className="text-btn" onClick={onExit}>
          ← Hub
        </button>
        <p>
          Item {index + 1} / {items.length}
        </p>
      </div>

      <div className={`polaroid ${revealed ? "flipped" : ""}`}>
        <div className="photo-wrap">
          <img src={item.image} alt={item.name} />
          <span className="era-sticker">{item.sticker}</span>
          {revealed && <div className="sold-stamp">SOLD!</div>}
        </div>
        <h2>{item.name}</h2>
        <ul className="clues">
          {item.clues.map((clue) => (
            <li key={clue}>{clue}</li>
          ))}
        </ul>
      </div>

      {!revealed ? (
        <div className="register">
          <label htmlFor="guess-input">Your sold-price guess</label>
          <div className="guess-readout">
            <span>$</span>
            <input
              id="guess-input"
              inputMode="numeric"
              value={guess}
              onChange={(event) => setGuess(event.target.value.replace(/[^\d]/g, "").slice(0, 5) || "0")}
            />
          </div>
          <input
            className="slider"
            type="range"
            min="1"
            max="400"
            value={Math.min(400, Math.max(1, Number(guess) || 1))}
            onChange={(event) => setGuess(event.target.value)}
          />
          <div className="quick-adjust">
            {[-10, -5, 5, 10].map((delta) => (
              <button
                key={delta}
                onClick={() => setGuess(String(Math.max(0, (Number(guess) || 0) + delta)))}
              >
                {delta > 0 ? `+${delta}` : delta}
              </button>
            ))}
          </div>
          <div className="keypad">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "⌫"].map((key) => (
              <button key={key} onClick={() => press(key)}>
                {key}
              </button>
            ))}
          </div>
          <button className="primary lock" onClick={lockIn}>
            Lock In Guess
          </button>
        </div>
      ) : (
        <div className="reveal-panel">
          <p className="eyebrow">Actual sold price</p>
          <p className="sold-price">{money(item.sold)}</p>
          <div className="gauge" aria-label={`Closeness ${points} points`}>
            <span style={{ width: `${gauge}%` }} />
          </div>
          <p className="close-line">
            You guessed {money(Number(guess))} · {closenessLabel(Number(guess), item.sold)} · {points} pts
          </p>
          <blockquote>
            <strong>Picker’s Tip</strong>
            {item.tip}
          </blockquote>
          <button className={`shelf-toggle ${saved ? "on" : ""}`} onClick={() => onToggleShelf(item)}>
            {saved ? "Saved to Hunt Shelf" : "Save to Hunt Shelf"}
          </button>
          <button className="primary" onClick={next}>
            {index === items.length - 1 ? "See round score" : "Next item"}
          </button>
        </div>
      )}
    </section>
  );
}

function SleeperGame({ day, playDate, savedIds, existing, onExit, onToggleShelf, onComplete, onShare }) {
  const shelves = day.sleeper;
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState(existing?.results || []);
  const [done, setDone] = useState(Boolean(existing?.completed));
  const shelf = shelves[index];
  const total = results.reduce((sum, row) => sum + row.points, 0);

  function choose(item) {
    if (revealed) return;
    setPick(item.id);
  }

  function lockIn() {
    if (!pick) return;
    const chosen = shelf.items.find((item) => item.id === pick);
    const sleeper = shelf.items.find((item) => item.sleeper);
    const points = chosen.sleeper ? 100 : 0;
    setResults((prev) => [
      ...prev.filter((row) => row.shelfId !== shelf.id),
      { shelfId: shelf.id, pick: pick, sleeperId: sleeper.id, points, correct: chosen.sleeper },
    ]);
    setRevealed(true);
  }

  function next() {
    if (index === shelves.length - 1) {
      const score = results.reduce((sum, row) => sum + row.points, 0);
      onComplete({ completed: true, score, results });
      setDone(true);
      return;
    }
    setIndex((prev) => prev + 1);
    setPick(null);
    setRevealed(false);
  }

  function replay() {
    setIndex(0);
    setPick(null);
    setRevealed(false);
    setResults([]);
    setDone(false);
  }

  if (done) {
    const score = existing?.completed && results.length === 0 ? existing.score : total;
    const rows = results.length ? results : existing?.results || [];
    const share = [
      "Daily Picker",
      `Pick the Sleeper · ${formatLongDate(playDate)}`,
      rows.map((row) => (row.correct ? "🟩" : "⬛")).join(""),
      `${score} / 300`,
    ].join("\n");
    return (
      <section className="summary-card tone-gold">
        <p className="eyebrow">Pick the Sleeper complete</p>
        <h2>{score} / 300</h2>
        <div className="rank-badge">{sleeperRank(score)}</div>
        <p className="emoji-row">{rows.map((row) => (row.correct ? "🟩" : "⬛")).join(" ")}</p>
        <div className="summary-actions">
          <button className="primary" onClick={() => onShare(share)}>
            Share Score
          </button>
          <button className="ghost" onClick={replay}>
            Play again
          </button>
          <button className="ghost" onClick={onExit}>
            Back to hub
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="play-screen">
      <div className="play-top">
        <button className="text-btn" onClick={onExit}>
          ← Hub
        </button>
        <p>
          Shelf {index + 1} / {shelves.length}
        </p>
      </div>
      <div className="hub-intro compact">
        <p className="eyebrow">{shelf.title}</p>
        <h2>Which one is the sleeper?</h2>
        <p>Three everyday finds. One $100+ piece hiding in plain sight.</p>
      </div>
      <div className="wood-shelf">
        <div className="shelf-grid">
          {arrangedShelfItems(shelf).map((item) => {
            const selected = pick === item.id;
            const isSleeper = revealed && item.sleeper;
            const wrong = revealed && selected && !item.sleeper;
            const label = revealed ? item.name : item.shelfName;
            return (
              <button
                key={item.id}
                className={`shelf-item ${selected ? "selected" : ""} ${isSleeper ? "sleeper" : ""} ${wrong ? "wrong" : ""}`}
                onClick={() => choose(item)}
              >
                <img src={item.image} alt={label} />
                <span className={`price-tag ${revealed ? "sold" : ""}`}>
                  {revealed ? money(item.sold) : item.tag}
                </span>
                <strong>{label}</strong>
              </button>
            );
          })}
        </div>
        <div className="shelf-lip" />
      </div>
      {!revealed ? (
        <button className="primary lock" disabled={!pick} onClick={lockIn}>
          Lock In Pick
        </button>
      ) : (
        <div className="reveal-panel">
          <p className="close-line">
            {results.find((row) => row.shelfId === shelf.id)?.correct
              ? "You spotted the sleeper · 100 pts"
              : "That one was everyday · 0 pts"}
          </p>
          <blockquote>
            <strong>The tell</strong>
            {shelf.tell}
          </blockquote>
          <div className="save-row">
            {shelf.items.map((item) => {
              const saved = savedIds.includes(item.id) || savedIds.includes(item.image);
              return (
                <button
                  key={item.id}
                  className={`shelf-toggle ${saved ? "on" : ""}`}
                  onClick={() => onToggleShelf(item)}
                >
                  {saved ? "Saved" : "Save"} · {item.name}
                </button>
              );
            })}
          </div>
          <button className="primary" onClick={next}>
            {index === shelves.length - 1 ? "See round score" : "Next shelf"}
          </button>
        </div>
      )}
    </section>
  );
}

function HuntShelf({ items, total, filter, setFilter, onFound, onRemove }) {
  return (
    <section className="shelf-page">
      <div className="hub-intro">
        <p className="eyebrow">BOLO · Be On The Lookout</p>
        <h2>My Hunt Shelf</h2>
        <p>Save the tells you learn in a round, then hunt those pieces in the wild.</p>
      </div>
      <div className="pro-pill">
        Pro Preview · This prototype lets you save freely. In the full version, free shelves hold 3 finds and Pro unlocks unlimited Hunt Shelf slots.
      </div>
      <div className="filter-row">
        {[
          ["all", "All"],
          ["hunting", "Still Hunting"],
          ["found", "Found!"],
        ].map(([id, label]) => (
          <button key={id} className={filter === id ? "active" : ""} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
      {total === 0 ? (
        <p className="empty">Your shelf is empty. Save a find from either daily game.</p>
      ) : items.length === 0 ? (
        <p className="empty">No cards in this filter yet.</p>
      ) : (
        <div className="collector-shelf">
          <div className="field-guide">
            {items.map((item) => (
              <article key={item.id} className={`guide-card ${item.found ? "found" : ""}`}>
                <img src={item.image} alt={item.title} />
                <div>
                  <p className="game-kicker">{item.source}</p>
                  <h3>{item.title}</h3>
                  <p className="look-for">
                    <strong>What to Look For</strong>
                    {item.lookFor}
                  </p>
                  <p className="price-compare">
                    Thrift find {item.thriftPrice} · Sold {item.soldRange}
                  </p>
                  <div className="guide-actions">
                    <button className={`found-btn ${item.found ? "on" : ""}`} onClick={() => onFound(item.id)}>
                      {item.found ? `Found in the Wild! · ${item.foundDate}` : "Found in the Wild!"}
                    </button>
                    <button className="text-btn" onClick={() => onRemove(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
                {item.found && <div className="found-stamp">FOUND IN THE WILD!</div>}
              </article>
            ))}
          </div>
          <div className="shelf-lip" />
        </div>
      )}
    </section>
  );
}

function ProPreview({ waitlist, onWaitlist }) {
  return (
    <section className="pro-page">
      <div className="hub-intro">
        <p className="eyebrow">Daily Picker Pro</p>
        <h2>Keep the hunt going</h2>
        <p>A quiet preview of the full picker kit. No checkout in this prototype.</p>
      </div>
      <div className="price-ticket">
        <p>$2.99 / month</p>
        <strong>$24 / year</strong>
      </div>
      <ul className="pro-list">
        <li>
          <strong>Unlimited Hunt Shelf</strong>
          Save every BOLO tell you learn, with no 3-slot cap.
        </li>
        <li>
          <strong>Full Past Archive</strong>
          Replay every daily set, not just today and two archive days.
        </li>
        <li>
          <strong>Themed Packs</strong>
          Pyrex & Vintage Glass, 90s Toys & Media, and Estate Silver.
        </li>
        <li>
          <strong>Private Friend Leagues</strong>
          Share a weekly board with the people you thrift with.
        </li>
      </ul>
      <button className="primary" onClick={onWaitlist} disabled={waitlist}>
        {waitlist ? "You’re on the waitlist" : "Join Waitlist / Notify Me"}
      </button>
    </section>
  );
}
