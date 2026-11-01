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
          borderBottom: "1px solid var(--color-border-cyan, rgba(0, 240, 255, 0.25))",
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
                  ? "1px solid var(--color-primary, #00f0ff)"
                  : "1px solid var(--color-border-cyan, rgba(0, 240, 255, 0.25))",
                fontWeight: 700,
                fontSize: "0.88rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
                backgroundColor: isActive
                  ? "var(--color-primary, #00f0ff)"
                  : "var(--color-bg-card, #000000)",
                color: isActive ? "#000000" : "var(--color-text-primary, #ffffff)",
                boxShadow: isActive ? "0 0 15px rgba(0, 240, 255, 0.45)" : "none",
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
          backgroundColor: "var(--color-bg-card, #000000)",
          border: "1px solid var(--color-border-cyan, rgba(0, 240, 255, 0.25))",
          boxShadow: "var(--card-shadow, 0 0 25px rgba(0, 240, 255, 0.2))",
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
              border: "1px solid var(--color-border-cyan, rgba(0, 240, 255, 0.35))",
              boxShadow: "0 0 20px rgba(0, 240, 255, 0.2)",
              backgroundColor: "var(--color-bg-secondary, #020612)",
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
                color: "var(--color-text-secondary, #7dd3fc)",
              }}
            >
              Panel {activePanelIndex + 1} of 8 · Image #{currentPanel.panelNumber}
            </span>
            <span
              style={{
                fontSize: "0.82rem",
                fontWeight: 800,
                backgroundColor: "var(--wash-amber, rgba(255, 136, 0, 0.12))",
                color: "var(--color-amber, #ff8800)",
                padding: "3px 10px",
                borderRadius: "999px",
                border: "1px solid var(--color-border-amber, rgba(255, 136, 0, 0.4))",
                boxShadow: "0 0 10px rgba(255, 136, 0, 0.2)",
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
                color: "var(--color-primary, #00f0ff)",
              }}
            >
              {currentSaga.number} · {currentSaga.title}
            </span>
            <h2
              style={{
                fontSize: "2rem",
                marginTop: 6,
                marginBottom: 10,
                color: "var(--color-text-primary, #ffffff)",
                fontWeight: 800,
              }}
            >
              {currentPanel.title}
            </h2>
            <p
              style={{
                fontSize: "1.12rem",
                lineHeight: 1.6,
                color: "var(--color-text-secondary, #7dd3fc)",
              }}
            >
              {currentPanel.prose}
            </p>
          </div>

          {/* Swarm Solution Callout */}
          {currentPanel.swarmSolution && (
            <div
              style={{
                backgroundColor: "var(--wash-blue, rgba(0, 240, 255, 0.08))",
                border: "1px solid var(--color-border-cyan, rgba(0, 240, 255, 0.35))",
                borderRadius: 12,
                padding: "16px 20px",
                boxShadow: "0 0 15px rgba(0, 240, 255, 0.15)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: "1rem", color: "var(--color-primary, #00f0ff)" }}>⚡</span>
                <strong
                  style={{
                    fontSize: "0.88rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--color-primary, #00f0ff)",
                  }}
                >
                  House Desk Solution
                </strong>
              </div>
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--color-text-primary, #ffffff)",
                  fontWeight: 600,
                  margin: 0,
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
                backgroundColor: "var(--color-primary, #00f0ff)",
                color: "#000000",
                fontWeight: 800,
                border: "1px solid var(--color-primary, #00f0ff)",
                boxShadow: "0 0 15px rgba(0, 240, 255, 0.3)",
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
                  height: 6,
                  borderRadius: 999,
                  border: "none",
                  backgroundColor:
                    pIdx === activePanelIndex
                      ? "var(--color-primary, #00f0ff)"
                      : "var(--color-border-cyan, rgba(0, 240, 255, 0.25))",
                  boxShadow:
                    pIdx === activePanelIndex
                      ? "0 0 8px var(--color-primary, #00f0ff)"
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
