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
          borderBottom: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
          marginBottom: 24,
        }}
      >
        {SAGAS.map((saga, idx) => {
          const isActive = idx === activeSagaIndex;
          return (
            <button
              key={saga.id}
              onClick={() => {
                setActiveSagaIndex(idx);
                setActivePanelIndex(0);
              }}
              style={{
                padding: "8px 18px",
                borderRadius: "999px",
                border: isActive
                  ? "1px solid var(--color-primary, #38bdf8)"
                  : "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
                fontWeight: 700,
                fontSize: "0.88rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
                backgroundColor: isActive
                  ? "var(--color-primary, #38bdf8)"
                  : "var(--color-bg-card, #0f141f)",
                color: isActive ? "#000000" : "var(--color-text-primary, #f8fafc)",
                boxShadow: isActive ? "0 4px 16px -2px rgba(56, 189, 248, 0.35)" : "none",
                transition: "all 0.15s ease",
              }}
            >
              {saga.number}: {saga.title}
            </button>
          );
        })}
      </div>

      {/* Main Saga Graphic Card */}
      <div
        className="ls-frame"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(320px, 1fr) 1fr",
          gap: 32,
          alignItems: "center",
          backgroundColor: "var(--color-bg-card, #0f141f)",
          border: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
          boxShadow: "var(--card-shadow)",
          borderRadius: 16,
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
              borderRadius: 12,
              overflow: "hidden",
              border: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.1))",
              boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.6)",
              backgroundColor: "var(--color-bg-secondary, #0c1017)",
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
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--color-text-muted, #64748b)",
              }}
            >
              Panel {activePanelIndex + 1} of 8 · Image #{currentPanel.panelNumber}
            </span>
            <span
              style={{
                fontSize: "0.82rem",
                fontWeight: 800,
                backgroundColor: "var(--wash-amber, rgba(255, 155, 33, 0.08))",
                color: "var(--color-amber, #ff9b21)",
                padding: "3px 10px",
                borderRadius: "999px",
                border: "1px solid var(--color-border-amber, rgba(255, 155, 33, 0.25))",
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
                color: "var(--color-primary, #38bdf8)",
              }}
            >
              {currentSaga.number} · {currentSaga.title}
            </span>
            <h2
              style={{
                fontSize: "2rem",
                marginTop: 6,
                marginBottom: 10,
                color: "var(--color-text-primary, #f8fafc)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
              }}
            >
              {currentPanel.title}
            </h2>
            <p
              style={{
                fontSize: "1.12rem",
                lineHeight: 1.65,
                color: "var(--color-text-secondary, #94a3b8)",
              }}
            >
              {currentPanel.prose}
            </p>
          </div>

          {/* Swarm Solution Callout */}
          {currentPanel.swarmSolution && (
            <div
              style={{
                backgroundColor: "var(--wash-blue, rgba(56, 189, 248, 0.05))",
                borderLeft: "3px solid var(--color-primary, #38bdf8)",
                borderTop: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
                borderRight: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
                borderBottom: "1px solid var(--color-border-glass, rgba(255, 255, 255, 0.08))",
                borderRadius: 12,
                padding: "16px 20px",
                boxShadow: "0 8px 24px -6px rgba(0, 0, 0, 0.5)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: "1rem", color: "var(--color-primary, #38bdf8)" }}>⚡</span>
                <strong
                  style={{
                    fontSize: "0.85rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--color-primary, #38bdf8)",
                  }}
                >
                  House Desk Solution
                </strong>
              </div>
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--color-text-primary, #f8fafc)",
                  fontWeight: 500,
                  margin: 0,
                  lineHeight: 1.55,
                }}
              >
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
              disabled={
                activeSagaIndex === SAGAS.length - 1 &&
                activePanelIndex === currentSaga.panels.length - 1
              }
              className="ls-btn"
              style={{
                flex: 1,
                opacity:
                  activeSagaIndex === SAGAS.length - 1 &&
                  activePanelIndex === currentSaga.panels.length - 1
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
                  height: 5,
                  borderRadius: 999,
                  border: "none",
                  backgroundColor:
                    pIdx === activePanelIndex
                      ? "var(--color-primary, #38bdf8)"
                      : "var(--color-border-glass, rgba(255, 255, 255, 0.12))",
                  boxShadow:
                    pIdx === activePanelIndex
                      ? "0 0 8px var(--color-primary, #38bdf8)"
                      : "none",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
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
