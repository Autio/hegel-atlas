import type { Passage } from '../types/hegel';

export const PASSAGES_PART_1: Passage[] = [
  // ==================== DIFFERENZSCHRIFT (1801) ====================
  {
    id: 'diff-1',
    workId: 'diff',
    sectionId: 'diff-beduerfnis',
    titleDe: 'Entzweiung als Quell des Bedürfnisses der Philosophie',
    titleEn: 'Bifurcation as the Source of the Need for Philosophy',
    layer: 'haupttext',
    ref: { gw: 'GW 4:12', twa: 'TWA 2:20', lines: '12.14–13.4', year: 1801 },
    lineStart: 14,
    textDe:
      'Entzweiung ist der Quell des Bedürfnisses der Philosophie, und als Bildung des Zeitalters die unfreie gegebene Seite der Gestalt. Wenn die Macht der Vereinigung aus dem Leben der Menschen verschwindet und die Gegensätze ihre lebendige Beziehung und Wechselwirkung verloren haben, entsteht das Bedürfnis der Philosophie.',
    historicalDe:
      'Entzweyung ist der Quell des Bedürfniſſes der Philoſophie, und als Bildung des Zeitalters die unfreye gegebene Seite der Geſtalt.',
    textEn:
      'Bifurcation (Entzweiung) is the source of the need for philosophy, and as the culture of an epoch it is the unfree, given side of its form. Whenever the power of unification vanishes from human life and oppositions lose their living relation and reciprocity, the need for philosophy arises.',
    concepts: ['verstand', 'vernunft', 'spekulativ'],
    apparatus: [
      {
        id: 'diff-1-a1',
        kind: 'erlaeuterung',
        label: 'E 1',
        lemma: 'Entzweiung',
        textDe: 'In der Jenaer Differenzschrift (1801) reagiert Hegel auf die Dualismen der Aufklärung und der Reflexionsphilosophie (Kant, Jacobi, Fichte): Subjekt gegen Objekt, Freiheit gegen Natur, Verstand gegen Sinnlichkeit.',
        textEn: 'In the 1801 Jena Difference Essay, Hegel responds to the dualisms of reflective philosophy (Kant, Jacobi, Fichte): subject vs. object, freedom vs. nature, intellect vs. sensibility.',
      },
    ],
    parallels: [
      {
        targetPassageId: 'phg-vor-3',
        relation: 'aufhebung',
        noteDe: 'Später in der Phänomenologie wird die Trennungskraft des Verstandes als notwendige „ungeheure Macht des Negativen“ gewürdigt.',
        noteEn: 'Later in the Phenomenology, understanding’s power of separation is elevated into the necessary “tremendous power of the negative.”',
        similarity: 0.78,
      },
    ],
  },
  {
    id: 'diff-2',
    workId: 'diff',
    sectionId: 'diff-beduerfnis',
    titleDe: 'Aufgabe der Philosophie: Konstruktion des Absoluten',
    titleEn: 'Task of Philosophy: Constructing the Absolute for Consciousness',
    layer: 'haupttext',
    ref: { gw: 'GW 4:16', twa: 'TWA 2:25', lines: '16.5–19', year: 1801 },
    lineStart: 5,
    textDe:
      'Die notwendige Entzweiung ist ein Faktor des Lebens, das ewig entgegensetzend sich bildet; die Totalität ist in der höchsten Lebendigkeit nur durch Wiederherstellung aus der höchsten Trennung möglich. Die Spekulation hebt die starren Gegensätze des Verstandes auf, ohne den Unterschied zu tilgen.',
    textEn:
      'Necessary bifurcation is a factor of life, which forever forms itself through opposition; totality in its highest vitality is possible only through restoration out of the deepest separation. Speculation sublates the rigid oppositions of understanding without erasing difference.',
    concepts: ['spekulativ', 'aufhebung', 'verstand', 'vernunft'],
    parallels: [
      {
        targetPassageId: 'enz-82',
        relation: 'parallele',
        noteDe: 'Systematische Weiterführung in Enz § 82 als positiv-vernünftige Seite des Logischen.',
        noteEn: 'Systematic continuation in Enz § 82 as the positively rational side of Logic.',
        similarity: 0.84,
      },
    ],
  },

  // ==================== PHÄNOMENOLOGIE DES GEISTES (1807) ====================
  {
    id: 'phg-vor-1',
    workId: 'phg',
    sectionId: 'phg-vorrede',
    titleDe: 'Das Wahre ist das Ganze',
    titleEn: 'The True is the Whole',
    layer: 'vorrede',
    ref: { gw: 'GW 9:19', twa: 'TWA 3:24', paragraph: '§ 20', lines: '19.12–23', year: 1807 },
    lineStart: 12,
    textDe:
      'Das Wahre ist das Ganze. Das Ganze aber ist nur das durch seine Entwicklung sich vollendende Wesen. Es ist von dem Absoluten zu sagen, daß es wesentlich Resultat, daß es erst am Ende das ist, was es in Wahrheit ist; und hierin eben besteht seine Natur, Wirkliches, Subjekt oder Sichselbstwerden zu sein.',
    historicalDe:
      'Das Wahre iſt das Ganze. Das Ganze aber iſt nur das durch ſeine Entwicklung ſich vollendende Weſen.',
    textEn:
      'The true is the whole. Yet the whole is nothing other than the essence completing itself through its own development. Of the Absolute it must be said that it is essentially a result, that only at the end is it what it truly is; and precisely in this consists its nature: to be actual, subject, or self-becoming.',
    concepts: ['absolutes-wissen', 'wirklichkeit', 'vermittlung', 'geist'],
    apparatus: [
      {
        id: 'phg-vor-1-a1',
        kind: 'erlaeuterung',
        label: 'E 1',
        lemma: 'Resultat',
        textDe: 'Gegen Schellings intellektuelle Anschauung („die Nacht, worin alle Kühe schwarz sind“) besteht Hegel darauf, daß Wahrheit nicht als unmittelbarer Anfang, sondern nur als vermittelter Gesamtprozeß begriffen wird.',
        textEn: 'Against Schelling’s immediate intellectual intuition, Hegel insists that truth cannot be given as a bare axiom; it is grasped only as a mediated process including its entire path.',
      },
    ],
    parallels: [
      {
        targetPassageId: 'phg-aw-2',
        relation: 'aufhebung',
        noteDe: 'Im Schlußkapitel („Absolutes Wissen“) wird die Vorrede rückblickend als begriffene Erinnerung eingelöst.',
        noteEn: 'In the closing chapter (Absolute Knowing), the Preface’s thesis is redeemed as comprehended recollection.',
        similarity: 0.86,
      },
    ],
  },
  {
    id: 'phg-vor-2',
    workId: 'phg',
    sectionId: 'phg-vorrede',
    titleDe: 'Substanz ebensosehr als Subjekt',
    titleEn: 'Substance Equally as Subject',
    layer: 'vorrede',
    ref: { gw: 'GW 9:18', twa: 'TWA 3:22–23', paragraph: '§ 17–18', lines: '18.3–17', year: 1807 },
    lineStart: 3,
    textDe:
      'Es kommt nach meiner Einsicht, welche sich nur durch die Darstellung des Systems selbst rechtfertigen muß, alles darauf an, das Wahre nicht als Substanz, sondern ebensosehr als Subjekt aufzufassen und auszudrücken. Die lebendige Substanz ist das Sein, welches in Wahrheit Subjekt ist — Bewegung des Sichselbstsetzens und der Vermittlung des Sichanderswerdens mit sich selbst.',
    textEn:
      'Everything depends, in my view—which can be justified only by the exposition of the system itself—on grasping and expressing the true not merely as substance, but equally as subject. Living substance is being that is in truth subject: the movement of self-positing and the mediation of becoming other to itself with itself.',
    concepts: ['begriff', 'vermittlung', 'an-sich-fuer-sich', 'geist'],
    apparatus: [
      {
        id: 'phg-vor-2-a1',
        kind: 'verweis',
        label: 'V 1',
        lemma: 'Substanz … Subjekt',
        textDe: 'Programmatische Vermittlung zwischen Spinozas Substanz-Monismus und Kants/Fichtes Subjektivitätsprinzip.',
        textEn: 'Programmatic synthesis of Spinoza’s substance monism and Kant/Fichte’s principle of self-determining subjectivity.',
        targetPassageId: 'wdl-idee-1',
      },
    ],
    parallels: [
      {
        targetPassageId: 'wdl-idee-1',
        relation: 'aufhebung',
        noteDe: 'In der Begriffslogik vollzieht sich der Übergang von der Substanz (Wesenslogik) zur Freiheit des Subjekts (Begriff).',
        noteEn: 'In the Logic of the Concept, substance (Essence) formally transitions into the freedom of the subject (Concept).',
        similarity: 0.82,
      },
    ],
  },
  {
    id: 'phg-vor-3',
    workId: 'phg',
    sectionId: 'phg-vorrede',
    titleDe: 'Das Bekannte und die ungeheure Macht des Negativen',
    titleEn: 'The Familiar and the Tremendous Power of the Negative',
    layer: 'vorrede',
    ref: { gw: 'GW 9:27–28', twa: 'TWA 3:35–36', paragraph: '§ 31–32', lines: '27.18–28.14', year: 1807 },
    lineStart: 18,
    textDe:
      'Das Bekannte überhaupt ist darum, weil es bekannt ist, nicht erkannt. Die Tätigkeit des Scheidens ist die Kraft und Arbeit des Verstandes, der verwundersamsten und größten, oder vielmehr der absoluten Macht. Doch gewinnt der Geist seine Wahrheit nur, indem er in der absoluten Zerrissenheit sich selbst findet — indem er dem Negativen ins Angesicht schaut und bei ihm verweilt.',
    textEn:
      'What is familiar is not for that reason genuinely known. The activity of separating is the energy and labor of the understanding, the most astonishing and mightiest power. Yet spirit attains its truth only by finding itself in utter dismemberment—by looking the negative squarely in the face and tarrying with it.',
    concepts: ['verstand', 'negativitaet', 'geist', 'aufhebung'],
    parallels: [
      {
        targetPassageId: 'enz-79',
        relation: 'parallele',
        noteDe: 'Systematische Gliederung von Verstand und negativer Dialektik in Enzyklopädie § 79–81.',
        noteEn: 'Systematic articulation of understanding and negative dialectic in Encyclopedia § 79–81.',
        similarity: 0.85,
      },
    ],
  },
  {
    id: 'phg-vor-4',
    workId: 'phg',
    sectionId: 'phg-vorrede',
    titleDe: 'Der spekulative Satz',
    titleEn: 'The Speculative Proposition',
    layer: 'vorrede',
    ref: { gw: 'GW 9:43–45', twa: 'TWA 3:59–61', paragraph: '§ 61–63', lines: '43.11–44.8', year: 1807 },
    lineStart: 11,
    textDe:
      'Im spekulativen Satze wird die gewöhnliche Form des Urteils, worin einem ruhenden Subjekt äußerlich Prädikate angeheftet werden, zerstört. Das Denken erfährt einen Gegenstoß: indem es im Prädikat die Substanz selbst findet, wird es zum Subjekt zurückgeworfen und gezwungen, den Rhythmus des Begriffs selbst mitzuvollziehen.',
    textEn:
      'In the speculative proposition, the ordinary judgment-form that attaches external predicates to a fixed subject breaks down. Thought suffers a counter-thrust: finding the very substance inside the predicate, it is thrown back to the subject and compelled to enact the conceptual rhythm itself.',
    concepts: ['spekulativ', 'begriff', 'vernunft'],
    parallels: [
      {
        targetPassageId: 'enz-82',
        relation: 'parallele',
        noteDe: 'Vgl. Enz § 82 über das positiv-vernünftige (spekulative) Auffassen der Einheit entgegengesetzter Bestimmungen.',
        noteEn: 'Compare Enz § 82 on positively rational (speculative) comprehension of opposite determinations.',
        similarity: 0.81,
      },
    ],
  },
  {
    id: 'phg-sg-1',
    workId: 'phg',
    sectionId: 'phg-sinnlich',
    titleDe: 'Die sinnliche Gewißheit: Das Diese, Hier und Jetzt',
    titleEn: 'Sense-Certainty: The This, Here, and Now',
    layer: 'haupttext',
    ref: { gw: 'GW 9:63–64', twa: 'TWA 3:82–84', paragraph: '§ 90–95', lines: '63.5–22', year: 1807 },
    lineStart: 5,
    textDe:
      'Die sinnliche Gewißheit erscheint zunächst als die reichste und wahrhafteste Erkenntnis, weil sie vom Gegenstand noch nichts weggelassen hat. In Wahrheit aber gibt sie sich selbst als die abstrakteste und ärmste Wahrheit aus: sie sagt von dem, was sie weiß, nur dies aus: es ist. Auf die Frage „Was ist das Jetzt?“ antworten wir etwa: das Jetzt ist die Nacht — schreiben wir diese Wahrheit auf, so ist sie am Mittag schal geworden.',
    textEn:
      'Sense-certainty initially appears as the richest and truest knowledge, having omitted nothing from its object. In truth, however, it reveals itself as the most abstract and impoverished truth: of what it knows it says only “it is.” Asked “What is the Now?”, we answer “Now is night”; write that truth down, and by noon it has gone stale.',
    concepts: ['vermittlung', 'negativitaet', 'begriff'],
    parallels: [
      {
        targetPassageId: 'wdl-snw-1',
        relation: 'parallele',
        noteDe: 'Die leere Unmittelbarkeit des „Es ist“ in der sinnlichen Gewißheit korrespondiert dem reinen Sein am Anfang der Logik.',
        noteEn: 'The bare immediacy of “it is” in Sense-Certainty corresponds to pure Being at the opening of the Logic.',
        similarity: 0.79,
      },
    ],
  },
  {
    id: 'phg-sg-2',
    workId: 'phg',
    sectionId: 'phg-sinnlich',
    titleDe: 'Die göttliche Natur der Sprache',
    titleEn: 'The Divine Nature of Language',
    layer: 'haupttext',
    ref: { gw: 'GW 9:65–66', twa: 'TWA 3:85–92', paragraph: '§ 97–110', lines: '65.10–25', year: 1807 },
    lineStart: 10,
    textDe:
      'Das Jetzt erhält sich, aber als ein solches, das nicht Nacht ist; es ist ein Allgemeines. Wir sprechen das Sinnliche als ein Allgemeines aus: die Sprache ist das Wahrhaftere; in ihr widerlegen wir selbst unmittelbar unsere bloße Meinung, weil das unsagbare Einzelne im Aussprechen sich in Allgemeinheit verkehrt.',
    textEn:
      'The Now preserves itself precisely as not-night; it proves to be a universal. Whenever we try to utter the merely singular, language speaks a universal: language is the more truthful, immediately refuting mere private opinion by turning the ineffable particular into universality.',
    concepts: ['vermittlung', 'begriff', 'negativitaet'],
  },
  {
    id: 'phg-hk-1',
    workId: 'phg',
    sectionId: 'phg-herrschaft',
    titleDe: 'Selbstbewußtsein als Anerkanntes',
    titleEn: 'Self-Consciousness as Recognized',
    layer: 'haupttext',
    ref: { gw: 'GW 9:109', twa: 'TWA 3:145', paragraph: '§ 178', lines: '109.2–14', year: 1807 },
    lineStart: 2,
    textDe:
      'Das Selbstbewußtsein ist an und für sich, indem und dadurch, daß es für ein anderes an und für sich ist; d. h. es ist nur als ein Anerkanntes. Erst in der Verdopplung des Selbstbewußtseins innerhalb seiner Einheit tritt der Begriff des Geistes hervor: Ich, das Wir, und Wir, das Ich ist.',
    historicalDe:
      'Das Selbſtbewußtſeyn iſt an und für ſich, indem, und dadurch, daß es für ein anderes an und für ſich iſt; d. h. es iſt nur als ein Anerkanntes.',
    textEn:
      'Self-consciousness exists in and for itself when, and by the fact that, it so exists for another; that is, it exists only in being recognized. Only in this doubling of self-consciousness within its unity does the concept of Spirit appear: an I that is We, and a We that is I.',
    concepts: ['anerkennung', 'geist', 'an-sich-fuer-sich'],
    apparatus: [
      {
        id: 'phg-hk-1-a1',
        kind: 'lesart',
        label: 'L 1',
        lemma: 'Selbſtbewußtſeyn',
        textDe: 'Erstdruck 1807 schreibt durchgängig „Seyn“ und „Selbſtbewußtſeyn“; TWA modernisiert zu „Sein / Selbstbewußtsein“.',
        textEn: 'The 1807 first edition uses historical “Seyn / Selbſtbewußtſeyn”; TWA normalizes to “Sein / Selbstbewußtsein.”',
      },
    ],
    parallels: [
      {
        targetPassageId: 'enz-432',
        relation: 'aufhebung',
        noteDe: 'Berliner Systemfassung der Anerkennungsdialektik in Enzyklopädie § 430–435.',
        noteEn: 'Mature Berlin systematic version of the recognition dialectic in Encyclopedia § 430–435.',
        similarity: 0.93,
      },
      {
        targetPassageId: 'pr-36',
        relation: 'parallele',
        noteDe: 'Rechtsphilosophisches Rechtsgebot der wechselseitigen Personenanerkennung (§ 36).',
        noteEn: 'Philosophy of Right’s commandment of mutual personal recognition (§ 36).',
        similarity: 0.77,
      },
    ],
  },
  {
    id: 'phg-hk-2',
    workId: 'phg',
    sectionId: 'phg-herrschaft',
    titleDe: 'Kampf auf Leben und Tod & Herrschaft',
    titleEn: 'Struggle to the Death & Lordship',
    layer: 'haupttext',
    ref: { gw: 'GW 9:111–113', twa: 'TWA 3:148–151', paragraph: '§ 187–190', lines: '111.15–112.18', year: 1807 },
    lineStart: 15,
    textDe:
      'Nur durch das Daransetzen des Lebens wird die Freiheit bewährt. Doch zerstört der bloße Tod die gesuchte Anerkennung; so gehen aus dem Kampfe zwei entgegengesetzte Gestalten hervor: das selbstständige Bewußtsein des Herrn, dem das Fürsichsein Wesen ist, und das unselbstständige des Knechts, dem das Leben oder das Sein für ein anderes Wesen ist.',
    textEn:
      'Only through staking one’s life is freedom proven. Yet literal death destroys the very recognition sought; thus two opposed shapes emerge from the struggle: the independent consciousness of the lord, whose essence is being-for-itself, and the dependent consciousness of the bondsman, whose essence is life or being-for-another.',
    concepts: ['anerkennung', 'freiheit', 'an-sich-fuer-sich'],
    parallels: [
      {
        targetPassageId: 'enz-432',
        relation: 'parallele',
        noteDe: 'Vgl. Enz § 432–433 über die Einseitigkeit des Kampfes und den Übergang zu Dienst und Zucht.',
        noteEn: 'Compare Enz § 432–433 on the asymmetry of the struggle and transition to service.',
        similarity: 0.91,
      },
    ],
  },
  {
    id: 'phg-hk-3',
    workId: 'phg',
    sectionId: 'phg-herrschaft',
    titleDe: 'Umkehrung der Herrschaft',
    titleEn: 'Reversal of Lordship',
    layer: 'haupttext',
    ref: { gw: 'GW 9:113–114', twa: 'TWA 3:152', paragraph: '§ 192–193', lines: '113.20–114.6', year: 1807 },
    lineStart: 20,
    textDe:
      'Es zeigt sich die Wahrheit der Herrschaft als ihr eigenes Gegenteil: der Herr erhält seine Anerkennung nur von einem unselbstständigen Bewußtsein und wird über das bearbeitete Ding vom Knecht abhängig. Die Wahrheit des selbstständigen Bewußtseins ist demnach das knechtische Bewußtsein.',
    textEn:
      'The truth of lordship proves to be the reverse of what it intended: the lord receives recognition only from a dependent consciousness and relies on the bondsman to mediate the object. The truth of independent consciousness accordingly lies in the servile consciousness.',
    concepts: ['anerkennung', 'negativitaet', 'aufhebung'],
  },
  {
    id: 'phg-hk-4',
    workId: 'phg',
    sectionId: 'phg-herrschaft',
    titleDe: 'Todesfurcht, Dienst und bildende Arbeit',
    titleEn: 'Fear of Death, Service, and Formative Labor',
    layer: 'haupttext',
    ref: { gw: 'GW 9:114–115', twa: 'TWA 3:153–155', paragraph: '§ 194–196', lines: '114.12–115.16', year: 1807 },
    lineStart: 12,
    textDe:
      'Dies Bewußtsein hat nicht um dieses oder jenes, sondern um sein ganzes Wesen Angst gehabt; es hat die Furcht des Todes, des absoluten Herrn, empfunden. Die Arbeit hingegen ist gehemmte Begierde, aufgehaltenes Verschwinden, oder sie bildet: indem der Knecht das Ding formt, schaut er sein eigenes Fürsichsein im bleibenden Werk an und gewinnt einen eigenen Sinn.',
    textEn:
      'This consciousness has been fearful not for this or that particular thing, but for its entire being; it has felt the dread of death, the absolute master. Labor, by contrast, is desire held in check, fleetingness staved off; it forms and shapes: in working upon the object, the bondsman beholds his own independence made durable and acquires a mind of his own.',
    concepts: ['anerkennung', 'entfremdung', 'freiheit', 'an-sich-fuer-sich'],
    parallels: [
      {
        targetPassageId: 'enz-433-z',
        relation: 'parallele',
        noteDe: 'Im Berliner Zusatz (§ 433 Z) deutet Hegel die Zucht des Dienstes als Übergang zur bürgerlichen und politischen Freiheit.',
        noteEn: 'In the Berlin Addition (§ 433 Z), Hegel frames the discipline of service as the gateway to civic freedom.',
        similarity: 0.88,
      },
    ],
  },
  {
    id: 'phg-ub-1',
    workId: 'phg',
    sectionId: 'phg-unglueck',
    titleDe: 'Das in sich entzweite unglückliche Bewußtsein',
    titleEn: 'The Internally Divided Unhappy Consciousness',
    layer: 'haupttext',
    ref: { gw: 'GW 9:121–122', twa: 'TWA 3:163–165', paragraph: '§ 207–210', lines: '121.24–122.14', year: 1807 },
    lineStart: 24,
    textDe:
      'Das unglückliche Bewußtsein ist das Bewußtsein seiner als des gedoppelten, nur widersprechenden Wesens. Es setzt sich selbst als das wandelbare, nichtige Diesseits und projiziert sein eigenes Wesen als das unwandelbare Jenseits außer sich — bis es in der Vermittlung begreift, daß das Allgemeine seine eigene Vernunft ist.',
    textEn:
      'The unhappy consciousness is the awareness of itself as a doubled, self-contradictory nature. It regards itself as the changeable, null here-and-now while projecting its true essence into an unreachable beyond—until mediation reveals that the universal is its own reason.',
    concepts: ['entfremdung', 'widerspruch', 'vernunft'],
    parallels: [
      {
        targetPassageId: 'vpr-1',
        relation: 'aufhebung',
        noteDe: 'Die religiöse Entzweiung wird in der Religionsphilosophie durch die Versöhnung im spekulativen Begriff aufgehoben.',
        noteEn: 'Religious estrangement is sublated in the Philosophy of Religion through reconciliation in the speculative Concept.',
        similarity: 0.76,
      },
    ],
  },
  {
    id: 'phg-aw-1',
    workId: 'phg',
    sectionId: 'phg-absolut',
    titleDe: 'Überwindung der Fremdheit des Gegenstandes',
    titleEn: 'Overcoming the Alienness of the Object',
    layer: 'haupttext',
    ref: { gw: 'GW 9:429–430', twa: 'TWA 3:582–584', paragraph: '§ 798–802', lines: '429.4–19', year: 1807 },
    lineStart: 4,
    textDe:
      'Im absoluten Wissen hat der Geist die Gestalt der Vorstellung abgestreift und weiß sich selbst in der Form des Geistes — als begreifendes Wissen. Die Trennung von Gewißheit und Wahrheit, von Subjekt und Gegenstand ist aufgehoben, weil der Geist im Gegenständlichen seine eigene Entäußerung und Rückkehr erkennt.',
    textEn:
      'In absolute knowing, spirit sheds the shell of picture-thinking (Vorstellung) and knows itself in the shape of spirit—as conceptual cognition. The gulf between certainty and truth, subject and object, is sublated because spirit recognizes objectivity as its own externalization and return.',
    concepts: ['absolutes-wissen', 'vorstellung', 'begriff', 'entfremdung'],
  },
  {
    id: 'phg-aw-2',
    workId: 'phg',
    sectionId: 'phg-absolut',
    titleDe: 'Begriffene Geschichte & Schädelstätte des absoluten Geistes',
    titleEn: 'Comprehended History & Calvary of Absolute Spirit',
    layer: 'haupttext',
    ref: { gw: 'GW 9:433–434', twa: 'TWA 3:590–591', paragraph: '§ 808', lines: '433.25–434.17', year: 1807 },
    lineStart: 25,
    textDe:
      'Das Ziel, das absolute Wissen, oder der sich als Geist wissende Geist hat zu seinem Wege die Erinnerung der Geister, wie sie an ihnen selbst sind und die Organisation ihres Reichs vollbringen. Beide zusammen, die begriffene Geschichte, bilden die Erinnerung und die Schädelstätte des absoluten Geistes — die Wirklichkeit, Wahrheit und Gewißheit seines Throns, ohne den er das leblose Einsame wäre.',
    textEn:
      'The goal, absolute knowing—spirit knowing itself as spirit—takes as its path the recollection (Er-Innerung) of the shapes of spirit as they are in themselves and accomplish the organization of their realm. Both together, comprehended history, form the recollection and the Calvary of absolute spirit—the actuality, truth, and certainty of its throne, without which it would be lifeless solitude.',
    concepts: ['absolutes-wissen', 'geist', 'wirklichkeit', 'aufhebung'],
    apparatus: [
      {
        id: 'phg-aw-2-a1',
        kind: 'erlaeuterung',
        label: 'E 1',
        lemma: 'Erinnerung (Er-Innerung)',
        textDe: 'Hegel spielt auf die doppelte Bedeutung von „Er-Innerung“ an: geschichtliches Gedächtnis und Verinnerlichung (Ins-Innere-Gehen) der durchlaufenen Gestalten.',
        textEn: 'Hegel plays on the double resonance of Er-Innerung: historical remembrance and inwardizing internalization of every past shape of spirit.',
      },
    ],
    parallels: [
      {
        targetPassageId: 'phg-vor-1',
        relation: 'parallele',
        noteDe: 'Schließt den Kreis zurück zur Vorrede („Das Wahre ist das Ganze“).',
        noteEn: 'Closes the circle back to the Preface (“The true is the whole”).',
        similarity: 0.86,
      },
      {
        targetPassageId: 'wdl-snw-1',
        relation: 'aufhebung',
        noteDe: 'Das Resultat des absoluten Wissens eröffnet unmittelbar den Anfang der Wissenschaft der Logik.',
        noteEn: 'The result of absolute knowing immediately opens the threshold of the Science of Logic.',
        similarity: 0.74,
      },
    ],
  },
];
