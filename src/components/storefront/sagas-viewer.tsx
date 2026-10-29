"use client";

import { useState } from "react";
import Image from "next/image";
import { houseVoice, SAGAS } from "@/components/comic/saga-data";

export { SAGAS };

export function SagasViewer() {
  const [activeSagaIndex, setActiveSagaIndex] = useState(0);
  const [activePanelIndex, setActivePanelIndex] = useState(0);

  const currentSaga = SAGAS[activeSagaIndex];
  const currentPanel = currentSaga.panels[activePanelIndex];

  function nextPanel() {
    if (activePanelIndex < currentSaga.panels.length - 1) {
      setActivePanelIndex((prev) => prev + 1);
    } else if (activeSagaIndex < SAGAS.length - 1) {
      setActiveSagaIndex((prev) => prev + 1);
      setActivePanelIndex(0);
    }
  }

  function prevPanel() {
    if (activePanelIndex > 0) {
      setActivePanelIndex((prev) => prev - 1);
    } else if (activeSagaIndex > 0) {
      setActiveSagaIndex((prev) => prev - 1);
      setActivePanelIndex(SAGAS[activeSagaIndex - 1].panels.length - 1);
    }
  }

  return (
    <div className="ls-sagas-container" style={{ marginBlock: 32 }}>
      {/* Saga Switcher Tabs */}
      <div
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 12,
          borderBottom: "2px solid #0f172a",
          marginBottom: 24,
        }}
      >
        {SAGAS.map((saga, idx) => (
          <button
            key={saga.id}
            onClick={() => {
              setActiveSagaIndex(idx);
              setActivePanelIndex(0);
            }}
            style={{
              padding: "8px 16px",
              borderRadius: "999px",
              border: "2px solid #0f172a",
              fontWeight: 700,
              fontSize: "0.88rem",
              cursor: "pointer",
              whiteSpace: "nowrap",
              backgroundColor: idx === activeSagaIndex ? "#f43f5e" : "#ffffff",
              color: idx === activeSagaIndex ? "#ffffff" : "#0f172a",
              boxShadow: idx === activeSagaIndex ? "2px 2px 0px #0f172a" : "none",
              transition: "all 0.15s ease",
            }}
          >
            {saga.number}: {saga.title}
          </button>
        ))}
      </div>

      {/* Main Saga Graphic Card */}
      <div
        className="ls-frame"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(320px, 1fr) 1fr",
          gap: 32,
          alignItems: "center",
          backgroundColor: "#ffffff",
          padding: 32,
        }}
      >
        {/* Left: Graphic Comic Artwork */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "1 / 1",
              borderRadius: 16,
              overflow: "hidden",
              border: "3px solid #0f172a",
              boxShadow: "6px 6px 0px #0f172a",
              backgroundColor: "#f1f5f9",
            }}
          >
            <Image
              src={`/stories/gallery/${currentPanel.filename}`}
              alt={currentPanel.title}
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 14,
            }}
          >
            <span
              style={{
                fontSize: "0.82rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#64748b",
              }}
            >
              Panel {activePanelIndex + 1} of 8 · Image #{currentPanel.panelNumber}
            </span>
            <span
              style={{
                fontSize: "0.82rem",
                fontWeight: 800,
                backgroundColor: "#fff1f2",
                color: "#f43f5e",
                padding: "3px 10px",
                borderRadius: "999px",
                border: "1px solid #f43f5e",
              }}
            >
              {currentSaga.tag}
            </span>
          </div>
        </div>

        {/* Right: Narrative Story & Multi-Agent Solution */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <span
              style={{
                fontSize: "0.85rem",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#2563eb",
              }}
            >
              {currentSaga.number} · {currentSaga.title}
            </span>
            <h2 style={{ fontSize: "1.9rem", marginTop: 4, marginBottom: 8, color: "#0f172a" }}>
              {currentPanel.title}
            </h2>
            <p style={{ fontSize: "1.15rem", lineHeight: 1.6, color: "#334155" }}>
              {currentPanel.prose}
            </p>
          </div>

          {/* Swarm Solution Callout */}
          {currentPanel.swarmSolution && (
            <div
              style={{
                backgroundColor: "#eff6ff",
                border: "2px solid #2563eb",
                borderRadius: 12,
                padding: "16px 20px",
                boxShadow: "3px 3px 0px #2563eb",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: "1rem" }}>⚡</span>
                <strong style={{ fontSize: "0.88rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "#1d4ed8" }}>
                  House desk
                </strong>
              </div>
              <p style={{ fontSize: "0.95rem", color: "#1e3a8a", fontWeight: 600 }}>
                {houseVoice(currentPanel.swarmSolution ?? "")}
              </p>
            </div>
          )}

          {/* Navigation Controls */}
          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button
              onClick={prevPanel}
              disabled={activeSagaIndex === 0 && activePanelIndex === 0}
              className="ls-btn ls-btn-ghost"
              style={{
                flex: 1,
                opacity: activeSagaIndex === 0 && activePanelIndex === 0 ? 0.4 : 1,
              }}
            >
              ← Previous Panel
            </button>
            <button
              onClick={nextPanel}
              disabled={activeSagaIndex === SAGAS.length - 1 && activePanelIndex === currentSaga.panels.length - 1}
              className="ls-btn"
              style={{
                flex: 1,
                opacity:
                  activeSagaIndex === SAGAS.length - 1 && activePanelIndex === currentSaga.panels.length - 1
                    ? 0.4
                    : 1,
              }}
            >
              Next Panel →
            </button>
          </div>

          {/* Panel Thumbnails Mini-Track */}
          <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
            {currentSaga.panels.map((p, pIdx) => (
              <button
                key={p.panelNumber}
                onClick={() => setActivePanelIndex(pIdx)}
                style={{
                  flex: 1,
                  height: 6,
                  borderRadius: 999,
                  border: "none",
                  backgroundColor: pIdx === activePanelIndex ? "#f43f5e" : "#cbd5e1",
                  cursor: "pointer",
                  transition: "background-color 0.2s ease",
                }}
                title={`Panel ${pIdx + 1}: ${p.title}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
