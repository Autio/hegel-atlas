import type { Passage } from '../types/hegel';

export const PASSAGES_PART_2: Passage[] = [
  // ==================== WISSENSCHAFT DER LOGIK (1812–1816 / 1832) ====================
  {
    id: 'wdl-snw-1',
    workId: 'wdl',
    sectionId: 'wdl-anfang',
    titleDe: 'Reines Sein und reines Nichts',
    titleEn: 'Pure Being and Pure Nothing',
    layer: 'haupttext',
    ref: { gw: 'GW 21:68–69', twa: 'TWA 5:82–83', lines: '68.10–69.15', year: 1832 },
    lineStart: 10,
    textDe:
      'Sein, reines Sein, — ohne alle weitere Bestimmung. In seiner unbestimmten Unmittelbarkeit ist es nur sich selbst gleich und auch nicht ungleich gegen Anderes; es ist die reine Unbestimmtheit und Leere. Das Sein, das unbestimmte Unmittelbare, ist in der Tat Nichts, und nicht mehr noch weniger als Nichts. Nichts ist somit dieselbe Bestimmung oder vielmehr Bestimmungslosigkeit, und damit überhaupt dasselbe, was das reine Sein ist.',
    historicalDe:
      'Seyn, reines Seyn, — ohne alle weitere Beſtimmung. Das Seyn, das unbeſtimmte Unmittelbare, iſt in der That Nichts.',
    textEn:
      'Being, pure Being — without any further determination. In its indeterminate immediacy it is equal only to itself and not unequal to anything else; it is pure indeterminacy and emptiness. Being, the indeterminate immediate, is in fact Nothing, and neither more nor less than Nothing. Nothing is therefore the same determination—or rather absence of determination—and altogether the same as pure Being.',
    concepts: ['sein-nichts-werden', 'vermittlung', 'negativitaet'],
    apparatus: [
      {
        id: 'wdl-snw-1-a1',
        kind: 'lesart',
        label: 'L 1812/1832',
        lemma: 'ohne alle weitere Bestimmung',
        textDe: 'In der 1. Auflage (1812, GW 11:43) lautet die Wendung „ohne irgend eine weitere Bestimmung“; 1832 verschärft Hegel zu „ohne alle weitere Bestimmung“. Vgl. Synoptik.',
        textEn: 'The 1812 first edition reads “ohne irgend eine weitere Bestimmung”; in 1832 Hegel sharpens it to “ohne alle weitere Bestimmung.” See Synoptic view.',
      },
    ],
    parallels: [
      {
        targetPassageId: 'enz-86',
        relation: 'parallele',
        noteDe: 'Komprimierte Darstellung derselben Eröffnungstriade in Enzyklopädie § 86–88.',
        noteEn: 'Condensed systematic presentation of the same opening triad in Encyclopedia § 86–88.',
        similarity: 0.94,
      },
    ],
  },
  {
    id: 'wdl-snw-2',
    workId: 'wdl',
    sectionId: 'wdl-anfang',
    titleDe: 'Werden als Wahrheit von Sein und Nichts',
    titleEn: 'Becoming as the Truth of Being and Nothing',
    layer: 'haupttext',
    ref: { gw: 'GW 21:69–70', twa: 'TWA 5:83', lines: '69.20–70.8', year: 1832 },
    lineStart: 20,
    textDe:
      'Das reine Sein und das reine Nichts ist also dasselbe. Was die Wahrheit ist, ist weder das Sein, noch das Nichts, sondern daß das Sein in Nichts, und das Nichts in Sein — nicht übergeht, sondern übergegangen ist. Ihre Wahrheit ist also diese Bewegung des unmittelbaren Verschwindens des einen in dem anderen: das Werden.',
    textEn:
      'Pure Being and pure Nothing are therefore the same. What is true is neither Being nor Nothing, but that Being has passed over into Nothing and Nothing into Being—not merely passing over, but always already having passed over. Their truth is therefore this movement of immediate vanishing of the one into the other: Becoming.',
    concepts: ['sein-nichts-werden', 'aufhebung', 'widerspruch'],
    parallels: [
      {
        targetPassageId: 'vgp-1',
        relation: 'parallele',
        noteDe: 'Hegel beruft sich hierfür ausdrücklich auf Heraklit („Alles fließt“ / Werden).',
        noteEn: 'Hegel explicitly credits Heraclitus for this insight in the History of Philosophy.',
        similarity: 0.80,
      },
    ],
  },
  {
    id: 'wdl-aufh-1',
    workId: 'wdl',
    sectionId: 'wdl-anfang',
    titleDe: 'Anmerkung: Der spekulative Doppelsinn des Aufhebens',
    titleEn: 'Remark: The Speculative Double Meaning of Aufheben',
    layer: 'anmerkung',
    ref: { gw: 'GW 21:94–95', twa: 'TWA 5:114–115', lines: '94.15–95.12', year: 1832 },
    lineStart: 15,
    textDe:
      'Aufheben hat in der Sprache den gedoppelten Sinn, daß es soviel als aufbewahren, erhalten bedeutet, und soviel als aufhören lassen, ein Ende machen. Für das spekulative Denken ist es erfreulich, in der Sprache Wörter zu finden, welche eine spekulative Bedeutung an ihnen selbst haben. Was sich aufhebt, wird dadurch nicht zu Nichts; das Aufgehobene ist ein Vermitteltes, das die Bestimmtheit, aus der es herkommt, als Moment an sich bewahrt.',
    textEn:
      'In language, aufheben carries a double meaning: it signifies preserving and retaining, and equally causing to cease and bringing to an end. It is a delight for speculative thought to find words in ordinary language that possess a speculative sense in themselves. What sublates itself does not turn into bare nothing; what is sublated is mediated and preserves within itself the determinacy from which it arose.',
    concepts: ['aufhebung', 'spekulativ', 'vermittlung', 'dasein'],
    parallels: [
      {
        targetPassageId: 'enz-88-z',
        relation: 'parallele',
        noteDe: 'Vorlesungs-Zusatz zu Enz § 88 erläutert die Dialektik von Werden und Aufheben am Beispiel von Natur und Geist.',
        noteEn: 'The lecture Addition to Enz § 88 illustrates becoming and sublation across nature and spirit.',
        similarity: 0.85,
      },
    ],
  },
  {
    id: 'wdl-unend-1',
    workId: 'wdl',
    sectionId: 'wdl-dasein',
    titleDe: 'Schlechte und wahrhafte Unendlichkeit',
    titleEn: 'Spurious and True Infinity',
    layer: 'haupttext',
    ref: { gw: 'GW 21:124–138', twa: 'TWA 5:150–164', lines: '136.4–22', year: 1832 },
    lineStart: 4,
    textDe:
      'Die schlechte Unendlichkeit ist nur die Negation des Endlichen, das aber ebenso wieder entsteht — ein ermüdender Progreß ins Unendliche, dessen Bild die gerade Linie ist. Das Bild der wahrhaften Unendlichkeit, der in sich zurückgebogenen, wird der Kreis, die sich erreicht habende Linie, die geschlossen und ganz gegenwärtig ist, ohne Anfangspunkt und Ende.',
    textEn:
      'Spurious infinity is merely the negation of the finite, which perpetually re-arises—a wearisome infinite progression whose image is the straight line. The image of true infinity, bent back into itself, is the circle: the line that has reached itself, closed and wholly present, without beginning or end.',
    concepts: ['unendlichkeit', 'dasein', 'freiheit'],
    apparatus: [
      {
        id: 'wdl-unend-1-a1',
        kind: 'erlaeuterung',
        label: 'E 1',
        lemma: 'Kreis',
        textDe: 'Die Kreisfigur prägt Hegels gesamtes Systemverständnis: die Philosophie ist ein „Kreis von Kreisen“ (Enz § 15), dessen Ende wieder in den Anfang zurückkehrt.',
        textEn: 'The circle shapes Hegel’s entire architectural vision: philosophy is a “circle of circles” (Enz § 15) whose end returns into its beginning.',
      },
    ],
  },
  {
    id: 'wdl-wid-1',
    workId: 'wdl',
    sectionId: 'wdl-wesen',
    titleDe: 'Der Widerspruch als Wurzel aller Bewegung',
    titleEn: 'Contradiction as the Root of All Movement',
    layer: 'haupttext',
    ref: { gw: 'GW 11:286–287', twa: 'TWA 6:74–75', lines: '286.10–287.8', year: 1813 },
    lineStart: 10,
    textDe:
      'Alle Dinge sind an sich selbst widersprechend. Wenn die gemeine Vorstellung den Widerspruch aus den Dingen entfernen will, so verkennt sie, daß gerade er die Wurzel aller Bewegung und Lebendigkeit ist: nur insofern etwas in sich selbst einen Widerspruch hat, bewegt es sich, hat Trieb und Tätigkeit.',
    textEn:
      'All things are in themselves contradictory. When ordinary representation tries to banish contradiction from reality, it misses that contradiction is the very root of all movement and vitality: only insofar as something contains a contradiction within itself does it move, have impulse, and act.',
    concepts: ['widerspruch', 'negativitaet', 'verstand'],
    parallels: [
      {
        targetPassageId: 'enz-81',
        relation: 'parallele',
        noteDe: 'Vgl. Enz § 81 über das Dialektische als immanentes Hinausgehen endlicher Bestimmungen.',
        noteEn: 'Compare Enz § 81 on the dialectical as the immanent self-transcendence of finite determinations.',
        similarity: 0.89,
      },
    ],
  },
  {
    id: 'wdl-wid-2',
    workId: 'wdl',
    sectionId: 'wdl-wesen',
    titleDe: 'Auflösung des Widerspruchs in den Grund',
    titleEn: 'Resolution of Contradiction into Ground',
    layer: 'anmerkung',
    ref: { gw: 'GW 11:289–290', twa: 'TWA 6:79–80', lines: '289.14–290.6', year: 1813 },
    lineStart: 14,
    textDe:
      'Der aufgelöste Widerspruch geht nicht bloß in Null zurück, sondern in den Grund — das Wesen als Einheit des Positiven und Negativen. Etwas ist nur lebendig, sofern es den Widerspruch in sich enthält und zwar diese Kraft ist, den Widerspruch in sich zu fassen und auszuhalten.',
    textEn:
      'Resolved contradiction does not collapse into zero, but returns into Ground—essence as the unity of positive and negative. Something is alive precisely insofar as it contains contradiction within itself and possesses the strength to hold and endure that contradiction.',
    concepts: ['widerspruch', 'aufhebung', 'negativitaet'],
  },
  {
    id: 'wdl-idee-1',
    workId: 'wdl',
    sectionId: 'wdl-begriff',
    titleDe: 'Die absolute Idee als spekulative Methode',
    titleEn: 'The Absolute Idea as Speculative Method',
    layer: 'haupttext',
    ref: { gw: 'GW 12:236–253', twa: 'TWA 6:549–573', lines: '236.5–237.14', year: 1816 },
    lineStart: 5,
    textDe:
      'Die absolute Idee allein ist Sein, unvergängliches Leben, sich wissende Wahrheit, und ist alle Wahrheit. Sie hat keinen anderen Gegenstand mehr als ihre eigene sich selbst bewegende Methode; und indem sie sich als vollendete Totalität erfaßt, entläßt sie sich frei aus sich selbst als Natur.',
    textEn:
      'The absolute Idea alone is being, imperishable life, self-knowing truth, and is all truth. It has no external object beyond its own self-developing method; and grasping itself as completed totality, it freely releases itself out of itself as Nature.',
    concepts: ['idee', 'begriff', 'spekulativ'],
    parallels: [
      {
        targetPassageId: 'enz-247',
        relation: 'aufhebung',
        noteDe: 'Unmittelbarer Übergang in die Naturphilosophie (Enzyklopädie § 247).',
        noteEn: 'Direct systematic transition into the Philosophy of Nature (Encyclopedia § 247).',
        similarity: 0.87,
      },
    ],
  },

  // ==================== ENZYKLOPÄDIE (1817 / 1827 / 1830) ====================
  {
    id: 'enz-6',
    workId: 'enz',
    sectionId: 'enz-vorbegriff',
    titleDe: '§ 6 Anmerkung: Wirklichkeit vs. zufällige Existenz',
    titleEn: '§ 6 Remark: Actuality vs. Contingent Existence',
    layer: 'anmerkung',
    ref: { gw: 'GW 20:44–46', twa: 'TWA 8:47–49', paragraph: 'Enz § 6 A', lines: '45.2–24', year: 1830 },
    lineStart: 2,
    textDe:
      'In der Vorrede zu meiner Philosophie des Rechts finden sich die Sätze: Was vernünftig ist, das ist wirklich; und was wirklich ist, das ist vernünftig. Wer aber die Unterscheidung kennt, weiß, daß das Dasein zum Teil Erscheinung und nur zum Teil Wirklichkeit ist: zufällige, verkümmerte Existenz verdient den emphatischen Namen eines Wirklichen nicht.',
    textEn:
      'In the Preface to my Philosophy of Right stand the propositions: What is rational is actual; and what is actual is rational. Yet anyone familiar with the distinction knows that existence is in part mere appearance and only in part actuality: contingent, stunted existence does not deserve the emphatic name of the actual.',
    concepts: ['wirklichkeit', 'vernunft', 'dasein'],
    parallels: [
      {
        targetPassageId: 'pr-vor-1',
        relation: 'parallele',
        noteDe: 'Direkte Erläuterung und Verteidigung des Doppelsatzes aus der Vorrede zur Rechtsphilosophie (1820).',
        noteEn: 'Direct clarification and defense of the famous double dictum from the 1820 Philosophy of Right Preface.',
        similarity: 0.95,
      },
    ],
  },
  {
    id: 'enz-79',
    workId: 'enz',
    sectionId: 'enz-vorbegriff',
    titleDe: '§ 79–80: Die drei Seiten des Logischen & Der Verstand',
    titleEn: '§ 79–80: The Three Sides of Logic & Understanding',
    layer: 'haupttext',
    ref: { gw: 'GW 20:118–119', twa: 'TWA 8:168–169', paragraph: 'Enz § 79–80', lines: '118.12–119.8', year: 1830 },
    lineStart: 12,
    textDe:
      'Das Logische hat der Form nach drei Seiten: α) die abstrakte oder verständige, β) die dialektische oder negativ-vernünftige, γ) die spekulative oder positiv-vernünftige. Diese drei Seiten machen nicht drei Teile der Logik aus, sondern sind Momente jedes Logisch-Reellen. Das Denken als Verstand bleibt bei der festen Bestimmtheit und der Unterschiedenheit derselben gegen andere stehen.',
    textEn:
      'With respect to its form, the logical has three sides: (α) the abstract or understanding side, (β) the dialectical or negatively rational side, and (γ) the speculative or positively rational side. These are not three separate parts of logic, but moments present in every logical reality. Thought as understanding holds fast to fixed determinacy and its separation from others.',
    concepts: ['verstand', 'vernunft', 'spekulativ'],
  },
  {
    id: 'enz-81',
    workId: 'enz',
    sectionId: 'enz-vorbegriff',
    titleDe: '§ 81: Das dialektische Moment (Negativ-Vernünftige)',
    titleEn: '§ 81: The Dialectical Moment (Negatively Rational)',
    layer: 'haupttext',
    ref: { gw: 'GW 20:119–120', twa: 'TWA 8:172', paragraph: 'Enz § 81', lines: '119.14–120.4', year: 1830 },
    lineStart: 14,
    textDe:
      'Das dialektische Moment ist das eigene Sichaufheben solcher endlichen Bestimmungen und ihr Übergehen in ihre entgegengesetzten. Die Dialektik ist nicht eine äußerliche Kunst des bloßen Verwirrens, sondern die eigene, wahrhafte Natur der Verstandesbestimmungen, der Dinge und des Endlichen überhaupt.',
    textEn:
      'The dialectical moment is the self-sublation of such finite determinations on their own part, and their passing over into their opposites. Dialectic is not an external trick of sowing confusion, but the genuine, inherent nature of understanding’s determinations, of things, and of the finite as such.',
    concepts: ['aufhebung', 'negativitaet', 'widerspruch'],
  },
  {
    id: 'enz-82',
    workId: 'enz',
    sectionId: 'enz-vorbegriff',
    titleDe: '§ 82: Das Spekulative (Positiv-Vernünftige)',
    titleEn: '§ 82: The Speculative (Positively Rational)',
    layer: 'haupttext',
    ref: { gw: 'GW 20:120', twa: 'TWA 8:176', paragraph: 'Enz § 82', lines: '120.8–20', year: 1830 },
    lineStart: 8,
    textDe:
      'Das Spekulative oder Positiv-Vernünftige faßt die Einheit der Bestimmungen in ihrer Entgegensetzung auf — das Affirmative, das in ihrer Auflösung und ihrem Übergehen enthalten ist. Die Dialektik hat darum ein positives Resultat, weil sie einen bestimmten Inhalt hat.',
    textEn:
      'The speculative or positively rational apprehends the unity of determinations in their very opposition—the affirmative content contained within their dissolution and transition. Dialectic therefore yields a positive result precisely because it has a determinate content.',
    concepts: ['spekulativ', 'vernunft', 'aufhebung', 'negativitaet'],
  },
  {
    id: 'enz-86',
    workId: 'enz',
    sectionId: 'enz-logik',
    titleDe: '§ 86–87: Das reine Sein und das reine Nichts',
    titleEn: '§ 86–87: Pure Being and Pure Nothing',
    layer: 'haupttext',
    ref: { gw: 'GW 20:123–124', twa: 'TWA 8:182–186', paragraph: 'Enz § 86–87', lines: '123.5–124.8', year: 1830 },
    lineStart: 5,
    textDe:
      'Das reine Sein macht den Anfang, weil es sowohl reiner Gedanke als das unbestimmte einfache Unmittelbare ist. Aber dieses reine Sein ist die reine Abstraktion, damit das Absolut-Negative, welches, gleichfalls unmittelbar genommen, das Nichts ist.',
    textEn:
      'Pure Being forms the beginning because it is both pure thought and the indeterminate simple immediate. Yet this pure Being is sheer abstraction, and hence the absolutely negative—which, taken equally immediately, is Nothing.',
    concepts: ['sein-nichts-werden', 'vermittlung'],
  },
  {
    id: 'enz-88',
    workId: 'enz',
    sectionId: 'enz-logik',
    titleDe: '§ 88: Das Werden als erster konkreter Gedanke',
    titleEn: '§ 88: Becoming as the First Concrete Thought',
    layer: 'haupttext',
    ref: { gw: 'GW 20:124–125', twa: 'TWA 8:188', paragraph: 'Enz § 88', lines: '124.16–125.6', year: 1830 },
    lineStart: 16,
    textDe:
      'Das Nichts ist als dieses unmittelbare, sich selbst gleiche ebenso umgekehrt dasselbe, was das Sein ist. Die Wahrheit des Seins sowie des Nichts ist daher die Einheit beider; diese Einheit ist das Werden — der erste konkrete Gedanke und damit der erste Begriff.',
    textEn:
      'Nothing, as this immediate self-identical void, is conversely the same as Being. The truth of Being and of Nothing is accordingly the unity of the two; this unity is Becoming—the first concrete thought and therefore the first genuine concept.',
    concepts: ['sein-nichts-werden', 'begriff', 'aufhebung'],
  },
  {
    id: 'enz-88-z',
    workId: 'enz',
    sectionId: 'enz-logik',
    titleDe: '§ 88 Zusatz: Vorlesungserläuterung zum Werden',
    titleEn: '§ 88 Addition (Zusatz): Lecture Explanation of Becoming',
    layer: 'zusatz',
    witness: 'Nachschrift Leopold von Henning (TWA 8:192)',
    ref: { gw: 'TWA 8:192', twa: 'TWA 8:192', paragraph: 'Enz § 88 Z', lines: '192.1–16', year: 1830 },
    lineStart: 1,
    textDe:
      'Es wird oft als bloßes Paradoxon verspottet, daß Sein und Nichts dasselbe seien — etwa ob es gleichgültig sei, ob mein Vermögen sei oder nicht sei. Doch dort handelt es sich schon um bestimmtes Dasein, nicht um reines Sein. Im Werden zeigt sich vielmehr, daß nichts in der Welt ruht, sondern alles in Übergang, Entstehen und Vergehen begriffen ist.',
    textEn:
      'People often mock the identity of Being and Nothing as a mere paradox—asking whether it makes no difference if my fortune exists or not. Yet a fortune is already determinate existence (Dasein), not pure Being. Becoming rather shows that nothing in reality stands statically still; everything exists in transition.',
    concepts: ['sein-nichts-werden', 'dasein', 'aufhebung'],
    apparatus: [
      {
        id: 'enz-88-z-a1',
        kind: 'zusatz-quelle',
        label: 'Z · Henning',
        lemma: 'Zusatz (Vorlesungsnachschrift)',
        textDe: 'Die „Zusätze“ stammen nicht aus Hegels gedrucktem Grundriß, sondern wurden nach Hegels Tod von seinen Schülern (hier Leopold von Henning) aus Hörernachschriften kompiliert.',
        textEn: 'The Additions (Zusätze) were not published by Hegel himself, but compiled posthumously by his students (here Leopold von Henning) from Berlin lecture transcripts.',
        witness: 'Leopold von Henning (1840)',
      },
    ],
  },
  {
    id: 'enz-247',
    workId: 'enz',
    sectionId: 'enz-natur',
    titleDe: '§ 247: Die Natur als Idee in der Form des Andersseins',
    titleEn: '§ 247: Nature as the Idea in the Form of Otherness',
    layer: 'haupttext',
    ref: { gw: 'GW 20:236–237', twa: 'TWA 9:24', paragraph: 'Enz § 247', lines: '236.8–22', year: 1830 },
    lineStart: 8,
    textDe:
      'Die Natur hat sich als die Idee in der Form des Andersseins ergeben. Da die Idee so als das Negative ihrer selbst oder sich äußerlich ist, so ist die Natur nicht äußerlich nur relativ gegen diese Idee, sondern die Äußerlichkeit macht die Bestimmung aus, in welcher sie als Natur ist.',
    textEn:
      'Nature has yielded itself as the Idea in the form of otherness. Since the Idea is thus the negative of itself, or external to itself, nature is not merely external relative to the Idea; rather, externality constitutes the very determination in which it exists as nature.',
    concepts: ['idee', 'negativitaet', 'geist'],
  },
  {
    id: 'enz-377',
    workId: 'enz',
    sectionId: 'enz-geist',
    titleDe: '§ 377: Erkenne dich selbst — Aufgabe der Philosophie des Geistes',
    titleEn: '§ 377: Know Thyself — Task of the Philosophy of Spirit',
    layer: 'haupttext',
    ref: { gw: 'GW 20:379', twa: 'TWA 10:9', paragraph: 'Enz § 377', lines: '379.4–17', year: 1830 },
    lineStart: 4,
    textDe:
      'Die Erkenntnis des Geistes ist die konkreteste, darum höchste und schwerste. „Erkenne dich selbst“, dies absolute Gebot hat weder an sich noch da, wo es geschichtlich ausgesprochen vorkommt, die Bedeutung nur einer Selbsterkenntnis nach den partikularen Fähigkeiten und Schwächen des Individuums, sondern die Bedeutung der Erkenntnis des Wahrhaften des Menschen wie des Wahrhaften an und für sich — des Wesens selbst als Geistes.',
    textEn:
      'Knowledge of spirit is the most concrete, and hence the highest and most difficult knowledge. “Know thyself”—this absolute command does not mean mere introspection into an individual’s private quirks and flaws, but comprehension of what is genuinely true in humanity and true in and for itself: essence itself as Spirit.',
    concepts: ['geist', 'an-sich-fuer-sich', 'freiheit'],
  },
  {
    id: 'enz-432',
    workId: 'enz',
    sectionId: 'enz-geist',
    titleDe: '§ 432–435: Anerkennendes Selbstbewußtsein & Allgemeines Selbstbewußtsein',
    titleEn: '§ 432–435: Recognitive and Universal Self-Consciousness',
    layer: 'haupttext',
    ref: { gw: 'GW 20:431–433', twa: 'TWA 10:221–226', paragraph: 'Enz § 432–436', lines: '431.6–433.14', year: 1830 },
    lineStart: 6,
    textDe:
      'Der Kampf des Anerkennens geht auf Leben und Tod, führt jedoch unmittelbar in die Ungleichheit von Herrschaft und Knechtschaft. Indem der Knecht im Dienste seinen eigenen selbstsüchtigen Willen abarbeitet, entspringt das allgemeine Selbstbewußtsein: das affirmative Wissen seiner selbst im anderen Selbst, worin jedes freie Selbstständigkeit besitzt — die Substanz aller wesentlichen Geistigkeit, der Familie, des Vaterlands und des Staats.',
    textEn:
      'The struggle for recognition stakes life and death, yet initially yields the asymmetry of lordship and bondage. As the bondsman works off his self-centered will in service, universal self-consciousness emerges: affirmative knowledge of oneself in the other self, where each possesses free independence—the substance of family, community, and the state.',
    concepts: ['anerkennung', 'geist', 'freiheit', 'sittlichkeit'],
    parallels: [
      {
        targetPassageId: 'phg-hk-1',
        relation: 'vorstufe',
        noteDe: 'Jenaer Erstfassung der Anerkennungsdialektik in der Phänomenologie des Geistes (1807).',
        noteEn: 'Original 1807 Jena version of the recognition dialectic in the Phenomenology of Spirit.',
        similarity: 0.93,
      },
    ],
  },
  {
    id: 'enz-433-z',
    workId: 'enz',
    sectionId: 'enz-geist',
    titleDe: '§ 433 Zusatz: Zucht des Dienstes als Übergang zur Freiheit',
    titleEn: '§ 433 Addition (Zusatz): Discipline of Service Toward Freedom',
    layer: 'zusatz',
    witness: 'Nachschrift Ludwig Boumann / Griesheim (TWA 10:223)',
    ref: { gw: 'TWA 10:223', twa: 'TWA 10:223', paragraph: 'Enz § 433 Z', lines: '223.1–15', year: 1830 },
    lineStart: 1,
    textDe:
      'Die Knechtschaft fällt in den Übergang von der natürlichen Versenktheit der Menschen in ihre bloße Selbstsucht zur wahrhaften allgemeinen Freiheit. Um frei zu werden, muß der eigenwillige Trieb erst durch die Zucht des Gehorsams und der Arbeit gebrochen und zu vernünftiger Allgemeinheit gebildet werden.',
    textEn:
      'Bondage belongs to the transition from natural immersion in raw egoism toward genuine universal freedom. To become truly free, capricious impulse must first be disciplined through service and labor into rational universality.',
    concepts: ['anerkennung', 'freiheit', 'sittlichkeit'],
    apparatus: [
      {
        id: 'enz-433-z-a1',
        kind: 'zusatz-quelle',
        label: 'Z · Boumann',
        lemma: 'Berliner Vorlesungszusatz',
        textDe: 'Herausgegeben von Ludwig Boumann (1845) auf Basis der Vorlesungen über die Philosophie des subjektiven Geistes.',
        textEn: 'Edited by Ludwig Boumann (1845) from Hegel’s Berlin lectures on the Philosophy of Subjective Spirit.',
        witness: 'Ludwig Boumann (1845)',
      },
    ],
  },
  {
    id: 'enz-553',
    workId: 'enz',
    sectionId: 'enz-geist',
    titleDe: '§ 553–577: Der absolute Geist — Kunst, Religion, Philosophie',
    titleEn: '§ 553–577: Absolute Spirit — Art, Religion, Philosophy',
    layer: 'haupttext',
    ref: { gw: 'GW 20:541–571', twa: 'TWA 10:366–395', paragraph: 'Enz § 553–577', lines: '541.4–22', year: 1830 },
    lineStart: 4,
    textDe:
      'Der Begriff des Geistes hat seine Realität im Geiste: als absoluter Geist weiß er sich in der dreifachen Gestalt der Kunst (sinnliche Anschauung), der geoffenbarten Religion (Vorstellung) und der Philosophie (reiner, freier Begriff). Die Philosophie ist die sich selbst denkende Idee, welche das Ganze des Systems als Kreis in sich zurückführt.',
    textEn:
      'The concept of spirit has its reality in spirit itself: as absolute spirit, it knows itself across the triad of Art (sensuous intuition), Revealed Religion (representation), and Philosophy (pure, free Concept). Philosophy is the self-thinking Idea that gathers the entire system back into a living circle.',
    concepts: ['geist', 'vorstellung', 'begriff', 'sinnliches-scheinen', 'absolutes-wissen'],
    parallels: [
      {
        targetPassageId: 'va-1',
        relation: 'parallele',
        noteDe: 'Ausführung der ersten Stufe (Kunst) in den Berliner Vorlesungen über die Ästhetik.',
        noteEn: 'Elaboration of the first stage (Art) in the Berlin Lectures on Aesthetics.',
        similarity: 0.84,
      },
    ],
  },

  // ==================== GRUNDLINIEN DER PHILOSOPHIE DES RECHTS (1820/21) ====================
  {
    id: 'pr-vor-1',
    workId: 'pr',
    sectionId: 'pr-vorrede',
    titleDe: 'Vorrede: Was vernünftig ist, das ist wirklich',
    titleEn: 'Preface: What is Rational is Actual',
    layer: 'vorrede',
    ref: { gw: 'GW 14,1:14–15', twa: 'TWA 7:24–26', lines: '14.18–15.16', year: 1820 },
    lineStart: 18,
    textDe:
      'Was vernünftig ist, das ist wirklich; und was wirklich ist, das ist vernünftig. Das was ist zu begreifen, ist die Aufgabe der Philosophie, denn das was ist, ist die Vernunft. Was das Individuum betrifft, so ist ohnehin jedes ein Sohn seiner Zeit; so ist auch die Philosophie ihre Zeit in Gedanken erfaßt. Hic Rhodus, hic saltus.',
    historicalDe:
      'Was vernünftig iſt, das iſt wirklich; und was wirklich iſt, das iſt vernünftig. So iſt auch die Philoſophie ihre Zeit in Gedanken erfaßt.',
    textEn:
      'What is rational is actual; and what is actual is rational. To comprehend what is—this is the task of philosophy, for what is, is reason. As for the individual, each is a child of his time; so too is philosophy its own time apprehended in thoughts. Hic Rhodus, hic saltus.',
    concepts: ['vernunft', 'wirklichkeit', 'spekulativ'],
    apparatus: [
      {
        id: 'pr-vor-1-a1',
        kind: 'verweis',
        label: 'V 1',
        lemma: 'wirklich',
        textDe: 'Siehe Hegels ausdrückliche Klarstellung gegen konservative Mißdeutungen in Enzyklopädie § 6 Anmerkung.',
        textEn: 'See Hegel’s explicit clarification against conservative misreadings in Encyclopedia § 6 Remark.',
        targetPassageId: 'enz-6',
      },
    ],
    parallels: [
      {
        targetPassageId: 'enz-6',
        relation: 'parallele',
        noteDe: 'Selbstkommentar Hegels in der Enzyklopädie (1827/1830) zur Unterscheidung von Wirklichkeit und fauler Existenz.',
        noteEn: 'Hegel’s self-commentary in the Encyclopedia (1827/1830) distinguishing actuality from contingent existence.',
        similarity: 0.95,
      },
    ],
  },
  {
    id: 'pr-vor-2',
    workId: 'pr',
    sectionId: 'pr-vorrede',
    titleDe: 'Vorrede: Die Eule der Minerva',
    titleEn: 'Preface: The Owl of Minerva',
    layer: 'vorrede',
    ref: { gw: 'GW 14,1:16', twa: 'TWA 7:27–28', lines: '16.14–27', year: 1820 },
    lineStart: 14,
    textDe:
      'Um noch über das Belehren, wie die Welt sein soll, ein Wort zu sagen, so kommt dazu ohnehin die Philosophie immer zu spät. Als der Gedanke der Welt erscheint sie erst in der Zeit, nachdem die Wirklichkeit ihren Bildungsprozeß vollendet und sich fertig gemacht hat. Wenn die Philosophie ihr Grau in Grau malt, dann ist eine Gestalt des Lebens alt geworden, und mit Grau in Grau läßt sie sich nicht verjüngen, sondern nur erkennen; die Eule der Minerva beginnt erst mit der einbrechenden Dämmerung ihren Flug.',
    historicalDe:
      'Die Eule der Minerva beginnt erſt mit der einbrechenden Dämmerung ihren Flug.',
    textEn:
      'One more word about issuing instructions on how the world ought to be: philosophy always arrives too late for that. As the thought of the world, it appears only after actuality has completed its formative process and made itself ready. When philosophy paints its gray in gray, a shape of life has grown old, and with gray in gray it cannot be rejuvenated, only understood; the owl of Minerva begins its flight only with the falling of dusk.',
    concepts: ['wirklichkeit', 'vernunft', 'geist'],
  },
  {
    id: 'pr-4',
    workId: 'pr',
    sectionId: 'pr-recht-moral',
    titleDe: '§ 4: Der Boden des Rechts ist der freie Wille',
    titleEn: '§ 4: The Ground of Right is the Free Will',
    layer: 'haupttext',
    ref: { gw: 'GW 14,1:31', twa: 'TWA 7:46', paragraph: 'PR § 4', lines: '31.4–14', year: 1820 },
    lineStart: 4,
    textDe:
      'Der Boden des Rechts ist überhaupt das Geistige, und seine nähere Stelle und Ausgangspunkt der Wille, welcher frei ist, so daß die Freiheit seine Substanz und Bestimmung ausmacht, und das Rechtssystem das Reich der verwirklichten Freiheit, die Welt des Geistes aus ihm selbst hervorgebracht, als eine zweite Natur, ist.',
    textEn:
      'The ground of right is in general the realm of spirit, and its precise starting point is the will, which is free—so that freedom constitutes its substance and vocation, and the system of right is the realm of actualized freedom, the world of spirit produced out of itself as a second nature.',
    concepts: ['freiheit', 'geist', 'sittlichkeit'],
  },
  {
    id: 'pr-36',
    workId: 'pr',
    sectionId: 'pr-recht-moral',
    titleDe: '§ 36: Das Rechtsgebot der Persönlichkeit',
    titleEn: '§ 36: The Commandment of Right',
    layer: 'haupttext',
    ref: { gw: 'GW 14,1:51', twa: 'TWA 7:95', paragraph: 'PR § 36', lines: '51.8–14', year: 1820 },
    lineStart: 8,
    textDe:
      'Die Persönlichkeit enthält überhaupt die Rechtsfähigkeit und macht den Begriff und die selbst abstrakte Grundlage des abstrakten und daher formellen Rechts aus. Das Rechtsgebot ist daher: sei eine Person und respektiere die anderen als Personen.',
    textEn:
      'Personality contains in general the capacity for rights and forms the concept and abstract foundation of abstract, formal right. The commandment of right is therefore: be a person and respect others as persons.',
    concepts: ['anerkennung', 'freiheit'],
    parallels: [
      {
        targetPassageId: 'phg-hk-1',
        relation: 'parallele',
        noteDe: 'Rechtsform der wechselseitigen Anerkennung aus der Phänomenologie.',
        noteEn: 'Juridical expression of reciprocal recognition from the Phenomenology.',
        similarity: 0.77,
      },
    ],
  },
  {
    id: 'pr-135',
    workId: 'pr',
    sectionId: 'pr-recht-moral',
    titleDe: '§ 135 Anmerkung: Kritik des bloßen moralischen Formalismus',
    titleEn: '§ 135 Remark: Critique of Empty Moral Formalism',
    layer: 'anmerkung',
    ref: { gw: 'GW 14,1:118–119', twa: 'TWA 7:252–254', paragraph: 'PR § 135 A', lines: '118.15–119.12', year: 1820 },
    lineStart: 15,
    textDe:
      'So wesentlich es ist, die reine unbedingte Selbstbestimmung des Willens als die Wurzel der Pflicht hervorzuheben, so sehr wird durch das Festhalten des bloß moralischen Standpunkts, der nicht in den Begriff der Sittlichkeit übergeht, jener Gewinn zu einem leeren Formalismus herabgesetzt. Aus bloßer Widerspruchsfreiheit läßt sich ohne vorausgesetzte Institutionen keine bestimmte Pflicht ableiten.',
    textEn:
      'Essential as it is to highlight the pure unconditional self-determination of the will as the root of duty, clinging to the purely moral standpoint without advancing to ethical life reduces that achievement to empty formalism. From mere non-contradiction alone, without presupposed social institutions, no concrete duty can be derived.',
    concepts: ['moralitaet', 'sittlichkeit', 'verstand'],
  },
  {
    id: 'pr-142',
    workId: 'pr',
    sectionId: 'pr-sittlichkeit',
    titleDe: '§ 142: Begriff der Sittlichkeit',
    titleEn: '§ 142: Concept of Ethical Life (Sittlichkeit)',
    layer: 'haupttext',
    ref: { gw: 'GW 14,1:137', twa: 'TWA 7:292', paragraph: 'PR § 142', lines: '137.4–15', year: 1820 },
    lineStart: 4,
    textDe:
      'Die Sittlichkeit ist die Idee der Freiheit, als das lebendige Gute, das in dem Selbstbewußtsein sein Wissen, Wollen und durch dessen Handeln seine Wirklichkeit, sowie dieses an dem sittlichen Sein seine an und für sich seiende Grundlage und bewegenden Zweck hat — der zur vorhandenen Welt und zur Natur des Selbstbewußtseins gewordene Begriff der Freiheit.',
    textEn:
      'Ethical life (Sittlichkeit) is the Idea of freedom as the living good that has its knowledge, volition, and actuality in self-consciousness and its action—just as self-consciousness has its absolute foundation and moving purpose in ethical being: the concept of freedom become the existing world and the nature of self-consciousness.',
    concepts: ['sittlichkeit', 'freiheit', 'wirklichkeit', 'idee'],
  },
  {
    id: 'pr-182-z',
    workId: 'pr',
    sectionId: 'pr-sittlichkeit',
    titleDe: '§ 182 Zusatz: Die bürgerliche Gesellschaft als System der Bedürfnisse',
    titleEn: '§ 182 Addition: Civil Society as System of Needs',
    layer: 'zusatz',
    witness: 'Nachschrift Eduard Gans / Hotho (TWA 7:339)',
    ref: { gw: 'TWA 7:339', twa: 'TWA 7:339–340', paragraph: 'PR § 182 Z', lines: '339.1–16', year: 1820 },
    lineStart: 1,
    textDe:
      'Die bürgerliche Gesellschaft ist die Differenz, welche zwischen die Familie und den Staat tritt. In ihr ist jeder sich selbst Zweck, alles andere ist ihm nichts; aber ohne Beziehung auf andere kann er den Umfang seiner Zwecke nicht erreichen. So vermittelt sich die selbstsüchtige Besonderheit durch Arbeit und Austausch zu einer allseitigen Abhängigkeit.',
    textEn:
      'Civil society is the sphere of difference stepping between the family and the state. Within it, each individual is an end to himself; yet without relating to others he cannot achieve the full scope of his ends. Self-interested particularity thus mediates itself through labor and exchange into universal interdependence.',
    concepts: ['sittlichkeit', 'vermittlung', 'freiheit'],
    apparatus: [
      {
        id: 'pr-182-z-a1',
        kind: 'zusatz-quelle',
        label: 'Z · Gans / Hotho',
        lemma: 'Zusatz (Vorlesungsnachschrift)',
        textDe: 'Von Eduard Gans (1833) aus den Mitschriften von H. G. Hotho (1822/23) und K. G. v. Griesheim (1824/25) zusammengestellt.',
        textEn: 'Compiled by Eduard Gans (1833) from lecture transcripts by H. G. Hotho (1822/23) and K. G. v. Griesheim (1824/25).',
        witness: 'Hotho / Griesheim',
      },
    ],
  },
  {
    id: 'pr-257',
    workId: 'pr',
    sectionId: 'pr-sittlichkeit',
    titleDe: '§ 257–258: Der Staat als Wirklichkeit der sittlichen Idee',
    titleEn: '§ 257–258: The State as Actuality of the Ethical Idea',
    layer: 'haupttext',
    ref: { gw: 'GW 14,1:201', twa: 'TWA 7:398–399', paragraph: 'PR § 257–258', lines: '201.3–18', year: 1820 },
    lineStart: 3,
    textDe:
      'Der Staat ist die Wirklichkeit der sittlichen Idee — der sittliche Geist, als der offenbare, sich selbst deutliche, substantielle Wille, der sich denkt und weiß und das, was er weiß und insofern er es weiß, vollführt. Der Staat ist nicht bloß ein Not- und Verstandesstaat zur Eigentumssicherung, sondern die Wirklichkeit der konkreten Freiheit.',
    textEn:
      'The state is the actuality of the ethical Idea—ethical spirit as the manifest, self-transparent substantial will that thinks and knows itself and accomplishes what it knows. The state is not merely an external police or contract arrangement for protecting property, but the actuality of concrete freedom.',
    concepts: ['sittlichkeit', 'wirklichkeit', 'freiheit', 'geist'],
  },
  {
    id: 'pr-340',
    workId: 'pr',
    sectionId: 'pr-sittlichkeit',
    titleDe: '§ 340–342: Die Weltgeschichte ist das Weltgericht',
    titleEn: '§ 340–342: World History is the World’s Court of Judgment',
    layer: 'haupttext',
    ref: { gw: 'GW 14,1:273', twa: 'TWA 7:503', paragraph: 'PR § 340–342', lines: '273.5–18', year: 1820 },
    lineStart: 5,
    textDe:
      'Im Verhältnis der Staaten zueinander tritt der Weltgeist hervor, dessen Recht das allerhöchste ist: die Weltgeschichte ist das Weltgericht. Sie ist nicht das bloße Gericht seiner Macht, sondern die notwendige Entwicklung der Momente der Vernunft und damit des Selbstbewußtseins und der Freiheit des Geistes.',
    textEn:
      'In the interplay of states, World Spirit emerges, exercising the highest right of all: world history is the world’s court of judgment. It is not the verdict of blind might, but the necessary unfolding of reason’s moments and thus of spirit’s self-consciousness and freedom.',
    concepts: ['geist', 'vernunft', 'freiheit'],
    parallels: [
      {
        targetPassageId: 'vpg-1',
        relation: 'aufhebung',
        noteDe: 'Entfaltet in den Berliner Vorlesungen über die Philosophie der Geschichte.',
        noteEn: 'Expanded in the Berlin Lectures on the Philosophy of World History.',
        similarity: 0.88,
      },
    ],
  },

  // ==================== BERLINER VORLESUNGEN (1820–1831) ====================
  {
    id: 'vpg-1',
    workId: 'vpg',
    sectionId: 'vpg-einleitung',
    titleDe: 'Vernunft in der Geschichte & Fortschritt im Bewußtsein der Freiheit',
    titleEn: 'Reason in History & Progress in the Consciousness of Freedom',
    layer: 'zusatz',
    witness: 'Vorlesungen 1822–1831 (TWA 12:20–32)',
    ref: { gw: 'GW 18:141', twa: 'TWA 12:20–32', lines: '20.5–32.14', year: 1822 },
    lineStart: 5,
    textDe:
      'Der einzige Gedanke, den die Philosophie mitbringt, ist der einfache Gedanke der Vernunft, daß die Vernunft die Welt beherrsche, daß es also auch in der Weltgeschichte vernünftig zugegangen sei. Die Weltgeschichte ist der Fortschritt im Bewußtsein der Freiheit — ein Fortschritt, den wir in seiner Notwendigkeit zu erkennen haben.',
    textEn:
      'The sole thought philosophy brings with it is the simple thought of reason: that reason governs the world, and that world history has therefore proceeded rationally. World history is the progress in the consciousness of freedom—a progress we must comprehend in its inner necessity.',
    concepts: ['vernunft', 'freiheit', 'geist'],
  },
  {
    id: 'vpg-2',
    workId: 'vpg',
    sectionId: 'vpg-einleitung',
    titleDe: 'Leidenschaft und die List der Vernunft',
    titleEn: 'Passion and the Cunning of Reason',
    layer: 'zusatz',
    witness: 'Vorlesungen 1822–1831 (TWA 12:38–49)',
    ref: { gw: 'GW 18:165', twa: 'TWA 12:38–49', lines: '38.12–49.18', year: 1822 },
    lineStart: 12,
    textDe:
      'Wir müssen überhaupt sagen, daß nichts Großes in der Welt ohne Leidenschaft vollbracht worden ist. Das ist die List der Vernunft zu nennen, daß sie die Leidenschaften für sich wirken läßt, wobei das, durch was sie sich in Existenz setzt, Einbuße erleidet und Schaden trägt — denn es ist die Erscheinung, von der ein Teil nichtig, ein Teil affirmativ ist.',
    textEn:
      'We may affirm without hesitation that nothing great in the world has ever been accomplished without passion. This may be called the cunning of reason: that it lets human passions work on its behalf, while the finite agents through which it brings itself into existence suffer loss and injury.',
    concepts: ['list-der-vernunft', 'vernunft', 'geist'],
  },
  {
    id: 'va-1',
    workId: 'va',
    sectionId: 'va-einleitung',
    titleDe: 'Das Schöne als das sinnliche Scheinen der Idee',
    titleEn: 'Beauty as the Sensuous Shining of the Idea',
    layer: 'zusatz',
    witness: 'H. G. Hotho (TWA 13:151)',
    ref: { gw: 'GW 28,1:320', twa: 'TWA 13:151', lines: '151.4–18', year: 1823 },
    lineStart: 4,
    textDe:
      'Das Schöne bestimmt sich als das sinnliche Scheinen der Idee. Denn das Sinnliche und Objektive überhaupt bewahrt in der Schönheit keine Selbstständigkeit in sich, sondern hat die Unmittelbarkeit seines Seins aufzugeben, da dies Sein nur Dasein und Objektivität des Begriffs ist.',
    textEn:
      'Beauty defines itself as the sensuous shining of the Idea. For in beauty, what is sensuous and objective retains no isolated independence, but yields its bare immediacy so that it becomes the luminous presence and objectivity of the Concept.',
    concepts: ['sinnliches-scheinen', 'idee', 'begriff'],
  },
  {
    id: 'va-2',
    workId: 'va',
    sectionId: 'va-einleitung',
    titleDe: 'Die These vom „Ende der Kunst“',
    titleEn: 'The “End of Art” Thesis',
    layer: 'zusatz',
    witness: 'H. G. Hotho (TWA 13:25)',
    ref: { gw: 'GW 28,1:222', twa: 'TWA 13:25', lines: '25.8–22', year: 1823 },
    lineStart: 8,
    textDe:
      'In allen diesen Beziehungen ist und bleibt die Kunst nach der Seite ihrer höchsten Bestimmung für uns ein Vergangenes. Damit hat sie für uns auch die echte Wahrheit und Lebendigkeit verloren und ist mehr in unsere Vorstellung verlegt, als daß sie in der Wirklichkeit ihre frühere Notwendigkeit behauptete; die Wissenschaft der Kunst ist darum in unserer Zeit noch viel mehr Bedürfnis als zu den Zeiten, in welchen die Kunst für sich schon volle Befriedigung gewährte.',
    textEn:
      'In all these respects, art, considered in its highest vocation, is and remains for us a thing of the past. It has thereby moved into the realm of reflective thought rather than holding supreme authority on its own; hence the philosophy of art is a far deeper need in our age than in epochs when art by itself yielded full spiritual satisfaction.',
    concepts: ['sinnliches-scheinen', 'vorstellung', 'geist'],
  },
  {
    id: 'vpr-1',
    workId: 'vpr',
    sectionId: 'vpr-begriff',
    titleDe: 'Religion und Philosophie: Vorstellung und Begriff',
    titleEn: 'Religion and Philosophy: Representation and Concept',
    layer: 'zusatz',
    witness: 'Berliner Vorlesungen 1821–1831 (TWA 16–17)',
    ref: { gw: 'GW 29,1:92', twa: 'TWA 17:291–295', lines: '291.6–24', year: 1824 },
    lineStart: 6,
    textDe:
      'Religion und Philosophie haben denselben ewigen Gegenstand — die Wahrheit und den absoluten Geist — doch in verschiedener Form: die Religion im Element der bildhaften Vorstellung und Andacht, die Philosophie im reinen Begriff. Auch der tiefste Schmerz — „Gott selbst ist tot“ — ist Moment der göttlichen Natur selbst, die durch den Tod des Todes zur Versöhnung aufersteht.',
    textEn:
      'Religion and philosophy share the same eternal object—truth and absolute spirit—yet in distinct forms: religion in pictorial representation and devotion, philosophy in the pure Concept. Even the deepest anguish—“God himself is dead”—is a moment within the divine nature itself, rising through the negation of negation to reconciliation.',
    concepts: ['vorstellung', 'begriff', 'negativitaet', 'geist'],
  },
  {
    id: 'vgp-1',
    workId: 'vgp',
    sectionId: 'vgp-einleitung',
    titleDe: 'Heraklit und die Logik in der Geschichte der Philosophie',
    titleEn: 'Heraclitus and Logic in the History of Philosophy',
    layer: 'zusatz',
    witness: 'K. L. Michelet (TWA 18:320)',
    ref: { gw: 'GW 30,1:145', twa: 'TWA 18:320', lines: '320.4–18', year: 1825 },
    lineStart: 4,
    textDe:
      'Hier sehen wir Land; es ist kein Satz des Heraklit, den ich nicht in meine Logik aufgenommen. Die Aufeinanderfolge der Systeme der Philosophie in der Geschichte ist dieselbe wie die Aufeinanderfolge in der logischen Ableitung der Begriffsbestimmungen der Idee.',
    textEn:
      'Here we see land: there is not a single proposition of Heraclitus that I have not taken up into my Logic. The historical succession of philosophical systems mirrors the logical derivation of the conceptual determinations of the Idea.',
    concepts: ['sein-nichts-werden', 'idee', 'begriff', 'aufhebung'],
  },
];
