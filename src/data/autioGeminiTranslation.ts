export interface TranslatorAnnotation {
  id: string;
  marker: string;
  germanTerm: string;
  rendering2026: string;
  rendering1929: string;
  otherRenderings: string;
  rationale: string;
}

export interface AutioGeminiUnit {
  id: string;
  sectionLabel: string;
  ref: string;
  germanOriginal: string;
  translation1929: string;
  translation2026: string;
  annotations: TranslatorAnnotation[];
}

export const AUTIO_GEMINI_UNITS: AutioGeminiUnit[] = [
  {
    id: 'ag-wdl-being',
    sectionLabel: 'Book One · Doctrine of Being · Ch. 1: A. Being',
    ref: 'GW 21:68–69 · TWA 5:82',
    germanOriginal:
      'Sein, reines Sein, — ohne alle weitere Bestimmung. In seiner unbestimmten Unmittelbarkeit ist es nur sich selbst gleich und auch nicht ungleich gegen Anderes, hat keine Verschiedenheit innerhalb seiner, noch nach außen. Es ist die reine Unbestimmtheit und Leere. Das Sein, das unbestimmte Unmittelbare, ist in der Tat Nichts, und nicht mehr noch weniger als Nichts.',
    translation1929:
      'Being, pure Being — without any further determination. In its indeterminate immediacy it is similar only to itself, and also not dissimilar from any other; it has no diversity within itself, nor any outward reference. It is pure indeterminateness and vacuity. Being, the indeterminate Immediate, is in fact Nothing, and neither more nor less than Nothing.',
    translation2026:
      'Being, pure Being — without any further determination [AG 1]. In its indeterminate immediacy [AG 2] it is equal only to itself, and not unequal toward an other; it holds no internal difference and no external reference. It is sheer indeterminacy and void. Being, the indeterminate immediate, is in fact Nothing — neither more nor less than Nothing.',
    annotations: [
      {
        id: 'ag-1',
        marker: 'AG 1',
        germanTerm: 'Bestimmung',
        rendering2026: 'determination',
        rendering1929: 'determination',
        otherRenderings: 'Miller: determination · di Giovanni: determination',
        rationale:
          'Retains the logical weight of Bestimmung (both qualitative trait and defining limit). We avoid "attribute" or "property" because Being here precedes all thinghood.',
      },
      {
        id: 'ag-2',
        marker: 'AG 2',
        germanTerm: 'sich selbst gleich / Unmittelbarkeit',
        rendering2026: 'equal only to itself / immediacy',
        rendering1929: 'similar only to itself',
        otherRenderings: 'Miller: equal only to itself · di Giovanni: equal only to itself',
        rationale:
          'Johnston & Struthers (1929) render "gleich" as "similar," which falsely implies two items being compared. "Equal only to itself" preserves bare self-identity without comparison.',
      },
    ],
  },
  {
    id: 'ag-wdl-becoming',
    sectionLabel: 'Book One · Doctrine of Being · Ch. 1: C. Becoming',
    ref: 'GW 21:69–70 · TWA 5:83',
    germanOriginal:
      'Das reine Sein und das reine Nichts ist also dasselbe. Was die Wahrheit ist, ist weder das Sein, noch das Nichts, sondern daß das Sein in Nichts, und das Nichts in Sein — nicht übergeht, sondern übergegangen ist. Ihre Wahrheit ist also diese Bewegung des unmittelbaren Verschwindens des einen in dem anderen: das Werden.',
    translation1929:
      'Pure Being and pure Nothing are, then, the same; the truth is, not Being, nor Nothing, but that Being — not passes — but has passed over into Nothing, and Nothing into Being. Their truth therefore is this movement, this immediate disappearance of the one into the other, in a word, Becoming.',
    translation2026:
      'Pure Being and pure Nothing are therefore the same. What is true is neither Being nor Nothing, but that Being — does not merely pass over, but has always already passed over [AG 3] — into Nothing, and Nothing into Being. Their truth is thus this movement of the immediate vanishing [AG 4] of each into the other: Becoming.',
    annotations: [
      {
        id: 'ag-3',
        marker: 'AG 3',
        germanTerm: 'nicht übergeht, sondern übergegangen ist',
        rendering2026: 'does not merely pass over, but has always already passed over',
        rendering1929: 'not passes — but has passed over',
        otherRenderings: 'Miller: does not pass over but has passed over · di Giovanni: has passed over',
        rationale:
          'Hegel’s shift from present tense (übergeht) to perfect tense (übergegangen ist) blocks a temporal reading: Being does not sit still and later turn into Nothing; logically, the transition is already accomplished.',
      },
      {
        id: 'ag-4',
        marker: 'AG 4',
        germanTerm: 'Verschwinden',
        rendering2026: 'vanishing',
        rendering1929: 'disappearance',
        otherRenderings: 'Miller: vanishing · di Giovanni: vanishing',
        rationale:
          '"Vanishing" captures the dynamic mathematical-logical resonance of Verschwinden (echoing infinitesimal calculus, which Hegel analyzes later in Quantity).',
      },
    ],
  },
  {
    id: 'ag-wdl-aufheben',
    sectionLabel: 'Book One · Remark: The Expression "To Sublate" (Aufheben)',
    ref: 'GW 21:94–95 · TWA 5:114–115',
    germanOriginal:
      'Aufheben hat in der Sprache den gedoppelten Sinn, daß es soviel als aufbewahren, erhalten bedeutet, und soviel als aufhören lassen, ein Ende machen. Was sich aufhebt, wird dadurch nicht zu Nichts; das Aufgehobene ist ein Vermitteltes, das die Bestimmtheit, aus der es herkommt, noch an sich hat.',
    translation1929:
      'To sublate has a twofold meaning in the language: on the one hand it means to preserve, to maintain, and equally it also means to cause to cease, to put an end to. What is sublated does not thereby become Nothing; it is a mediated result, still retaining the determinateness whence it originated.',
    translation2026:
      'In German, to sublate (aufheben) [AG 5] carries a twofold sense: it means at once to preserve and keep, and equally to cancel and bring to an end. What sublates itself does not collapse into bare nothing; what is sublated is a mediated result [AG 6] that still bears within itself the determinacy from which it arose.',
    annotations: [
      {
        id: 'ag-5',
        marker: 'AG 5',
        germanTerm: 'Aufheben',
        rendering2026: 'to sublate (aufheben)',
        rendering1929: 'to sublate',
        otherRenderings: 'Miller: sublate / supersede · di Giovanni: sublate · Pinkard: sublate',
        rationale:
          'We keep "sublate" (adopted by Johnston & Struthers in 1929 from Latin sublatus, past participle of tollere) and retain the German parenthetical on first occurrence so the cancel/preserve/elevate triad stays transparent.',
      },
      {
        id: 'ag-6',
        marker: 'AG 6',
        germanTerm: 'ein Vermitteltes / Bestimmtheit',
        rendering2026: 'a mediated result / determinacy',
        rendering1929: 'a mediated result / determinateness',
        otherRenderings: 'di Giovanni: something mediated / determinateness',
        rationale:
          'Autio–Gemini (2026) standardizes "determinacy" over the archaic 1929 "determinateness" for crisp modern philosophical English without sacrificing rigor.',
      },
    ],
  },
  {
    id: 'ag-wdl-contradiction',
    sectionLabel: 'Book Two · Doctrine of Essence · Contradiction',
    ref: 'GW 11:286–287 · TWA 6:74–75',
    germanOriginal:
      'Alle Dinge sind an sich selbst widersprechend. Wenn die gemeine Vorstellung den Widerspruch aus den Dingen entfernen will, so verkennt sie, daß gerade er die Wurzel aller Bewegung und Lebendigkeit ist: nur insofern etwas in sich selbst einen Widerspruch hat, bewegt es sich, hat Trieb und Tätigkeit.',
    translation1929:
      'All things are contradictory in themselves. Ordinary imagination would remove Contradiction from things, failing to see that it is the root of all movement and life, and that it is only in so far as it contains a Contradiction that anything moves and has impulse and activity.',
    translation2026:
      'All things are in themselves contradictory. When ordinary representation (Vorstellung) [AG 7] tries to expel contradiction from reality, it misses that contradiction is the very root of all movement and vitality: only insofar as something harbors a contradiction within itself does it move, possess drive (Trieb) [AG 8], and act.',
    annotations: [
      {
        id: 'ag-7',
        marker: 'AG 7',
        germanTerm: 'Vorstellung',
        rendering2026: 'representation (Vorstellung)',
        rendering1929: 'imagination',
        otherRenderings: 'Miller: picture-thinking · di Giovanni: representation',
        rationale:
          '1929’s "imagination" blurs Vorstellung with Einbildungskraft. "Representation" keeps the precise Hegelian contrast between representational thinking and conceptual comprehension (Begriff).',
      },
      {
        id: 'ag-8',
        marker: 'AG 8',
        germanTerm: 'Trieb',
        rendering2026: 'drive (Trieb)',
        rendering1929: 'impulse',
        otherRenderings: 'Miller: urge · di Giovanni: drive',
        rationale:
          '"Drive" captures the internal, self-directed tension of Trieb far better than passive "impulse."',
      },
    ],
  },
];
