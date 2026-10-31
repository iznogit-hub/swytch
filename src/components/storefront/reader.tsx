"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePlayerOptional } from "@/components/player/player-provider";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { translate as t, type Locale } from "@/lib/i18n/messages";

interface VoiceChoice {
  name: string;
  lang: string;
  uri: string;
}

export function TombReader({
  slug,
  title,
  text,
  locale,
  signedIn,
  hallVoice,
  initialPosition,
  sourceUrl,
}: {
  slug: string;
  title: string;
  text: string;
  locale: Locale;
  signedIn: boolean;
  hallVoice: boolean;
  initialPosition: number;
  sourceUrl?: string;
}) {
  const player = usePlayerOptional();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initialPosition);
  const [voices, setVoices] = useState<VoiceChoice[]>([]);
  const [voiceUri, setVoiceUri] = useState("");
  const [lang, setLang] = useState(locale === "hi" ? "hi-IN" : locale === "es" ? "es-ES" : "en-US");
  const [speaking, setSpeaking] = useState(false);
  const [note, setNote] = useState(signedIn ? t(locale, "reader.saved") : t(locale, "reader.save"));
  const paragraphs = useMemo(() => text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean), [text]);

  useEffect(() => {
    const load = () => {
      const list = window.speechSynthesis?.getVoices() ?? [];
      setVoices(list.map((voice) => ({ name: voice.name, lang: voice.lang, uri: voice.voiceURI })));
    };
    load();
    window.speechSynthesis?.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis?.removeEventListener("voiceschanged", load);
  }, []);

  useEffect(() => {
    const node = scrollRef.current?.querySelector("[data-radix-scroll-area-viewport]") as HTMLElement | null;
    if (!node) return;
    if (initialPosition > 0) {
      node.scrollTop = initialPosition * Math.max(0, node.scrollHeight - node.clientHeight);
    }
    const onScroll = () => {
      const span = node.scrollHeight - node.clientHeight;
      if (span <= 0) return;
      remember(node.scrollTop / span);
    };
    node.addEventListener("scroll", onScroll, { passive: true });
    return () => node.removeEventListener("scroll", onScroll);
  }, [initialPosition, slug, signedIn]);

  function remember(next: number) {
    const clamped = Math.min(1, Math.max(0, next));
    setPosition(clamped);
    const key = `ls-read:${slug}`;
    try {
      window.localStorage.setItem(key, String(clamped));
    } catch {
      /* private mode */
    }
    if (!signedIn) return;
    void fetch("/api/library/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, position: clamped }),
    }).then((response) => {
      if (!response.ok) setNote(t(locale, "reader.save"));
    });
  }

  function chosenVoice(): SpeechSynthesisVoice | undefined {
    return window.speechSynthesis?.getVoices().find((voice) => voice.voiceURI === voiceUri);
  }

  function speak() {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const start = Math.min(paragraphs.length - 1, Math.floor(position * paragraphs.length));
    const chunk = paragraphs.slice(start, start + 3).join("\n\n").slice(0, 1500);
    const utterance = new SpeechSynthesisUtterance(chunk);
    utterance.lang = lang;
    const voice = chosenVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function pause() {
    window.speechSynthesis?.pause();
    setSpeaking(false);
  }

  function stop() {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }

  const controls = useRef({ speak, pause, stop });
  controls.current = { speak, pause, stop };

  const registerReader = player?.registerReader;
  useEffect(() => {
    if (!registerReader) return;
    return registerReader({
      slug,
      speak: () => controls.current.speak(),
      pause: () => controls.current.pause(),
      stop: () => controls.current.stop(),
    });
  }, [registerReader, slug]);

  async function hall() {
    const start = Math.min(paragraphs.length - 1, Math.floor(position * paragraphs.length));
    const chunk = paragraphs.slice(start, start + 2).join("\n\n").slice(0, 1500);
    const response = await fetch("/api/library/narrate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: chunk, lang }),
    });
    if (!response.ok) {
      setNote(t(locale, "reader.browser"));
      speak();
      return;
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.onended = () => URL.revokeObjectURL(url);
    await audio.play();
  }

  const langs = Array.from(new Set(voices.map((voice) => voice.lang))).sort();
  const filtered = voices.filter((voice) => !lang || voice.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));

  return (
    <div className="ls-reader">
      <div className="ls-reader-meta">
        <label>
          {t(locale, "reader.progress")}
          <Progress value={Math.round(position * 100)} aria-label={t(locale, "reader.progress")} className="ls-reader-progress" indicatorClassName="ls-reader-progress-bar" />
        </label>
        <p>{Math.round(position * 100)}%</p>
      </div>
      <div ref={scrollRef}>
        <ScrollArea className="ls-reader-scroll">
          <article className="ls-reader-page" aria-label={title}>
            {paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "ls-dropcap" : undefined}>
                {paragraph}
              </p>
            ))}
          </article>
        </ScrollArea>
      </div>
      <div className="ls-reader-bar">
        <div className="ls-actions">
          <button className="ls-btn" type="button" onClick={speaking ? pause : speak}>
            {speaking ? t(locale, "reader.pause") : t(locale, "reader.play")}
          </button>
          <button className="ls-btn ls-btn-ghost" type="button" onClick={stop}>
            {t(locale, "reader.stop")}
          </button>
          {hallVoice ? (
            <button className="ls-btn ls-btn-ghost" type="button" onClick={() => void hall()}>
              {t(locale, "reader.hallVoice")}
            </button>
          ) : null}
        </div>
        <label>
          {t(locale, "reader.language")}
          <select value={lang} onChange={(event) => setLang(event.target.value)}>
            <option value="en-US">English</option>
            <option value="es-ES">Español</option>
            <option value="hi-IN">हिन्दी</option>
            {langs
              .filter((code) => !["en-US", "es-ES", "hi-IN"].includes(code))
              .map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
          </select>
        </label>
        <label>
          {t(locale, "reader.voice")}
          <select value={voiceUri} onChange={(event) => setVoiceUri(event.target.value)}>
            <option value="">{t(locale, "reader.browser")}</option>
            {(filtered.length ? filtered : voices).map((voice) => (
              <option key={voice.uri} value={voice.uri}>
                {voice.name} ({voice.lang})
              </option>
            ))}
          </select>
        </label>
        <p className="ls-note">{note}</p>
        {sourceUrl ? (
          <p className="ls-note">
            {t(locale, "reader.source")}: <a href={sourceUrl}>{sourceUrl}</a>
          </p>
        ) : null}
      </div>
    </div>
  );
}
