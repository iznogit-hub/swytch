import { describe, it, expect } from 'vitest';
import { computeLiveTransits, calculateJulianDay, calculateLahiriAyanamsha } from './vedic-ephemeris';
import { classifyInboundMessage, classifyInboundBatch } from './nlp-intent-classifier';
import { analyzeVisualHook } from './visual-hook-analyzer';

describe('Tri-Engine Intelligence Suite', () => {
  describe('1. Vedic Ephemeris & Celestial Transit Engine', () => {
    it('computes accurate Julian Day and Lahiri Ayanamsha for present epoch', () => {
      const now = new Date('2026-09-04T00:00:00Z');
      const jd = calculateJulianDay(now);
      expect(jd).toBeGreaterThan(2460000);

      const ayanamsha = calculateLahiriAyanamsha(jd);
      expect(ayanamsha).toBeGreaterThan(23.8);
      expect(ayanamsha).toBeLessThan(25.0);
    });

    it('generates real-time planetary positions, Moon Rashi, and synchronized Tarot hooks', () => {
      const telemetry = computeLiveTransits(new Date());

      expect(telemetry.planetaryPositions.length).toBe(9); // Sun through Ketu
      expect(telemetry.currentMoonRashi).toBeDefined();
      expect(telemetry.currentMoonNakshatra).toBeDefined();
      expect(telemetry.recommendedTarotHooks.length).toBeGreaterThanOrEqual(3);

      const hook1 = telemetry.recommendedTarotHooks[0];
      expect(hook1.spintaxCaption).toContain('{');
      expect(hook1.spintaxCaption).toContain('}');
      expect(hook1.suggestedTarotCard).toBeDefined();
    });
  });

  describe('2. Real-Time NLP Buying-Intent & Sentiment Classifier', () => {
    it('accurately identifies commercial buying intent and generates WhatsApp payment link suggestion', () => {
      const res = classifyInboundMessage('What is the price for the 78-card tarot deck? Can I pay via UPI?');
      expect(res.category).toBe('HIGH_BUYING_INTENT');
      expect(res.buyingIntentScore).toBeGreaterThanOrEqual(50);
      expect(res.suggestedAction.routeToWhatsAppPayment).toBe(true);
      expect(res.suggestedAction.autoReplyTemplate).toContain('loyalties.space');
    });

    it('flags skeptical comments and routes to social proof UGC highlight', () => {
      const res = classifyInboundMessage('Is this reading really accurate or just a scam superstition?');
      expect(res.category).toBe('SKEPTICAL_QUESTION');
      expect(res.sentiment).toBe('SKEPTICAL');
      expect(res.suggestedAction.autoReplyTemplate).toContain('ugc');
    });

    it('detects transit guidance inquiries for astrology readings', () => {
      const res = classifyInboundMessage('I am a Scorpio moon, when will my career problem resolve?');
      expect(res.category).toBe('SEEKING_TRANSIT_GUIDANCE');
      expect(res.suggestedAction.autoReplyTemplate).toContain('remedy');
    });

    it('evaluates batch comment stream and calculates commercial gross value', () => {
      const comments = [
        'How much for shipping to Delhi? Want one deck!',
        'Price please?',
        'Does it work?',
        'Positive vibes amber! Claimed',
      ];
      const batch = classifyInboundBatch(comments);
      expect(batch.totalAnalyzed).toBe(4);
      expect(batch.highIntentCount).toBe(2);
      expect(batch.conversionOpportunityValueInr).toBe(2 * 1499);
    });
  });

  describe('3. Computer Vision Visual Hook & Contrast Analyzer', () => {
    it('awards high score for vertical, high-contrast, face-centered visual hook', () => {
      const result = analyzeVisualHook({
        width: 1080,
        height: 1920,
        averageLuminance: 160,
        textVerticalPositionPercent: 40,
        hasDirectFaceGaze: true,
      });

      expect(result.visualHoldScore).toBeGreaterThanOrEqual(80);
      expect(result.contrastAssessment).toBe('OPTIMAL');
      expect(result.safeZoneCompliance.isCompliant).toBe(true);
    });

    it('warns when text falls into Instagram bottom caption danger zone', () => {
      const result = analyzeVisualHook({
        width: 1080,
        height: 1920,
        averageLuminance: 140,
        textVerticalPositionPercent: 88, // Danger zone!
        hasDirectFaceGaze: false,
      });

      expect(result.safeZoneCompliance.bottomOcclusionRisk).toBe('WARNING_CAPTIONS_OCCLUDED');
      expect(result.actionableFeedback.some((f) => f.includes('danger zone'))).toBe(true);
      expect(result.visualHoldScore).toBeLessThan(70);
    });
  });
});
