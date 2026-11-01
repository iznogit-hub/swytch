"use client";

import Link from "next/link";
import { ComicReader, type ReaderItem } from "./reader";
import { Balloon, Caption, Panel, Stamp } from "./pieces";
import { Ink } from "./ink";

const items: ReaderItem[] = [
  {
    id: "splash",
    span: "splash",
    panel: (
      <article className="cb-panel cb-panel-splash">
        <div className="cb-panel-art">
          <Ink scene="tomb" label="The tomb of the house, marked with the publisher crest." />
        </div>
        <p className="cb-kicker">House · Issue no. 0</p>
        <h2 className="cb-issue-title">The House</h2>
        <Caption>A finished book. A closed door. Open a panel.</Caption>
      </article>
    ),
  },
  {
    id: "vanishing",
    span: "panel",
    panel: (
      <Panel
        no="1"
        title="The Vanishing Manuscript"
        scene="author"
        artLabel="An author alone at a desk with a finished book."
        reveal={<Caption>The house keeps that list, and the name on the spine stays the author&apos;s.</Caption>}
      >
        <Balloon>Three years. Ninety thousand words. Someone has to hear it.</Balloon>
      </Panel>
    ),
  },
  {
    id: "toll",
    span: "panel",
    panel: (
      <Panel
        no="2"
        title="The 70% Tollbooth"
        scene="toll"
        artLabel="A tollbooth on the road out of a printing house."
        reveal={<Caption>A founding seat buys the launch desk. It does not buy the book, the list, or the name.</Caption>}
      >
        <Caption>The house that prints your book keeps the lion&apos;s share.</Caption>
      </Panel>
    ),
  },
  {
    id: "ghost",
    span: "panel",
    panel: (
      <Panel
        no="3"
        title="Ghost-Town Newsletter"
        scene="letters"
        artLabel="Unopened letters in an empty room."
        reveal={<Caption>Letters leave only after a reader confirms. An empty town is not a list.</Caption>}
      >
        <Balloon tone="yellow">I sent letters. Nobody came.</Balloon>
      </Panel>
    ),
  },
  {
    id: "slush",
    span: "panel",
    panel: (
      <Panel
        no="4"
        title="Slush-Pile Fugitive"
        scene="slush"
        artLabel="A manuscript buried under unread pages."
        reveal={<Caption>The house puts the book where a reader who asked can open it.</Caption>}
      >
        <Caption>Manuscript buried under unread pages.</Caption>
      </Panel>
    ),
  },
  {
    id: "treadmill",
    span: "panel",
    panel: (
      <Panel
        no="5"
        title="Burnout Treadmill"
        scene="treadmill"
        artLabel="An author running ads, posts, and emails alone."
        reveal={<Caption>The house keeps the letters, the delivery, and the launch. You approve the voice, then you go back to the page.</Caption>}
      >
        <p className="cb-sfx">AGAIN</p>
        <Caption>Author running ads, posts, and emails alone.</Caption>
      </Panel>
    ),
  },
  {
    id: "crown",
    span: "panel",
    panel: (
      <Panel
        no="6"
        title="Counterfeit Crown"
        scene="crown"
        artLabel="A cracked crown with a price tag."
        reveal={<Caption>A seat is work with your name on it. Reviews are never bought.</Caption>}
      >
        <Caption>Crowns you can buy are not crowns.</Caption>
      </Panel>
    ),
  },
  {
    id: "answers",
    span: "splash",
    panel: (
      <Panel
        no="7"
        title="The House Answers"
        scene="tomb"
        artLabel="The tomb and the red N crest."
        span="splash"
        reveal={<Caption>You keep the list. The house does not rent it.</Caption>}
      >
        <Caption>loyalties.space keeps the list, the letters, the launch — and the author&apos;s name on the spine.</Caption>
      </Panel>
    ),
  },
  {
    id: "doors",
    span: "splash",
    panel: (
      <article className="cb-panel cb-panel-splash">
        <div className="cb-panel-art">
          <Ink scene="doors" label="Two doors." />
          <span className="cb-panel-no">8</span>
        </div>
        <h3 className="cb-panel-title">Two doors</h3>
        <Caption>Every card is a door.</Caption>
        <div className="cb-doors">
          <Link className="cb-door" href="/netherfiend">
            <Stamp tone="free">Free</Stamp>
            Free book
          </Link>
          <Link className="cb-door" href="/modules">
            <Stamp tone="founding">Modules</Stamp>
            Author modules
          </Link>
        </div>
      </article>
    ),
  },
];

export function HouseIssue() {
  return (
    <ComicReader
      kicker="Issue no. 0"
      title="The House"
      lede="Eight panels. Tap a panel and the house answers."
      items={items}
    />
  );
}
