export interface VerbForm {
  latin: string;
  german: string;
  tense: 'Präsens' | 'Imperfekt' | 'Futur' | 'Perfekt' | 'Plusquamperfekt';
  person: string;
  number: 'Singular' | 'Plural';
}

export const VERB_DATA: VerbForm[] = [
  // Future forms
  { latin: "vocabo", german: "ich werde rufen", tense: "Futur", person: "1.", number: "Singular" },
  { latin: "audiam", german: "ich werde hören", tense: "Futur", person: "1.", number: "Singular" },
  { latin: "probabimus", german: "wir werden prüfen", tense: "Futur", person: "1.", number: "Plural" },
  { latin: "capient", german: "sie werden fangen", tense: "Futur", person: "3.", number: "Plural" },
  { latin: "attingemus", german: "wir werden berühren", tense: "Futur", person: "1.", number: "Plural" },
  { latin: "exibimus", german: "wir werden hinausgehen", tense: "Futur", person: "1.", number: "Plural" },
  { latin: "dolebo", german: "ich werde Schmerz empfinden", tense: "Futur", person: "1.", number: "Singular" },
  { latin: "ero", german: "ich werde sein", tense: "Futur", person: "1.", number: "Singular" },

  // Present forms
  { latin: "veniunt", german: "sie kommen", tense: "Präsens", person: "3.", number: "Plural" },
  { latin: "estis", german: "ihr seid", tense: "Präsens", person: "2.", number: "Plural" },
  { latin: "respondent", german: "sie antworten", tense: "Präsens", person: "3.", number: "Plural" },
  { latin: "ostendunt", german: "sie zeigen", tense: "Präsens", person: "3.", number: "Plural" },
  { latin: "parat", german: "er bereitet vor", tense: "Präsens", person: "3.", number: "Singular" },

  // Imperfect forms
  { latin: "transibat", german: "er ging hinüber", tense: "Imperfekt", person: "3.", number: "Singular" },
  { latin: "surgebatis", german: "ihr standet auf", tense: "Imperfekt", person: "2.", number: "Plural" },
  { latin: "iubebatis", german: "ihr befahlt", tense: "Imperfekt", person: "2.", number: "Plural" },
  { latin: "eratis", german: "ihr wart", tense: "Imperfekt", person: "2.", number: "Plural" },

  // Perfect forms
  { latin: "terruisti", german: "du hast erschreckt", tense: "Perfekt", person: "2.", number: "Singular" },
  { latin: "amiserunt", german: "sie haben verloren", tense: "Perfekt", person: "3.", number: "Plural" },
  { latin: "habuit", german: "er hat gehabt", tense: "Perfekt", person: "3.", number: "Singular" },
  { latin: "statuisti", german: "du hast aufgestellt", tense: "Perfekt", person: "2.", number: "Singular" },
  { latin: "iussit", german: "er hat befohlen", tense: "Perfekt", person: "3.", number: "Singular" },
];

export const INTERROGATIVES = [
  { latin: "quis", german: "wer", type: "substantivisch" },
  { latin: "quid", german: "was", type: "substantivisch" },
  { latin: "qui", german: "welcher", type: "adjektivisch" },
  { latin: "quae", german: "welche", type: "adjektivisch" },
  { latin: "quod", german: "welches", type: "adjektivisch" },
];

export const PARTICLES = [
  { latin: "-ne", usage: "offene Frage", example: "Visne...?" },
  { latin: "nonne", usage: "erwartet 'ja'", example: "Nonne me amas?" },
  { latin: "num", usage: "erwartet 'nein'", example: "Num...?" },
];
