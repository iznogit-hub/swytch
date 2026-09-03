import { describe, it, expect } from 'vitest';
import {
  computeLiveTransits,
  calculateJulianDay,
  calculateLahiriAyanamsha,
  computeVedicPanchang,
  getKundliHousePlacements,
} from './vedic-ephemeris';
import {
  classifyInboundMessage,
  classifyInboundBatch,
  generateUpiPaymentLink,
} from './nlp-intent-classifier';
import {
  analyzeVisualHook,
  calculateWcagContrast,
  extractDominantPalette,
} from './visual-hook-analyzer';

describe('Tri-Engine Intelligence Suite', () => {
  describe('1. Vedic Ephemeris, Panchang & Kundli Diamond Engine', () => {
    it('computes accurate Julian Day and Lahiri Ayanamsha for present epoch', () => {
      const now = new Date('2026-09-04T00:00:00Z');
      const jd = calculateJulianDay(now);
      expect(jd).toBeGreaterThan(2460000);

      const ayanamsha = calculateLahiriAyanamsha(jd);
      expect(ayanamsha).toBeGreaterThan(23.8);
      expect(ayanamsha).toBeLessThan(25.0);
    });

    it('generates real-time planetary positions, Moon Rashi, Panchang, and Kundli houses', () => {
      const telemetry = computeLiveTransits(new Date());

      expect(telemetry.planetaryPositions.length).toBe(9); // Sun through Ketu
      expect(telemetry.currentMoonRashi).toBeDefined();
      expect(telemetry.currentMoonNakshatra).toBeDefined();
      expect(telemetry.recommendedTarotHooks.length).toBeGreaterThanOrEqual(3);

      // Verify Panchang calculations
      expect(telemetry.panchang.tithi.name).toBeDefined();
      expect(telemetry.panchang.vara.day).toBeDefined();
      expect(telemetry.panchang.rahuKaal.window).toContain('IST');

      // Verify Kundli Diamond House placements (12 houses)
      expect(telemetry.kundliHouses.length).toBe(12);
      expect(telemetry.kundliHouses[0].significance).toContain('Tanu Bhava');

      // Verify Planetary Drishti (Aspects)
      expect(telemetry.planetaryDrishti.length).toBeGreaterThan(0);
    });
  });

  describe('2. Real-Time NLP Buying-Intent, Pain-Points & Dynamic UPI', () => {
    it('accurately identifies commercial buying intent, pain-point, and generates valid UPI deep-link', () => {
      const res = classifyInboundMessage('What is the price for the 78-card tarot deck? Can I pay via UPI?');
      expect(res.category).toBe('HIGH_BUYING_INTENT');
      expect(res.buyingIntentScore).toBeGreaterThanOrEqual(50);
      expect(res.detectedPainPoint).toBeDefined();
      expect(res.upiPaymentLink).toBeDefined();
      expect(res.upiPaymentLink?.upiUri).toContain('upi://pay?');
      expect(res.upiPaymentLink?.amount).toBe(1499);
      expect(res.suggestedAction.routeToWhatsAppPayment).toBe(true);
    });

    it('generates standalone valid NPCI UPI intent string with custom order reference', () => {
      const upi = generateUpiPaymentLink({ amount: 2499, orderRef: 'TEST_9988' });
      expect(upi.upiUri).toContain('am=2499');
      expect(upi.upiUri).toContain('tr=TEST_9988');
      expect(upi.formattedCurrency).toBe('₹2,499');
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

    it('detects Hinglish buying intent kitne ka hai and returns 85+ score', () => {
      const res = classifyInboundMessage('didi kitne ka hai tarot deck? mujhe bhi chahiye');
      expect(res.category).toBe('HINGLISH_BUYING_INTENT');
      expect(res.buyingIntentScore).toBeGreaterThanOrEqual(85);
      expect(res.sentiment).toBe('COMMERCIAL');
      expect(res.upiPaymentLink).toBeDefined();
      expect(res.suggestedAction.autoReplyTemplate).toContain('₹1,499');
    });

    it('detects COD query and does not generate UPI link', () => {
      const res = classifyInboundMessage('bhaiya cash on delivery milega kya? COD available?');
      expect(res.category).toBe('COD_QUERY');
      expect(res.buyingIntentScore).toBe(70);
      expect(res.upiPaymentLink).toBeUndefined();
      expect(res.suggestedAction.autoReplyTemplate).toContain('COD available hai');
      expect(res.suggestedAction.routeToWhatsAppPayment).toBe(false);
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

  describe('3. Computer Vision Visual Hook, WCAG & Safe-Zone Analyzer', () => {
    it('calculates WCAG 2.1 contrast ratio and rating for text legibility', () => {
      const wcag = calculateWcagContrast('#ffffff', '#0e0e12');
      expect(wcag.ratio).toBeGreaterThan(10);
      expect(wcag.rating).toBe('AAA_OPTIMAL');
      expect(wcag.isDarkDisplayLegible).toBe(true);
    });

    it('awards high score for vertical, high-contrast, face-centered visual hook with safe-zone zones', () => {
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
      expect(result.safeZoneZones.captionDangerZone.topPercent).toBe(80);
      expect(result.palette.length).toBeGreaterThanOrEqual(3);
    });

    it('warns when text falls into Instagram bottom caption danger zone', () => {
      const result = analyzeVisualHook({
        width: 1080,
        height: 1920,
        averageLuminance: 140,
        textVerticalPositionPercent: 88,
        hasDirectFaceGaze: false,
      });

      expect(result.safeZoneCompliance.bottomOcclusionRisk).toBe('WARNING_CAPTIONS_OCCLUDED');
      expect(result.actionableFeedback.some((f) => f.includes('danger zone'))).toBe(true);
      expect(result.visualHoldScore).toBeLessThan(70);
    });
  });
});
