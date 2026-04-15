export type NodeId = string;

export interface Option {
  text: string;
  next: NodeId;
}

export interface TreeNode {
  text: string;
  options: Option[];
  example?: string;
}

export interface Result {
  title: string;
  class: string;
  desc: string;
}

export interface Tip {
  icon: string;
  type: "recht" | "support" | "action";
  typeBadge: string;
  title: string;
  text: string;
  bullets?: string[];
}

export const treeNodes: Record<string, TreeNode> = {
  // --- ALLGEMEINER EINSTIEG ---
  g2: {
    text: "Wurdest du in einer vergleichbaren Situation schlechter behandelt als andere?",
    options: [
      { text: "Ja", next: "g3" },
      { text: "Nein", next: "g2a" },
      { text: "Unsicher", next: "g2b" },
    ],
  },
  g2a: {
    text: "Gab es trotzdem ein Gefühl von Benachteiligung oder Ausschluss?",
    options: [
      { text: "Ja", next: "g3" },
      { text: "Nein", next: "res_A" },
    ],
  },
  g2b: {
    text: "Gab es Unterschiede in der Behandlung, die dir ungewöhnlich vorkamen?",
    options: [
      { text: "Ja", next: "g3" },
      { text: "Nein", next: "res_A" },
    ],
  },
  g3: {
    text: "Hatte die Behandlung mit einem persönlichen Merkmal zu tun? (z. B. Herkunft, Aussehen, Einkommen)",
    options: [
      { text: "Ja", next: "g4" },
      { text: "Nein", next: "g3a" },
      { text: "Unsicher", next: "g4" },
    ],
  },
  g3a: {
    text: "Könnte es strukturelle Gründe geben (z. B. Regeln, Zugang, Voraussetzungen)?",
    options: [
      { text: "Ja", next: "CAT_START" },
      { text: "Nein", next: "res_A" },
    ],
  },
  g4: {
    text: "Hat dich die Situation benachteiligt oder verletzt?",
    options: [
      { text: "Ja", next: "CAT_START" },
      { text: "Nein", next: "res_B" },
    ],
  },

  // --- KLASSISMUS BAUM (k) ---
  klassismus_start: {
    text: "Geht es um Geld, soziale Herkunft oder Status?",
    options: [
      { text: "Ja", next: "k2" },
      { text: "Nein, falsche Kategorie", next: "start" },
    ],
  },
  k2: {
    text: "Wurdest du wegen deiner finanziellen Situation anders behandelt?",
    options: [
      { text: "Ja", next: "k3" },
      { text: "Nein", next: "k2a" },
      { text: "Unsicher", next: "k3" },
    ],
  },
  k2a: {
    text: "Wurdest du wegen Auftreten, Kleidung oder Sprache bewertet?",
    options: [
      { text: "Ja", next: "k3" },
      { text: "Nein", next: "k4" },
    ],
  },
  k3: {
    text: "Gab es abwertende Aussagen oder Verhalten dir gegenüber?",
    options: [
      { text: "Ja", next: "k5" },
      { text: "Nein", next: "k4" },
    ],
  },
  k4: {
    text: "Hattest du weniger Zugang zu wichtigen Dingen (z. B. Bildung, Job)?",
    options: [
      { text: "Ja", next: "k5" },
      { text: "Nein", next: "k4a" },
    ],
  },
  k4a: {
    text: "Musstest du mehr leisten als andere für die gleiche Chance?",
    options: [
      { text: "Ja", next: "k5" },
      { text: "Nein", next: "res_C" },
    ],
  },
  k5: {
    text: "Ist das mehrfach passiert oder hatte es größere Folgen?",
    options: [
      { text: "Ja, schwerwiegend / Muster", next: "res_D" },
      { text: "Nein, eher punktuell / einmalig", next: "res_E" },
    ],
  },

  // --- RASSISMUS BAUM (r) ---
  rassismus_start: {
    text: "Geht es in deiner Situation um Herkunft, Hautfarbe, Sprache, Namen oder zugeschriebene kulturelle Merkmale?",
    options: [
      { text: "Ja", next: "r2" },
      { text: "Nein, falsche Kategorie", next: "start" },
    ],
  },
  r2: {
    text: "Wurdest du aufgrund dieser Merkmale anders behandelt als andere?",
    options: [
      { text: "Ja", next: "r3" },
      { text: "Nein", next: "r2a" },
      { text: "Unsicher", next: "r3" },
    ],
  },
  r2a: {
    text: "Gab es Situationen, in denen dir Vorurteile oder Stereotype begegnet sind? (z. B. Annahmen über Verhalten, Fähigkeiten, Herkunft)",
    example: "z. B. „Du sprichst aber gut Deutsch“, obwohl du hier geboren bist",
    options: [
      { text: "Ja", next: "r3" },
      { text: "Nein", next: "r4" },
    ],
  },
  r3: {
    text: "Gab es abwertende Aussagen, Witze oder Kommentare über dich oder eine Gruppe, der du zugeordnet wirst?",
    options: [
      { text: "Ja", next: "r5" },
      { text: "Nein", next: "r4" },
    ],
  },
  r4: {
    text: "Hattest du weniger Zugang zu Chancen oder Ressourcen? (z. B. Job, Wohnung, Bildung, Dienstleistungen)",
    example: "z. B. Absagen bei gleicher Qualifikation",
    options: [
      { text: "Ja", next: "r5" },
      { text: "Nein", next: "r4a" },
    ],
  },
  r4a: {
    text: "Wurdest du strenger beurteilt oder häufiger kontrolliert als andere?",
    options: [
      { text: "Ja", next: "r5" },
      { text: "Nein", next: "res_C" },
    ],
  },
  r5: {
    text: "Hat dich die Situation benachteiligt, verletzt oder ausgeschlossen?",
    options: [
      { text: "Ja", next: "r6" },
      { text: "Nein", next: "res_B" },
    ],
  },
  r6: {
    text: "Ist das mehrfach passiert oder hatte es größere Folgen? (z. B. Ablehnung, Stress, Angst, Jobverlust)",
    options: [
      { text: "Ja, tiefgreifend / Muster", next: "res_D" },
      { text: "Nein, punktuell", next: "res_E" },
    ],
  },

  // --- SEXISMUS / PATRIARCHAT BAUM (s) ---
  sexismus_start: {
    text: "Geht es um dein Geschlecht, Geschlechterrollen oder Sexismus?",
    options: [
      { text: "Ja", next: "s2" },
      { text: "Nein, falsche Kategorie", next: "start" },
    ],
  },
  s2: {
    text: "Wurden deine Grenzen überschritten, z.B. durch unangebrachte Kommentare, Catcalling oder ungefragte Berührungen?",
    options: [
      { text: "Ja", next: "s5" },
      { text: "Nein", next: "s2a" },
    ],
  },
  s2a: {
    text: "Wurdest du auf dein Aussehen, deinen Körper oder familiäre Pflichten (z.B. Care-Arbeit) reduziert?",
    options: [
      { text: "Ja", next: "s3" },
      { text: "Nein", next: "s4" },
    ],
  },
  s3: {
    text: "Wurde dir Kompetenz abgesprochen, wurdest du unterbrochen (Manterrupting) oder wurde dir etwas herablassend erklärt (Mansplaining)?",
    options: [
      { text: "Ja", next: "s5" },
      { text: "Nein", next: "s4" },
    ],
  },
  s4: {
    text: "Wurdest du bei Finanzen, Jobchancen, Beförderungen oder Führungspositionen übergangen?",
    options: [
      { text: "Ja", next: "s5" },
      { text: "Nein", next: "s4a" },
    ],
  },
  s4a: {
    text: "Haben männliche Personen (oder cis-Männer) für die exakt gleiche Leistung mehr Anerkennung oder Geld bekommen?",
    options: [
      { text: "Ja", next: "s5" },
      { text: "Nein", next: "res_C" },
    ],
  },
  s5: {
    text: "Ist das Verhalten strukturell in deinem Umfeld verankert oder hatte es konkrete Folgen (z.B. Karriere-Nachteil, Angst)?",
    options: [
      { text: "Ja, strukturell / große Folgen", next: "res_D" },
      { text: "Nein, punktuell / Mikroaggression", next: "res_E" },
    ],
  },

  // --- ABLEISMUS BAUM (a) ---
  ableismus_start: {
    text: "Geht es um eine (sichtbare oder unsichtbare) Behinderung, chronische Krankheit oder Neurodivergenz?",
    options: [
      { text: "Ja", next: "a2" },
      { text: "Nein", next: "start" },
    ],
  },
  a2: {
    text: "Wurden dir notwendige Anpassungen (Nachteilsausgleiche, Rampen, Pausen, Homeoffice) verweigert?",
    options: [
      { text: "Ja", next: "a5" },
      { text: "Nein", next: "a2a" },
    ],
  },
  a2a: {
    text: "Wurden deine Fähigkeiten unterschätzt oder wurde dir mit ungefragtem Mitleid/medizinischen Tipps begegnet?",
    options: [
      { text: "Ja", next: "a3" },
      { text: "Nein", next: "a4" },
    ],
  },
  a3: {
    text: "Wurdest du wegen deiner Gesundheit bei Einstellungen, Wohnungsvergabe oder Bildung benachteiligt?",
    options: [
      { text: "Ja", next: "a5" },
      { text: "Nein", next: "a4" },
    ],
  },
  a4: {
    text: "Wurdest du von Aktivitäten ausgeschlossen, weil der Zugang nicht barrierefrei war?",
    options: [
      { text: "Ja", next: "a5" },
      { text: "Nein", next: "res_C" },
    ],
  },
  a5: {
    text: "Hat dies deinen Lebensalltag massiv eingeschränkt oder passiert dies systematisch?",
    options: [
      { text: "Ja, massive Einschränkung", next: "res_D" },
      { text: "Nein, punktuell", next: "res_E" },
    ],
  },

  // --- QUEERFEINDLICHKEIT BAUM (q) ---
  queer_start: {
    text: "Geht es um deine sexuelle Orientierung oder geschlechtliche Identität (z.B. trans*, nicht-binär, schwul, lesbisch)?",
    options: [
      { text: "Ja", next: "q2" },
      { text: "Nein", next: "start" },
    ],
  },
  q2: {
    text: "Wurdest du absichtlich falsch gegendert (Misgendering) oder mit deinem abgelegten Namen (Deadnaming) angesprochen?",
    options: [
      { text: "Ja", next: "q5" },
      { text: "Nein", next: "q2a" },
    ],
  },
  q2a: {
    text: "Wurden dir unangemessene, intime Fragen zu deinem Körper, deiner Transition oder deinen Beziehungen gestellt?",
    options: [
      { text: "Ja", next: "q3" },
      { text: "Nein", next: "q4" },
    ],
  },
  q3: {
    text: "Wurdest du wegen deiner Identität bedroht, beleidigt oder herabgewürdigt?",
    options: [
      { text: "Ja", next: "q5" },
      { text: "Nein", next: "q4" },
    ],
  },
  q4: {
    text: "Wurde dir etwas verweigert (z.B. ärztliche Behandlung, Blutspende, gemeinsame Wohnung als Paar)?",
    options: [
      { text: "Ja", next: "q5" },
      { text: "Nein", next: "res_C" },
    ],
  },
  q5: {
    text: "Gibt es ein wiederkehrendes Muster der Ausgrenzung oder fühlst du dich dadurch gezwungen, deine Identität zu verstecken?",
    options: [
      { text: "Ja, strukturell / unsicher", next: "res_D" },
      { text: "Nein, punktuell", next: "res_E" },
    ],
  },
};

export const results: Record<string, Result> = {
  res_A: {
    title: "Wahrscheinlich keine gezielte Diskriminierung",
    class: "bg-gray-200",
    desc: "Aus deinen Antworten lässt sich keine klare, strukturelle Diskriminierung ableiten. Möglicherweise handelte es sich um ein Missverständnis, schlechte Kommunikation oder persönliche Antipathie.",
  },
  res_B: {
    title: "Mögliche Ungleichbehandlung",
    class: "bg-emerald-100",
    desc: "Du wurdest benachteiligt, aber es fehlt (noch) der klare Bezug zu einem diskriminierenden Grund. Die Situation war ungerecht, lässt sich rechtlich aber schwer als Diskriminierung fassen.",
  },
  res_C: {
    title: "Schwache / Unklare Hinweise auf Diskriminierung",
    class: "bg-amber-100",
    desc: "Es gibt Hinweise darauf, dass Vorurteile eine Rolle gespielt haben könnten. Die Lage ist komplex, aber dein Störgefühl ist berechtigt.",
  },
  res_E: {
    title: "Leichte / Punktuelle Diskriminierung",
    class: "bg-yellow-200",
    desc: "Deine Antworten deuten auf Mikroaggressionen oder punktuelle Diskriminierung hin. Das sind alltägliche, oft 'kleine' Übergriffe, die in der Summe extrem verletzend sind und nicht toleriert werden müssen.",
  },
  res_D: {
    title: "Mittlere bis Schwere Diskriminierung",
    class: "bg-red-200",
    desc: "Deine Antworten weisen auf systematische, strukturelle Diskriminierung oder massive Grenzverletzungen hin. Dir wurden nachweislich Rechte, Zugänge oder Würde verwehrt.",
  },
};

export function getDetailedTips(category: string | null, resultId: string, perspective: "self" | "other"): Tip[] {
  const tips: Tip[] = [];

  // ALLGEMEINE TIPPS (Immer relevant)
  if (perspective === "self") {
    tips.push({
      icon: "🫁",
      type: "support",
      typeBadge: "Self-Care",
      title: "Durchatmen & Selbstfürsorge",
      text: "Diskriminierungserfahrungen sind stressig und verletzend. Nimm dir Zeit, das Erlebte zu verarbeiten. Du bist nicht schuld an dem, was passiert ist.",
      bullets: [
        "Sprich mit Menschen, denen du vertraust.",
        "Gönn dir Ruhe und tu Dinge, die dir Kraft geben.",
      ],
    });
  } else {
    tips.push({
      icon: "🤝",
      type: "action",
      typeBadge: "Allyship",
      title: "Solidarisch handeln",
      text: "Es ist wichtig, dass Betroffene nicht alleine gelassen werden. Dein Eingreifen kann einen großen Unterschied machen.",
      bullets: [
        "Frag die betroffene Person, was sie jetzt braucht (z.B. 'Soll ich etwas sagen?' oder 'Wollen wir gehen?').",
        "Positioniere dich klar gegen die diskriminierende Person, ohne der betroffenen Person die Handlungsmacht zu nehmen.",
        "Biete an, als Zeug*in zur Verfügung zu stehen.",
      ],
    });
  }

  // 1. ALLGEMEINER TIPP FÜR ERGEBNISSE A, B, C (Unklar/Leicht)
  if (["res_A", "res_B", "res_C"].includes(resultId)) {
    if (perspective === "self") {
      tips.push({
        icon: "🗣️",
        type: "support",
        typeBadge: "Kommunikation",
        title: "Gefühle validieren & Grenzen setzen",
        text: "Auch wenn es juristisch vielleicht nicht als Diskriminierung gilt: Dein Unwohlsein ist berechtigt. Du darfst in Zukunft klare Grenzen setzen.",
        bullets: [
          "Sende 'Ich-Botschaften': 'Ich empfinde diese Aussage als unfair.'",
          "Fordere Transparenz ein: 'Können Sie mir die genauen Kriterien für diese Entscheidung erklären?'",
        ],
      });
    } else {
      tips.push({
        icon: "👂",
        type: "support",
        typeBadge: "Zuhören",
        title: "Erfahrungen ernst nehmen",
        text: "Auch wenn die Situation unklar war, ist das Störgefühl der betroffenen Person real.",
        bullets: [
          "Hör zu, ohne die Situation sofort zu relativieren ('Vielleicht war es nicht so gemeint').",
          "Bestätige die Wahrnehmung der Person.",
        ],
      });
    }
  }

  // 2. DOKUMENTATION FÜR E & D (Muster / Schwere Fälle)
  if (["res_E", "res_D"].includes(resultId)) {
    tips.push({
      icon: "📝",
      type: "action",
      typeBadge: "Vorbereitung",
      title: "Gedächtnisprotokoll anlegen",
      text: perspective === "self" 
        ? "Wenn Vorfälle systematisch sind, ist Dokumentation deine stärkste Waffe. Mache Notizen, solange die Erinnerung frisch ist."
        : "Hilf der betroffenen Person bei der Dokumentation. Deine Notizen als Zeug*in sind sehr wertvoll.",
      bullets: [
        "Wer, wann, wo, genauer Wortlaut.",
        perspective === "self" ? "Gab es Zeug*innen? Sprich sie direkt im Anschluss an ('Hast du das auch gerade so gehört?')." : "Notiere deine eigenen Beobachtungen objektiv.",
        "Speichere E-Mails oder Chatverläufe lokal ab.",
      ],
    });
  }

  // 3. KATEGORIESPEZIFISCH: KLASSISMUS
  if (category === "klassismus") {
    if (resultId === "res_D") {
      tips.push({
        icon: "⚖️",
        type: "recht",
        typeBadge: "Struktur",
        title: "Gegen strukturellen Klassismus vorgehen",
        text: "Soziale Herkunft ist im deutschen AGG leider noch nicht ausreichend geschützt. Dennoch kannst du dich wehren:",
        bullets: [
          "Uni/Schule: Wende dich an den AStA, die Antidiskriminierungsstelle oder ArbeiterKind.de.",
          "Beruf: Schalte den Betriebsrat ein. Gehaltstransparenzgesetze können helfen.",
          "Amt: Du hast das Recht auf Beistand nach § 13 SGB X. Nimm zu Terminen immer eine Begleitperson mit!",
        ],
      });
    } else {
      tips.push({
        icon: "💪",
        type: "support",
        typeBadge: "Empowerment",
        title: "Klassismus benennen",
        text: "Klassistische Mikroaggressionen (z.B. Witze über Dialekte, Erwartung von teurer Kleidung) sind gewaltvoll. Netzwerke mit anderen Betroffenen. Du musst Scham nicht privatisieren – das Problem liegt im System.",
      });
    }
  }

  // 4. KATEGORIESPEZIFISCH: RASSISMUS
  if (category === "rassismus") {
    if (["res_E", "res_D"].includes(resultId)) {
      tips.push({
        icon: "✊🏽",
        type: "recht",
        typeBadge: "Recht & Support",
        title: "Offizielle Stellen & AGG",
        text: "Rassismus ist durch das Allgemeine Gleichbehandlungsgesetz (AGG) verboten. Du hast Rechte!",
        bullets: [
          "Achtung Frist: Ansprüche aus dem AGG müssen innerhalb von 2 Monaten schriftlich geltend gemacht werden.",
          "Lass dich kostenlos rechtlich beraten (z.B. von ADvB, ReachOut oder der Antidiskriminierungsstelle des Bundes).",
          "Such dir Safe Spaces und Empowerment-Räume (z.B. ISD Bund e.V., EOTO), um psychosoziale Unterstützung zu erhalten.",
        ],
      });
    }
    tips.push({
      icon: "🛑",
      type: "action",
      typeBadge: "Intervention",
      title: "Call-Out vs. Call-In",
      text: perspective === "self"
        ? "Bei Mikroaggressionen kannst du situativ entscheiden, ob du die Kraft hast, das Verhalten zu benennen (Call Out) oder ein klärendes Gespräch unter vier Augen suchst (Call In). Du bist aber nie dazu verpflichtet, Aufklärungsarbeit zu leisten!"
        : "Als Ally kannst du die Aufklärungsarbeit übernehmen, damit die betroffene Person das nicht tun muss. Weise die diskriminierende Person auf ihr Verhalten hin.",
    });
  }

  // 5. KATEGORIESPEZIFISCH: SEXISMUS
  if (category === "sexismus") {
    if (resultId === "res_D") {
      tips.push({
        icon: "🔥",
        type: "recht",
        typeBadge: "Eskalation",
        title: "Gleichstellungsstelle & Betriebsrat",
        text: "Bei sexueller Belästigung oder systematischer Benachteiligung (Equal Pay, Beförderung) ist der Arbeitgeber/die Institution gesetzlich zum Schutz verpflichtet.",
        bullets: [
          "Wende dich an die Gleichstellungsbeauftragte oder Frauennotrufe (Hilfetelefon 116 016).",
          "Arbeitgeber MÜSSEN Beschwerden prüfen und Maßnahmen ergreifen (Abmahnung, Versetzung).",
        ],
      });
    } else {
      tips.push({
        icon: "✋",
        type: "action",
        typeBadge: "Gegenwehr",
        title: "Mansplaining & Grenzüberschreitungen stoppen",
        text: perspective === "self"
          ? "Unterbrich die Dynamik aktiv. Nutze Sätze wie: 'Ich war noch nicht fertig.' oder 'Warum genau hast du mir das gerade erklärt?'. Spiegeln des Verhaltens macht die Absurdität für das Gegenüber oft sichtbar."
          : "Wenn du siehst, dass jemand unterbrochen oder herablassend behandelt wird, greife ein: 'Ich glaube, sie war noch nicht fertig mit ihrem Punkt.'",
      });
    }
  }

  // 6. KATEGORIESPEZIFISCH: ABLEISMUS
  if (category === "ableismus") {
    tips.push({
      icon: "♿",
      type: "recht",
      typeBadge: "Rechte",
      title: "Teilhabe einfordern",
      text: "Menschen mit Behinderung haben gesetzlichen Anspruch auf Nachteilsausgleiche und Barrierefreiheit (SGB IX & BGG).",
      bullets: [
        "Wende dich an die Schwerbehindertenvertretung (SBV) an deinem Arbeitsplatz.",
        "Nutze die Ergänzende unabhängige Teilhabeberatung (EUTB) für kostenlose Beratung.",
        "Wenn Zugänge verwehrt wurden: Dies ist ein direkter AGG-Verstoß.",
      ],
    });
  }

  // 7. KATEGORIESPEZIFISCH: QUEER
  if (category === "queer") {
    tips.push({
      icon: "🏳️‍🌈",
      type: "support",
      typeBadge: "Community",
      title: "Queere Netzwerke & Rechte",
      text: "Queerfeindlichkeit zielt oft auf Isolation ab. Vernetze dich:",
      bullets: [
        "Beratung bei Trans* Inter* Beratungsstellen oder dem LSVD (Lesben- und Schwulenverband).",
        "Misgendering am Arbeitsplatz oder Deadnaming in offiziellen Dokumenten (nach TSG/SBGG) kann als Belästigung nach AGG gewertet werden.",
      ],
    });
  }

  return tips;
}
