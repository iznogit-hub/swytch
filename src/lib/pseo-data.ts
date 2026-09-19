export interface ProgrammaticPageNode {
  slugPrimary: string;
  namePrimary: string;
  slugSecondary: string;
  nameSecondary: string;
  themeModifier: string;
  seoTitle: string;
  metaDescription: string;
  generatedBodyContent: string;
  relatedCombinations: string[];
}

export async function getPseoDataset(): Promise<ProgrammaticPageNode[]> {
  // In a production environment with 10k+ pages, this would fetch from PostgreSQL/Supabase.
  // We mock 15 high-quality Tarot combinations as requested to test the pipeline.

  return [
    {
      slugPrimary: "the-fool",
      namePrimary: "The Fool",
      slugSecondary: "the-magician",
      nameSecondary: "The Magician",
      themeModifier: "New Beginnings and Manifestation",
      seoTitle: "The Fool & The Magician Tarot Combination Meaning",
      metaDescription: "Discover what happens when The Fool meets The Magician in a tarot reading. Learn about limitless potential, action, and manifesting your goals.",
      generatedBodyContent: "When The Fool and The Magician appear together, it signals a powerful surge of raw potential meeting focused willpower. The Fool brings the blank slate—the willingness to leap into the unknown without fear. The Magician takes that unshaped energy and molds it into reality through skill and intention. This is the ultimate 'manifestation' combination. If you are starting a new project, the universe is giving you a green light.",
      relatedCombinations: ["the-fool-and-the-empress", "the-magician-and-the-high-priestess", "the-fool-and-the-chariot"]
    },
    {
      slugPrimary: "the-high-priestess",
      namePrimary: "The High Priestess",
      slugSecondary: "the-moon",
      nameSecondary: "The Moon",
      themeModifier: "Deep Intuition and Secrets",
      seoTitle: "The High Priestess & The Moon Tarot Combination",
      metaDescription: "Unveil the mystery of The High Priestess and The Moon tarot combination. Explore themes of hidden knowledge, intuition, and navigating illusions.",
      generatedBodyContent: "This combination plunges you into the depths of the subconscious. The High Priestess holds the secrets of the universe, while The Moon illuminates the path through the shadowy realms of illusion and fear. Together, they demand that you trust your intuition above all else. Things are not as they seem on the surface. Pay attention to your dreams, synchronicities, and gut feelings.",
      relatedCombinations: ["the-high-priestess-and-the-hermit", "the-moon-and-the-star", "the-high-priestess-and-the-empress"]
    },
    {
      slugPrimary: "the-emperor",
      namePrimary: "The Emperor",
      slugSecondary: "the-hierophant",
      nameSecondary: "The Hierophant",
      themeModifier: "Structure, Tradition, and Authority",
      seoTitle: "The Emperor & The Hierophant Tarot Card Meaning",
      metaDescription: "Learn the meaning of The Emperor and The Hierophant tarot combination. Understand how structure, tradition, and authority play out in your reading.",
      generatedBodyContent: "A formidable pairing of societal pillars. The Emperor rules the material world through order, logic, and boundaries. The Hierophant governs the spiritual or educational realms through established traditions and belief systems. When these two cards cross paths, the focus is strictly on playing by the rules, establishing firm foundations, and respecting authority.",
      relatedCombinations: ["the-emperor-and-justice", "the-hierophant-and-the-empress", "the-emperor-and-the-tower"]
    },
    {
      slugPrimary: "the-lovers",
      namePrimary: "The Lovers",
      slugSecondary: "two-of-cups",
      nameSecondary: "Two of Cups",
      themeModifier: "Soulmates and True Connection",
      seoTitle: "The Lovers & Two of Cups Tarot Combination Explained",
      metaDescription: "The ultimate love pairing: The Lovers and Two of Cups. Discover the deep meaning of soulmate connections, mutual attraction, and perfect harmony.",
      generatedBodyContent: "This is perhaps the most auspicious combination for romantic inquiries. The Lovers represent a deeply aligned, divinely guided choice and union. The Two of Cups reflects the emotional reciprocity, mutual attraction, and harmony in the earthly realm. Together, they signify a soulmate connection, a balanced partnership, and a relationship built on profound mutual respect and love.",
      relatedCombinations: ["the-lovers-and-the-devil", "two-of-cups-and-the-sun", "the-lovers-and-the-empress"]
    },
    {
      slugPrimary: "the-tower",
      namePrimary: "The Tower",
      slugSecondary: "death",
      nameSecondary: "Death",
      themeModifier: "Sudden Upheaval and Total Transformation",
      seoTitle: "The Tower & Death Tarot Combination Meaning",
      metaDescription: "Don't panic! Explore the powerful transformative meaning behind The Tower and Death tarot combination. Learn how sudden change leads to rebirth.",
      generatedBodyContent: "While this combination often induces fear, it is the universe's ultimate clearing mechanism. The Tower dismantles false foundations and beliefs through sudden, unavoidable upheaval. Death sweeps away the debris, ensuring the old cycle is permanently closed. This is not about physical harm, but a profound, albeit disruptive, ego death and life reset. Surrender to the change.",
      relatedCombinations: ["the-tower-and-the-devil", "death-and-judgment", "the-tower-and-the-star"]
    },
    {
      slugPrimary: "the-star",
      namePrimary: "The Star",
      slugSecondary: "the-sun",
      nameSecondary: "The Sun",
      themeModifier: "Healing, Joy, and Ultimate Success",
      seoTitle: "The Star & The Sun Tarot Combination Explained",
      metaDescription: "Radiant joy and deep healing await with The Star and The Sun tarot combination. Understand how hope and vitality align to bring you success.",
      generatedBodyContent: "After the storm comes the clearest, brightest sky. The Star brings profound healing, spiritual guidance, and renewed hope. The Sun amplifies this energy with pure joy, vitality, and guaranteed success. This combination indicates that you are exactly where you are supposed to be. Expect blessings, public recognition, and a deep sense of inner peace.",
      relatedCombinations: ["the-star-and-the-moon", "the-sun-and-the-world", "the-star-and-temperance"]
    },
    {
      slugPrimary: "the-hermit",
      namePrimary: "The Hermit",
      slugSecondary: "four-of-swords",
      nameSecondary: "Four of Swords",
      themeModifier: "Deep Rest and Introspection",
      seoTitle: "The Hermit & Four of Swords Tarot Card Meaning",
      metaDescription: "Discover the message of rest and reflection in The Hermit and Four of Swords combination. Learn why stepping back is your best move right now.",
      generatedBodyContent: "The universe is shouting at you to stop. The Hermit requires a period of solitary introspection and soul-searching. The Four of Swords demands physical and mental rest after a period of stress. This combination indicates that the answers you seek cannot be found in the noise of the external world. Withdraw, meditate, and recharge.",
      relatedCombinations: ["the-hermit-and-the-moon", "four-of-swords-and-the-hanged-man", "the-hermit-and-the-high-priestess"]
    },
    {
      slugPrimary: "the-chariot",
      namePrimary: "The Chariot",
      slugSecondary: "eight-of-wands",
      nameSecondary: "Eight of Wands",
      themeModifier: "Rapid Forward Movement",
      seoTitle: "The Chariot & Eight of Wands Tarot Combination",
      metaDescription: "Buckle up! The Chariot and Eight of Wands signify unstoppable momentum. Learn how to navigate fast-paced changes and guaranteed victory.",
      generatedBodyContent: "Momentum is building, and things are about to move at breakneck speed. The Chariot provides the willpower and focus needed to overcome obstacles and claim victory. The Eight of Wands accelerates the timeline, indicating rapid communication, travel, or sudden developments. Stay focused and hold the reins tightly; you are on the fast track to success.",
      relatedCombinations: ["the-chariot-and-the-emperor", "eight-of-wands-and-the-wheel-of-fortune", "the-chariot-and-the-sun"]
    },
    {
      slugPrimary: "justice",
      namePrimary: "Justice",
      slugSecondary: "judgment",
      nameSecondary: "Judgment",
      themeModifier: "Karmic Balance and Final Decisions",
      seoTitle: "Justice & Judgment Tarot Card Combination Explained",
      metaDescription: "Explore the heavy karmic weight of Justice and Judgment. Learn how past actions manifest into present reality and life-altering decisions.",
      generatedBodyContent: "This is a heavy, karmic combination. Justice represents cause and effect, legal matters, and objective truth. Judgment represents an awakening, a calling, and the final reckoning of past actions. Together, they indicate that a major, irreversible decision is being made. You are reaping exactly what you have sown. If you have acted with integrity, the outcome will be immensely favorable.",
      relatedCombinations: ["justice-and-the-emperor", "judgment-and-the-world", "justice-and-the-high-priestess"]
    },
    {
      slugPrimary: "the-devil",
      namePrimary: "The Devil",
      slugSecondary: "nine-of-swords",
      nameSecondary: "Nine of Swords",
      themeModifier: "Anxiety, Addiction, and Mental Prisons",
      seoTitle: "The Devil & Nine of Swords Tarot Combination",
      metaDescription: "Facing shadows: The Devil and Nine of Swords. Understand the meaning of toxic attachments, deep anxiety, and how to break free from fear.",
      generatedBodyContent: "This combination paints a picture of a profound mental and spiritual trap. The Devil represents toxic attachments, addictions, or limiting beliefs. The Nine of Swords represents the anxiety, sleepless nights, and despair that result from these attachments. The crucial lesson here is that the chains are an illusion. You hold the key to your own mental prison.",
      relatedCombinations: ["the-devil-and-the-tower", "nine-of-swords-and-the-moon", "the-devil-and-the-lovers"]
    },
    {
      slugPrimary: "the-world",
      namePrimary: "The World",
      slugSecondary: "ten-of-pentacles",
      nameSecondary: "Ten of Pentacles",
      themeModifier: "Ultimate Completion and Lasting Legacy",
      seoTitle: "The World & Ten of Pentacles Tarot Combination",
      metaDescription: "Achieve lasting success with The World and Ten of Pentacles. Learn about the completion of major cycles and building generational wealth.",
      generatedBodyContent: "The absolute pinnacle of earthly and spiritual success. The World signifies the successful completion of a major life cycle and the feeling of wholeness. The Ten of Pentacles grounds this success into the material world, representing generational wealth, family security, and lasting legacy. You have reached the summit.",
      relatedCombinations: ["the-world-and-the-sun", "ten-of-pentacles-and-the-empress", "the-world-and-judgment"]
    },
    {
      slugPrimary: "the-empress",
      namePrimary: "The Empress",
      slugSecondary: "three-of-cups",
      nameSecondary: "Three of Cups",
      themeModifier: "Abundance, Creativity, and Celebration",
      seoTitle: "The Empress & Three of Cups Tarot Combination",
      metaDescription: "Celebrate life with The Empress and Three of Cups. Uncover the deep meaning of fertility, creative abundance, and joyous social connections.",
      generatedBodyContent: "A joyous celebration of life's bounties. The Empress represents fertility, nurturing, and boundless creative abundance. The Three of Cups represents friendship, social celebrations, and shared joy. This combination often predicts a birth, a wedding, a successful creative launch, or simply a period of deep happiness surrounded by loved ones.",
      relatedCombinations: ["the-empress-and-the-lovers", "three-of-cups-and-the-sun", "the-empress-and-the-high-priestess"]
    },
    {
      slugPrimary: "temperance",
      namePrimary: "Temperance",
      slugSecondary: "two-of-pentacles",
      nameSecondary: "Two of Pentacles",
      themeModifier: "Finding Balance in Chaos",
      seoTitle: "Temperance & Two of Pentacles Tarot Combination",
      metaDescription: "Mastering the juggle: Temperance and Two of Pentacles. Learn how to maintain internal peace while balancing external responsibilities.",
      generatedBodyContent: "This pairing is a masterclass in adaptation. The Two of Pentacles shows a juggling act of finances, time, or responsibilities. Temperance steps in as the guiding force, offering the alchemy of patience, moderation, and internal balance. Together, they suggest that while your external circumstances are demanding, you have the spiritual composure to handle it gracefully.",
      relatedCombinations: ["temperance-and-the-star", "two-of-pentacles-and-the-magician", "temperance-and-justice"]
    },
    {
      slugPrimary: "the-wheel-of-fortune",
      namePrimary: "The Wheel of Fortune",
      slugSecondary: "six-of-wands",
      nameSecondary: "Six of Wands",
      themeModifier: "Favorable Shifts and Public Victory",
      seoTitle: "Wheel of Fortune & Six of Wands Tarot Card Meaning",
      metaDescription: "Luck is on your side! Discover the meaning of The Wheel of Fortune and Six of Wands, pointing to a sudden turn of events leading to public victory.",
      generatedBodyContent: "The tides of fate are turning entirely in your favor. The Wheel of Fortune indicates a destined shift in circumstances, a stroke of luck, or a changing cycle. The Six of Wands assures that this shift leads directly to public recognition, victory, and success. Whatever gamble you are taking, the universe is rigging the odds in your favor.",
      relatedCombinations: ["the-wheel-of-fortune-and-the-chariot", "six-of-wands-and-the-sun", "the-wheel-of-fortune-and-the-fool"]
    },
    {
      slugPrimary: "the-hanged-man",
      namePrimary: "The Hanged Man",
      slugSecondary: "eight-of-swords",
      nameSecondary: "Eight of Swords",
      themeModifier: "Forced Perspective and Mental Blocks",
      seoTitle: "The Hanged Man & Eight of Swords Tarot Combination",
      metaDescription: "Feeling stuck? Explore The Hanged Man and Eight of Swords combination. Learn how surrendering control and shifting perspective can set you free.",
      generatedBodyContent: "You are currently immobilized, but the source of the restriction is dual-natured. The Eight of Swords indicates you feel trapped by your own thoughts, fears, and perceived limitations. The Hanged Man reveals the solution: surrender. Stop struggling against the bindings. You must radically shift your perspective and let go of control in order to see the way out.",
      relatedCombinations: ["the-hanged-man-and-death", "eight-of-swords-and-the-devil", "the-hanged-man-and-the-hermit"]
    }
  ];
}
