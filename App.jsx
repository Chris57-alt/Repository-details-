import React, { useState, useEffect } from "react";

const refrigerants = [
  { name: "R-134a", type: "HFC", safety: "A1", pressure: "Medium", phaseOut: "Phasing down", gwp: 1430, ozone: 0 },
  { name: "R-410A", type: "HFC Blend", safety: "A1", pressure: "High", phaseOut: "Phasing down", gwp: 2088, ozone: 0 },
  { name: "R-32", type: "HFC", safety: "A2L", pressure: "High", phaseOut: "Preferred", gwp: 675, ozone: 0 },
  { name: "R-290", type: "Hydrocarbon", safety: "A3", pressure: "Low", phaseOut: "Future-proof", gwp: 3, ozone: 0 },
  { name: "R-744", type: "Natural", safety: "A1", pressure: "Very High", phaseOut: "Future-proof", gwp: 1, ozone: 0 },
  { name: "R-22", type: "HCFC", safety: "A1", pressure: "Medium", phaseOut: "Banned (EU)", gwp: 1810, ozone: 0.05 },
  { name: "R-407C", type: "HFC Blend", safety: "A1", pressure: "Medium", phaseOut: "Phasing down", gwp: 1774, ozone: 0 },
  { name: "R-1234yf", type: "HFO", safety: "A2L", pressure: "Medium", phaseOut: "Modern standard", gwp: 4, ozone: 0 }
];

export default function App() {
  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [notes, setNotes] = useState({});
  const [compare, setCompare] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const filtered = refrigerants.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "All" || g.type === filter)
  );

  const toggleCompare = (name) => {
    setCompare((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const getColor = (gwp) => {
    if (gwp < 10) return "#b7f7c1";
    if (gwp < 700) return "#fff3a6";
    return "#ffb3b3";
  };

  return (
    <div style={{ fontFamily: "Arial", padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ textAlign: "center" }}>Refrigerant Tool</h1>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <input
          style={{ flex: 1, padding: 10 }}
          placeholder="Search refrigerant..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>HFC</option>
          <option>HFC Blend</option>
          <option>Hydrocarbon</option>
          <option>Natural</option>
          <option>HCFC</option>
          <option>HFO</option>
        </select>
      </div>

      {compare.length > 1 && (
        <div style={{ padding: 10, border: "1px solid #ccc", marginBottom: 20 }}>
          <h3>Comparison</h3>
          {compare.map((name) => {
            const g = refrigerants.find((r) => r.name === name);
            return (
              <div key={name}>
                {g.name} | GWP: {g.gwp} | Safety: {g.safety} | Pressure: {g.pressure}
              </div>
            );
          })}
        </div>
      )}

      {filtered.map((g, i) => (
        <div
          key={i}
          style={{
            background: getColor(g.gwp),
            padding: 15,
            marginBottom: 10,
            borderRadius: 10
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <strong>{g.name}</strong>
              <div style={{ fontSize: 12 }}>{g.type} • {g.safety}</div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => toggleCompare(g.name)}>Compare</button>
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                {openIndex === i ? "Hide" : "View"}
              </button>
            </div>
          </div>

          {openIndex === i && (
            <div style={{ marginTop: 10, fontSize: 13 }}>
              <div>Pressure: {g.pressure}</div>
              <div>GWP: {g.gwp}</div>
              <div>Ozone: {g.ozone}</div>
              <div>Phase-out: {g.phaseOut}</div>

              <textarea
                style={{ width: "100%", marginTop: 10, padding: 8 }}
                placeholder="Notes..."
                value={notes[i] || ""}
                onChange={(e) => setNotes({ ...notes, [i]: e.target.value })}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
