import { useEffect, useMemo, useState } from "react";
import {
  COMING_SOON,
  PRICE_SLIDER_MAX,
  huntStatus,
  savedMarketValue,
  ebaySoldUrl,
  marketCallout,
  DAYS,
  closenessLabel,
  money,
  priceEmoji,
  priceRank,
  proximityPercent,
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
  toManualShelfItem,
  toShelfItem,
} from "./storage.js";
import { assetUrl } from "./assets.js";

function arrangedShelfItems(shelf) {
  const items = [...shelf.items];
  const shift = shelf.id.length % items.length;
  return items.slice(shift).concat(items.slice(0, shift));
}

function LogoMark() {
  return (
    <img
      className="logo-mark vintage-emblem"
      src={assetUrl("/images/icon-logo.png")}
      width="52"
      height="52"
      alt=""
      aria-hidden="true"
      decoding="async"
    />
  );
}

const GAME_EMBLEMS = {
  price: assetUrl("/images/icon-price-guess.png"),
  sleeper: assetUrl("/images/icon-sleeper.png"),
  era: assetUrl("/images/icon-era-match.png"),
  repro: assetUrl("/images/icon-real-repro.png"),
};

function GameArt({ kind }) {
  return (
    <img
      className="game-art vintage-emblem"
      src={GAME_EMBLEMS[kind] || GAME_EMBLEMS.repro}
      width="80"
      height="80"
      alt=""
      aria-hidden="true"
      decoding="async"
    />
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
  const [shelfEditor, setShelfEditor] = useState(null);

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

  function markFound(id, status) {
    setState((prev) => ({
      ...prev,
      shelf: prev.shelf.map((item) =>
        item.id === id
          ? {
              ...item,
              found: status === "found",
              alreadyHave: status === "owned",
              foundDate: status === "found" ? (item.found && item.foundDate ? item.foundDate : dateForOffset(0)) : null,
            }
          : item,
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

  function saveManualItem(form) {
    setState((prev) => {
      if (form.id) {
        return {
          ...prev,
          shelf: prev.shelf.map((item) =>
            item.id === form.id
              ? {
                  ...item,
                  title: form.title.trim(),
                  marketValue: Math.max(0, Number(form.marketValue) || 0),
                  soldRange: form.marketValue ? money(Number(form.marketValue) || 0) : "—",
                  lookFor: form.lookFor.trim() || item.lookFor,
                  found: form.status === "found",
                  alreadyHave: form.status === "owned",
                  foundDate: form.status === "found" ? item.foundDate || dateForOffset(0) : null,
                }
              : item,
          ),
        };
      }
      return { ...prev, shelf: [toManualShelfItem(form), ...prev.shelf] };
    });
    setShelfEditor(null);
    setToast(form.id ? "Hunt Shelf card updated" : "Added to Hunt Shelf");
  }

  const filteredShelf = useMemo(() => {
    if (shelfFilter !== "all") return state.shelf.filter((item) => huntStatus(item) === shelfFilter);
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
            onAdd={() => setShelfEditor({ mode: "add" })}
            onEdit={(item) => setShelfEditor({ mode: "edit", item })}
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
      {shelfEditor && (
        <ShelfEditor
          initial={shelfEditor.item}
          onClose={() => setShelfEditor(null)}
          onSave={saveManualItem}
        />
      )}
      <Toast message={toast} />
    </div>
  );
}

function Hub({ dayOffset, setDayOffset, playDate, day, dayResult, onPrice, onSleeper }) {
  return (
    <section className="hub">
      <div className="day-switch" role="tablist" aria-label="Daily sets">
        {DAYS.map((_, offset) => {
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
        <p>Two short rounds. Guess the current market value, then spot the sleeper on the shelf.</p>
      </div>

      <div className="game-grid">
        <article className="game-card tone-terra">
          <div className="stamp">Flagship</div>
          <GameArt kind="price" />
          <p className="game-kicker">Game 1 · 5 items</p>
          <h3>Price Guess</h3>
          <p>Guess Current Market Value: what would this item sell for online today?</p>
          {dayResult.price?.completed ? (
            <p className="score-line">
              Done · {dayResult.price.score} / 750 max · {priceRank(dayResult.price.score)}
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
          <p>Three shelves, from a yard sale to an estate sale. Each one gets tougher.</p>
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
  const gauge = revealed ? proximityPercent(Number(guess), item.sold) : 0;

  function nudge(delta) {
    setGuess(String(Math.max(0, Math.min(PRICE_SLIDER_MAX, (Number(guess) || 0) + delta))));
  }

  function lockIn() {
    const value = Math.max(0, Number(guess) || 0);
    const pts = scorePriceGuess(value, item.sold);
    const row = { id: item.id, guess: value, points: pts, sold: item.sold };
    setGuess(String(value));
    setResults((prev) => [...prev.filter((entry) => entry.id !== item.id), row]);
    setRevealed(true);
    window.setTimeout(() => {
      document.querySelector(".reveal-panel")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }, 40);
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
      `${score} / 750 max`,
    ].join("\n");
    return (
      <section className="summary-card tone-terra">
        <p className="eyebrow">Price Guess complete</p>
        <h2>{score} / 750 max</h2>
        <div className="rank-badge">{priceRank(score)}</div>
        <p className="emoji-row">{rows.map((row) => priceEmoji(row.points)).join(" ")}</p>
        <p className="scoring-legend">{"Exact +150 · ≤$5 +100 · ≤$10 +75 · ≤$20 +50 · ≤$35 +25 · >$35 +0"}</p>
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
        {!revealed && (
          <ul className="clues">
            {item.clues.map((clue) => (
              <li key={clue}>{clue}</li>
            ))}
          </ul>
        )}
      </div>

      {!revealed ? (
        <div className="register">
          <label htmlFor="guess-input" className="market-prompt">Guess Current Market Value</label>
          <p className="market-help">What does this item sell for online today?</p>
          <div className="guess-readout">
            <span>$</span>
            <input
              id="guess-input"
              inputMode="numeric"
              pattern="[0-9]*"
              value={guess}
              onChange={(event) => setGuess(event.target.value.replace(/[^\d]/g, "").slice(0, 5) || "0")}
            />
          </div>
          <input
            className="slider"
            type="range"
            min="1"
            max={PRICE_SLIDER_MAX}
            value={Math.min(PRICE_SLIDER_MAX, Math.max(1, Number(guess) || 1))}
            onChange={(event) => setGuess(event.target.value)}
            aria-label="Price slider"
          />
          <div className="quick-adjust">
            {[-10, -5, 5, 10].map((delta) => (
              <button key={delta} type="button" onClick={() => nudge(delta)}>
                {delta > 0 ? `+${delta}` : `−${Math.abs(delta)}`}
              </button>
            ))}
          </div>
          <button className="primary lock" onClick={lockIn}>
            Lock In Guess
          </button>
        </div>
      ) : (
        <div className="reveal-panel">
          <div className="market-reveal">
            <span className="score-badge">{closenessLabel(Number(guess), item.sold)} · {points} pts</span>
            <p className="market-reveal-value">Current Market Value: {money(item.sold)}</p>
            <p className="market-help">Estimated value · what it sells for online today</p>
          </div>
          <div className="gauge" aria-hidden="true">
            <span style={{ width: `${gauge}%` }} />
          </div>
          <p className="market-callout">{marketCallout(item.sold)}</p>
          <p className="close-line">You guessed {money(Number(guess))}</p>
          <p className="scoring-legend">{"Exact +150 · ≤$5 +100 · ≤$10 +75 · ≤$20 +50 · ≤$35 +25 · >$35 +0"}</p>
          <blockquote>
            <strong>History & Collector Notes</strong>
            {item.history || item.tip}
          </blockquote>
          <blockquote className="tell-note">
            <strong>Identifying tells</strong>
            {item.lookFor}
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
        <p>Pick the Sleeper</p>
      </div>
      <div className="hub-intro compact">
        <p className="round-badge">{shelf.title}</p>
        <h2>Which one is the sleeper?</h2>
        <p>{shelf.intro || "Pick the piece with the highest resale value."}</p>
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
                {item.note ? <span className="shelf-note">{item.note}</span> : null}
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
              : "Not the top seller · 0 pts"}
          </p>
          <blockquote>
            <strong>The tell</strong>
            {shelf.tell}
            {shelf.history ? <p className="sleeper-history"><strong>History & Collector Notes. </strong>{shelf.history}</p> : null}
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

function HuntShelf({ items, total, filter, setFilter, onFound, onRemove, onAdd, onEdit }) {
  return (
    <section className="shelf-page">
      <div className="hub-intro">
        <p className="eyebrow">BOLO · Be On The Lookout</p>
        <h2>My Hunt Shelf</h2>
        <p>Your pocket antique guide: track what you're hunting, what you already have, and what you found on the road.</p>
      </div>
      <div className="filter-row">
        {[
          ["all", "All"],
          ["hunting", "Hunting"],
          ["owned", "Already Have"],
          ["found", "Found!"],
        ].map(([id, label]) => (
          <button key={id} className={filter === id ? "active" : ""} aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="shelf-toolbar">
        <button className="primary add-item" onClick={onAdd}>+ Add Item</button>
      </div>
      <div className="pro-pill">
        Pro Preview · This launch version lets you save freely. Later, free shelves can hold 3 finds and Pro can unlock unlimited Hunt Shelf slots.
      </div>
      {total === 0 ? (
        <p className="empty">Your shelf is empty. Save a find from either daily game, or add one yourself.</p>
      ) : items.length === 0 ? (
        <p className="empty">No cards in this category yet.</p>
      ) : (
        <div className="collector-shelf">
          <div className="field-guide">
            {items.map((item) => (
              <article key={item.id} className={"guide-card" + (item.found ? " found" : "")}>
                <div className="guide-market">
                  <span>Current Market Value</span>
                  <strong>{savedMarketValue(item)}</strong>
                </div>
                <img src={item.image} alt={item.title} />
                <div>
                  <h3>{item.title}</h3>
                  <p className="look-for">
                    <strong>What to Look For</strong>
                    {item.lookFor}
                  </p>
                </div>
                <div className="guide-bottom">
                  <div className="hunt-status" role="group" aria-label={"Status for " + item.title}>
                    {[["hunting", "Hunting"], ["owned", "Already Have"], ["found", "Found!"]].map(([status, label]) => (
                      <button key={status} className={huntStatus(item) === status ? "active" : ""} aria-pressed={huntStatus(item) === status} onClick={() => onFound(item.id, status)}>
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="guide-links">
                    <a href={ebaySoldUrl(item.title)} target="_blank" rel="noopener noreferrer">Check live eBay solds ↗</a>
                    {item.found && item.foundDate && <span>Found {item.foundDate}</span>}
                    <button className="text-btn" onClick={() => onEdit(item)}>Edit</button>
                    <button className="text-btn" onClick={() => onRemove(item.id)}>Remove</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="shelf-lip" />
        </div>
      )}
    </section>
  );
}

function ShelfEditor({ initial, onClose, onSave }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [marketValue, setMarketValue] = useState(initial?.marketValue != null ? String(initial.marketValue) : "");
  const [status, setStatus] = useState(initial ? (initial.found ? "found" : initial.alreadyHave ? "owned" : "hunting") : "hunting");
  const [lookFor, setLookFor] = useState(initial?.lookFor || "");

  function submit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: initial?.id,
      title,
      marketValue,
      status,
      lookFor,
    });
  }

  return (
    <div className="sheet-backdrop" role="presentation" onClick={onClose}>
      <form className="sheet" onClick={(event) => event.stopPropagation()} onSubmit={submit}>
        <p className="eyebrow">{initial ? "Edit shelf card" : "Add a road find"}</p>
        <h2>{initial ? "Update this card" : "Add Item"}</h2>
        <label>
          Item name
          <input value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={80} />
        </label>
        <label>
          Estimated market value
          <input
            inputMode="numeric"
            value={marketValue}
            onChange={(event) => setMarketValue(event.target.value.replace(/[^\d]/g, "").slice(0, 5))}
            placeholder="0"
          />
        </label>
        <fieldset>
          <legend>Status</legend>
          <div className="hunt-status">
            {[["hunting", "Hunting"], ["owned", "Already Have"], ["found", "Found!"]].map(([id, label]) => (
              <button key={id} type="button" className={status === id ? "active" : ""} onClick={() => setStatus(id)}>
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <label>
          What to look for
          <textarea value={lookFor} onChange={(event) => setLookFor(event.target.value)} rows={2} maxLength={280} />
        </label>
        <div className="sheet-actions">
          <button className="ghost" type="button" onClick={onClose}>Cancel</button>
          <button className="primary" type="submit">{initial ? "Save changes" : "Save to Hunt Shelf"}</button>
        </div>
      </form>
    </div>
  );
}

function ProPreview({ waitlist, onWaitlist }) {
  return (
    <section className="pro-page">
      <div className="hub-intro">
        <p className="eyebrow">Daily Picker Pro</p>
        <h2>Keep the hunt going</h2>
        <p>A quiet preview of the full picker kit. No checkout in this launch version.</p>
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
          Replay every daily set, not just today and the recent archive.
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
