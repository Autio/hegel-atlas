import type { LexiconEntry } from '../types/hegel';

export const LEXICON: LexiconEntry[] = [
  {
    id: 'aufhebung',
    termDe: 'Aufhebung / aufheben',
    termEn: 'Sublation',
    variants: ['Aufheben', 'aufgehoben', 'aufhebt', 'Aufhebung'],
    category: 'methode',
    shortDefDe: 'Gleichzeitiges Negieren (Beseitigen), Bewahren (Erhalten) und auf eine höhere Stufe Heben.',
    shortDefEn: 'Simultaneously negating (canceling), preserving (retaining), and elevating to a higher logical level.',
    speculativeDe:
      'Für Hegel ist „aufheben“ eines der wichtigsten Worte der deutschen Sprache, weil es in sich selbst eine gedoppelte spekulative Bedeutung trägt: einerseits „ein Ende machen, negieren“, andererseits „aufbewahren, erhalten“. Was aufgehoben wird, verschwindet nicht ins bloße Nichts, sondern wird als ideelles Moment in einer höheren Einheit bewahrt.',
    speculativeEn:
      'For Hegel, aufheben exemplifies the speculative spirit of the German language by uniting two opposite senses: to cancel/negate and to preserve/keep. What is sublated does not vanish into abstract nothingness; it survives as an ideal moment within a richer, more concrete unity.',
    distinctionDe: 'Nicht bloße Zerstörung (Vernichtung) und kein äußerlicher Kompromiß, sondern immanente Selbstbewegung eines Widerspruchs.',
    distinctionEn: 'Neither mere annihilation nor an external compromise, but the immanent resolution of an internal contradiction.',
    translations: [
      { translator: 'A. V. Miller', work: 'PhG / WdL', rendering: 'supersede / sublate' },
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'sublate' },
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'sublate' },
      { translator: 'Brinkmann & Dahlstrom', work: 'Enz I', rendering: 'sublate / suspend' },
    ],
    relatedIds: ['negativitaet', 'widerspruch', 'vermittlung', 'werden'],
    keyPassageIds: ['wdl-aufh-1', 'enz-81', 'enz-88-z'],
  },
  {
    id: 'begriff',
    termDe: 'Begriff',
    termEn: 'Concept / Notion',
    variants: ['Begriff', 'Begriffe', 'Begriffs', 'begreifen', 'Begreifen'],
    category: 'logik',
    shortDefDe: 'Die sich selbst bestimmende, konkrete Einheit von Allgemeinheit, Besonderheit und Einzelheit.',
    shortDefEn: 'The self-determining, concrete unity of universality, particularity, and individuality.',
    speculativeDe:
      'Im Gegensatz zur formellen Logik, die den Begriff als bloß abstrakte, leere Vorstellung im Kopf auffaßt, ist der Begriff bei Hegel das schöpferische Prinzip der Wirklichkeit selbst: die freie Selbstbewegung, in der das Allgemeine sich selbst besondert und im Einzelnen bei sich selbst bleibt.',
    speculativeEn:
      'Unlike formal logic’s view of a concept as an empty mental abstraction, Hegel’s Begriff is the active, self-differentiating structure of intelligibility and reality itself—the universal that particularizes itself and remains at home with itself in the individual.',
    distinctionDe: 'Scharf unterschieden von „Vorstellung“ (bildhaft-äußerlich) und „abstrakter Allgemeinheit“ (bloß gemeinsames Merkmal).',
    distinctionEn: 'Sharply contrasted with Vorstellung (pictorial representation) and abstract universality (mere shared trait).',
    translations: [
      { translator: 'A. V. Miller', work: 'PhG / WdL', rendering: 'Notion' },
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'concept' },
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'concept' },
      { translator: 'H. B. Nisbet', work: 'PR', rendering: 'concept' },
    ],
    relatedIds: ['idee', 'vorstellung', 'vernunft', 'wirklichkeit'],
    keyPassageIds: ['wdl-idee-1', 'phg-vor-2', 'vpr-1'],
  },
  {
    id: 'geist',
    termDe: 'Geist',
    termEn: 'Spirit / Mind',
    variants: ['Geist', 'Geistes', 'Geiste', 'geistig'],
    category: 'geist',
    shortDefDe: 'Das „Ich, das Wir, und Wir, das Ich ist“ — sich selbst wissende Freiheit in Natur, Geschichte und Kultur.',
    shortDefEn: 'The “I that is We and We that is I” — self-knowing freedom realized across consciousness, institutions, and culture.',
    speculativeDe:
      'Geist ist weder eine körperlose Einzelseele noch eine jenseitige Substanz, sondern lebendige, intersubjektive Selbstvermittlung. Er entfaltet sich als subjektiver Geist (Seele, Bewußtsein, Psychologie), objektiver Geist (Recht, Moralität, Sittlichkeit) und absoluter Geist (Kunst, Religion, Philosophie).',
    speculativeEn:
      'Spirit is neither a disembodied private mind nor a transcendent ghost, but living, socially mediated self-consciousness. It unfolds as Subjective Spirit (soul, consciousness, psychology), Objective Spirit (right, morality, ethical life), and Absolute Spirit (art, religion, philosophy).',
    distinctionDe: 'Nicht identisch mit „Seele“ (noch naturgebunden) oder bloßem „Bewußtsein“ (Subjekt-Objekt-Gegensatz).',
    distinctionEn: 'Not reducible to individual “soul” (still bound to nature) or bare “consciousness” (trapped in subject-object opposition).',
    translations: [
      { translator: 'A. V. Miller', work: 'PhG', rendering: 'Spirit' },
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'Spirit' },
      { translator: 'William Wallace', work: 'Enz III', rendering: 'Mind' },
      { translator: 'Michael Inwood', work: 'Enz III', rendering: 'Mind / Spirit' },
    ],
    relatedIds: ['anerkennung', 'sittlichkeit', 'absolutes-wissen', 'freiheit'],
    keyPassageIds: ['phg-hk-1', 'enz-377', 'enz-553', 'phg-aw-2'],
  },
  {
    id: 'anerkennung',
    termDe: 'Anerkennung / Anerkennen',
    termEn: 'Recognition',
    variants: ['Anerkennung', 'Anerkennen', 'anerkannt', 'Anerkanntsein'],
    category: 'geist',
    shortDefDe: 'Die wechselseitige Konstitution von Selbstbewußtsein und Freiheit durch ein anderes Selbstbewußtsein.',
    shortDefEn: 'The reciprocal constitution of self-consciousness and freedom through another self-consciousness.',
    speculativeDe:
      '„Das Selbstbewußtsein ist an und für sich, indem und dadurch, daß es für ein anderes an und für sich ist; d. h. es ist nur als ein Anerkanntes.“ Einseitige Anerkennung (Herrschaft und Knechtschaft) bleibt widersprüchlich und treibt geschichtlich zu wechselseitiger, institutionell gesicherter Anerkennung im Recht und in der Sittlichkeit.',
    speculativeEn:
      'Self-consciousness exists in and for itself only by being acknowledged by another self-consciousness. One-sided recognition (lordship and bondage) collapses under its own asymmetry, driving toward reciprocal, institutionally embodied recognition in right and ethical life.',
    distinctionDe: 'Mehr als bloße Höflichkeit oder psychologische Wertschätzung: ontologische und normative Bedingung personaler Freiheit.',
    distinctionEn: 'More than psychological approval: the ontological and normative condition of personhood and rational agency.',
    translations: [
      { translator: 'A. V. Miller', work: 'PhG', rendering: 'recognition / acknowledgment' },
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'recognition' },
      { translator: 'H. B. Nisbet', work: 'PR', rendering: 'recognition' },
    ],
    relatedIds: ['geist', 'sittlichkeit', 'freiheit', 'entfremdung'],
    keyPassageIds: ['phg-hk-1', 'phg-hk-2', 'enz-432', 'pr-36'],
  },
  {
    id: 'sittlichkeit',
    termDe: 'Sittlichkeit',
    termEn: 'Ethical Life',
    variants: ['Sittlichkeit', 'sittlich', 'sittliche', 'sittlichen'],
    category: 'recht',
    shortDefDe: 'Die zur lebendigen Welt und zur Natur des Selbstbewußtseins gewordene Idee der Freiheit (Familie, bürgerliche Gesellschaft, Staat).',
    shortDefEn: 'The Idea of freedom become the living world and the very nature of self-consciousness (family, civil society, state).',
    speculativeDe:
      'Sittlichkeit überwindet sowohl die bloße Äußerlichkeit des abstrakten Rechts als auch die ohnmächtige Innerlichkeit des bloßen Sollens in der Moralität. In sittlichen Institutionen fallen Pflicht und Recht, subjektive Freiheit und objektive Ordnung zusammen.',
    speculativeEn:
      'Ethical life sublates both the external formalism of abstract right and the empty inwardness of Kantian moral “ought.” Within ethical institutions, duty and right, subjective freedom and objective social order, become concrete and mutually sustaining.',
    distinctionDe: 'Fundamental geschieden von „Moralität“ (individuelles Gewissen, abstrakte Pflicht ohne institutionelle Wirklichkeit).',
    distinctionEn: 'Fundamentally distinct from Moralität (individual conscience and formal duty abstracted from institutional life).',
    translations: [
      { translator: 'H. B. Nisbet', work: 'PR', rendering: 'ethical life' },
      { translator: 'T. M. Knox', work: 'PR', rendering: 'ethical life' },
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'ethical life' },
    ],
    relatedIds: ['moralitaet', 'freiheit', 'wirklichkeit', 'anerkennung'],
    keyPassageIds: ['pr-142', 'pr-182-z', 'pr-257'],
  },
  {
    id: 'moralitaet',
    termDe: 'Moralität',
    termEn: 'Morality',
    variants: ['Moralität', 'moralisch', 'moralische', 'Gewissen'],
    category: 'recht',
    shortDefDe: 'Der Standpunkt des subjektiven Willens, der Absicht, des Gewissens und des abstrakten Sollens.',
    shortDefEn: 'The standpoint of the subjective will, intention, conscience, and abstract moral “ought.”',
    speculativeDe:
      'Hegel würdigt die Moralität als das unverzichtbare Recht des subjektiven Willens, nur das anzuerkennen, was er als gut einsieht — kritisiert aber an Kants kategorischem Imperativ, daß die bloße Form der Widerspruchsfreiheit aus sich keinen konkreten Inhalt der Pflichten erzeugen kann.',
    speculativeEn:
      'Hegel honors morality as the modern right of subjectivity—to acknowledge only what one rationally recognizes as good—while arguing that Kant’s formal test of non-contradiction cannot generate concrete ethical duties without presupposing existing social institutions.',
    distinctionDe: 'Ein notwendiges, aber einseitiges Moment, das erst in der Sittlichkeit seine konkrete Erfüllung findet.',
    distinctionEn: 'A necessary yet one-sided standpoint that finds concrete realization only when sublated into Sittlichkeit.',
    translations: [
      { translator: 'H. B. Nisbet', work: 'PR', rendering: 'morality' },
      { translator: 'T. M. Knox', work: 'PR', rendering: 'morality' },
    ],
    relatedIds: ['sittlichkeit', 'freiheit', 'verstand'],
    keyPassageIds: ['pr-135', 'pr-142'],
  },
  {
    id: 'verstand',
    termDe: 'Verstand',
    termEn: 'Understanding',
    variants: ['Verstand', 'Verstandes', 'verständig', 'Reflexion'],
    category: 'methode',
    shortDefDe: 'Das fixierende, trennende Denken, das Bestimmungen isoliert und in starren Gegensätzen festhält.',
    shortDefEn: 'Analytic, demarcating thought that isolates determinations and holds them fast in rigid oppositions.',
    speculativeDe:
      'Der Verstand ist unverzichtbar für Klarheit und Bestimmtheit („die verwundersamste und größte Macht“), bleibt aber bei endlichen Entweder-Oder-Gegensätzen stehen, bis die Dialektik seine festen Bestimmungen in Bewegung setzt.',
    speculativeEn:
      'Understanding is indispensable for precision and clarity (“the most astonishing and mightiest power”), yet it arrests concepts in rigid either/or binaries until dialectic reveals their internal self-negation.',
    distinctionDe: 'Erste Seite des Logischen (§ 80 Enz), abgegrenzt von der dialektischen und der spekulativen Vernunft.',
    distinctionEn: 'The first moment of the logical (§ 80 Enz), distinct from dialectical negativity and speculative reason.',
    translations: [
      { translator: 'A. V. Miller', work: 'PhG / WdL', rendering: 'Understanding' },
      { translator: 'Brinkmann & Dahlstrom', work: 'Enz I', rendering: 'understanding' },
    ],
    relatedIds: ['vernunft', 'negativitaet', 'spekulativ'],
    keyPassageIds: ['enz-79', 'phg-vor-3', 'diff-1'],
  },
  {
    id: 'vernunft',
    termDe: 'Vernunft',
    termEn: 'Reason',
    variants: ['Vernunft', 'vernünftig', 'Vernünftige', 'Vernünftigen'],
    category: 'methode',
    shortDefDe: 'Das spekulative Begreifen, das die vom Verstand getrennten Gegensätze in ihrer lebendigen Einheit erfaßt.',
    shortDefEn: 'Speculative comprehension that grasps the opposites separated by understanding in their living, dynamic unity.',
    speculativeDe:
      'Vernunft ist bei Hegel kein bloß subjektives Vermögen neben anderen, sondern die objektive Struktur der Wirklichkeit selbst: sowohl negativ-dialektisch (Auflösung starrer Verstandesbestimmungen) als auch positiv-spekulativ (Hervorbringung des Konkreten).',
    speculativeEn:
      'Reason is not merely a private faculty inside the head, but the intelligible architecture of actuality itself—both negatively dialectical (dissolving fixed abstractions) and positively speculative (generating concrete unity).',
    distinctionDe: 'Übersteigt Kants bloß regulative Vernunftideen hin zur objektiven Erkennbarkeit des Wirklichen.',
    distinctionEn: 'Moves beyond Kant’s merely regulative ideas of reason toward objective comprehension of actuality.',
    translations: [
      { translator: 'A. V. Miller', work: 'PhG / WdL', rendering: 'Reason' },
      { translator: 'H. B. Nisbet', work: 'PR', rendering: 'reason / rational' },
    ],
    relatedIds: ['verstand', 'wirklichkeit', 'spekulativ', 'list-der-vernunft'],
    keyPassageIds: ['pr-vor-1', 'enz-82', 'vpg-1'],
  },
  {
    id: 'wirklichkeit',
    termDe: 'Wirklichkeit',
    termEn: 'Actuality',
    variants: ['Wirklichkeit', 'wirklich', 'Wirkliche', 'Wirklichen'],
    category: 'logik',
    shortDefDe: 'Die gewordene Einheit von Wesen und Existenz — nicht bloß zufälliges empirisches Bestehen.',
    shortDefEn: 'The realized unity of essence and existence — not mere contingent empirical existence.',
    speculativeDe:
      'Im berühmten Doppelsatz der Rechtsphilosophie („Was vernünftig ist, das ist wirklich; und was wirklich ist, das ist vernünftig“) meint „wirklich“ gerade nicht jede beliebige bestehende Tatsache (faule Existenz), sondern nur das, worin der Begriff sich notwendig und vernünftig verwirklicht hat.',
    speculativeEn:
      'In the famous Preface dictum (“What is rational is actual; and what is actual is rational”), Wirklichkeit does not rubber-stamp every empirical fact (lazy existence), but designates only what genuinely embodies rational necessity.',
    distinctionDe: 'Streng unterschieden von „Dasein“, „Realität“ und bloßer „Existenz“ (Enz § 6 Anmerkung).',
    distinctionEn: 'Strictly distinguished from bare Dasein, external reality, and contingent Existenz (Enz § 6 Remark).',
    translations: [
      { translator: 'H. B. Nisbet', work: 'PR', rendering: 'actuality / actual' },
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'actuality' },
      { translator: 'Brinkmann & Dahlstrom', work: 'Enz I', rendering: 'actuality' },
    ],
    relatedIds: ['vernunft', 'dasein', 'idee', 'sittlichkeit'],
    keyPassageIds: ['pr-vor-1', 'enz-6'],
  },
  {
    id: 'sein-nichts-werden',
    termDe: 'Sein – Nichts – Werden',
    termEn: 'Being – Nothing – Becoming',
    variants: ['Sein', 'Seyn', 'Nichts', 'Werden'],
    category: 'logik',
    shortDefDe: 'Die Eröffnungstriade der Logik: völlig unbestimmtes reines Sein schlägt unmittelbar in Nichts um; ihre Wahrheit ist das Werden.',
    shortDefEn: 'The opening triad of Logic: utterly indeterminate pure Being passes immediately into Nothing; their truth is Becoming.',
    speculativeDe:
      'Weil das reine Sein ohne jede Bestimmung ist, gibt es in ihm nichts anzuschauen oder zu denken — es ist in der Tat reines Nichts. Doch beide sind ebenso absolut unterschieden; dieses unmittelbare Verschwinden des einen in das andere ist das Werden (Entstehen und Vergehen).',
    speculativeEn:
      'Because pure Being lacks every determination, there is nothing to intuit or think in it—it is in fact pure Nothing. Yet the two remain utterly distinct; this immediate vanishing of each into the other is Becoming (coming-to-be and ceasing-to-be).',
    distinctionDe: 'Kein zeitliches Entstehen aus dem Nichts, sondern die reine logische Genesis der Bestimmtheit.',
    distinctionEn: 'Not a temporal creation ex nihilo, but the pure logical genesis of determinacy itself.',
    translations: [
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'being – nothing – becoming' },
      { translator: 'A. V. Miller', work: 'WdL', rendering: 'Being – Nothing – Becoming' },
    ],
    relatedIds: ['aufhebung', 'dasein', 'negativitaet', 'unendlichkeit'],
    keyPassageIds: ['wdl-snw-1', 'wdl-snw-2', 'enz-86', 'enz-88'],
  },
  {
    id: 'dasein',
    termDe: 'Dasein',
    termEn: 'Determinate Being / Existence',
    variants: ['Dasein', 'Daseyn', 'Daseins'],
    category: 'logik',
    shortDefDe: 'Bestimmtes Sein — das ruhig gewordene Resultat des Werdens, ein Sein mit einem Nichtsein (Qualität).',
    shortDefEn: 'Determinate being — the stabilized result of Becoming, being unified with negation (quality).',
    speculativeDe:
      'Dasein bedeutet bei Hegel wörtlich „Sein an einem gewissen Orte“ bzw. bestimmtes Sein überhaupt: Sein, das eine Bestimmtheit (Realität und Negation) an sich trägt und dadurch Etwas gegenüber einem Anderen ist.',
    speculativeEn:
      'Literally “being-there,” Dasein in Hegel’s Logic is determinate being as such—being bearing a quality (reality joined with negation), which constitutes a Something over against an Other.',
    distinctionDe: 'Nicht Heideggers existenziales menschliches Dasein, sondern eine basale logische Kategorie der Seinslogik.',
    distinctionEn: 'Not Heidegger’s existential human Dasein, but a foundational category of the Doctrine of Being.',
    translations: [
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'existence' },
      { translator: 'A. V. Miller', work: 'WdL', rendering: 'determinate being' },
      { translator: 'Brinkmann & Dahlstrom', work: 'Enz I', rendering: 'existence / being-there' },
    ],
    relatedIds: ['sein-nichts-werden', 'wirklichkeit', 'unendlichkeit'],
    keyPassageIds: ['wdl-unend-1', 'wdl-aufh-1'],
  },
  {
    id: 'widerspruch',
    termDe: 'Widerspruch',
    termEn: 'Contradiction',
    variants: ['Widerspruch', 'Widerspruchs', 'widersprechend', 'widerspricht'],
    category: 'logik',
    shortDefDe: 'Die Wurzel aller Bewegung und Lebendigkeit; nur insofern etwas in sich selbst einen Widerspruch hat, bewegt es sich.',
    shortDefEn: 'The root of all movement and vitality; only insofar as something contains a contradiction within itself does it move and act.',
    speculativeDe:
      'Gegen die formale Logik, die den Widerspruch bloß als Denkfehler verbannt, zeigt die Wesenslogik, daß Identität, Unterschied und Gegensatz notwendig in den Widerspruch treiben — der jedoch nicht im leeren Nichts endet, sondern in den Grund zurückgeht.',
    speculativeEn:
      'Against formal logic’s dismissal of contradiction as mere error, the Doctrine of Essence argues that identity, difference, and opposition inherently culminate in contradiction—which does not collapse into nullity, but resolves into Ground.',
    distinctionDe: 'Kein Freibrief für beliebige logische Fehler („anything goes“), sondern präzise strukturelle Selbstspannung endlicher Bestimmungen.',
    distinctionEn: 'Not a license for arbitrary logical falsehoods, but the precise structural tension of finite determinations.',
    translations: [
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'contradiction' },
      { translator: 'A. V. Miller', work: 'WdL', rendering: 'contradiction' },
    ],
    relatedIds: ['negativitaet', 'aufhebung', 'vernunft'],
    keyPassageIds: ['wdl-wid-1', 'wdl-wid-2', 'enz-81'],
  },
  {
    id: 'negativitaet',
    termDe: 'Negativität / Bestimmte Negation',
    termEn: 'Negativity / Determinate Negation',
    variants: ['Negation', 'Negativität', 'negativ', 'negative'],
    category: 'methode',
    shortDefDe: 'Die produktive Kraft der Negation, die stets Negation eines bestimmten Inhalts ist und daraus einen neuen Begriff hervorbringt.',
    shortDefEn: 'The productive power of negation, always negating a specific content and thereby generating a new, richer determination.',
    speculativeDe:
      'Anders als der Skeptizismus, der im Resultat immer nur das abstrakte Nichts sieht, erkennt die bestimmte Negation, daß das Nichts eines bestimmten Inhalts selbst einen neuen, höheren Inhalt besitzt. Die Negation der Negation ist der Motor der gesamten Dialektik.',
    speculativeEn:
      'Unlike skepticism, which sees only bare emptiness in every refutation, determinate negation recognizes that the negation of a specific content yields a new, more concrete content. Negation of negation is the pulse of dialectic.',
    distinctionDe: 'Unterschieden von bloßer abstrakter Verneinung oder äußerlicher Kritik.',
    distinctionEn: 'Distinguished from bare abstract denial or external fault-finding.',
    translations: [
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'determinate negation' },
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'negativity' },
    ],
    relatedIds: ['aufhebung', 'widerspruch', 'vermittlung'],
    keyPassageIds: ['phg-vor-3', 'enz-81', 'wdl-wid-1'],
  },
  {
    id: 'vermittlung',
    termDe: 'Vermittlung / Unmittelbarkeit',
    termEn: 'Mediation / Immediacy',
    variants: ['Vermittlung', 'vermittelt', 'unmittelbar', 'Unmittelbarkeit'],
    category: 'methode',
    shortDefDe: 'Die Einsicht, daß nichts im Himmel, in der Natur oder im Geiste existiert, das nicht ebenso Unmittelbarkeit wie Vermittlung enthält.',
    shortDefEn: 'The insight that nothing in heaven, nature, or spirit exists without containing both immediacy and mediation.',
    speculativeDe:
      'Was unmittelbar gegeben scheint (wie die sinnliche Gewißheit oder ein unmittelbares Wissen), erweist sich in der Reflexion immer schon als vermittelt durch Sprache, Begriffe und Geschichte — während vollendete Vermittlung sich selbst wieder zu einer neuen, höheren Unmittelbarkeit aufhebt.',
    speculativeEn:
      'Whatever appears purely immediate (like sense-certainty or intuition) turns out under scrutiny to be mediated by language, concepts, and relations—while completed mediation sublates itself into a richer, restored immediacy.',
    distinctionDe: 'Kein statischer Gegensatz: Unmittelbarkeit und Vermittlung sind untrennbare Momente eines einzigen Prozesses.',
    distinctionEn: 'Not a static binary: immediacy and mediation are inseparable moments of a single process.',
    translations: [
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'mediation / immediacy' },
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'mediation / immediacy' },
    ],
    relatedIds: ['aufhebung', 'negativitaet', 'an-sich-fuer-sich'],
    keyPassageIds: ['phg-sg-1', 'phg-vor-2', 'wdl-snw-1'],
  },
  {
    id: 'an-sich-fuer-sich',
    termDe: 'An sich · Für sich · An und für sich',
    termEn: 'In Itself · For Itself · In and For Itself',
    variants: ['an sich', 'für sich', 'an und für sich', 'Fürsichsein'],
    category: 'methode',
    shortDefDe: 'Hegels Grundtrias der Entfaltung: bloße Anlage (an sich), ausdrückliches Selbstverhältnis (für sich), vollbrachte Einheit (an und für sich).',
    shortDefEn: 'Hegel’s core developmental triad: implicit potential (in itself), explicit self-relation (for itself), and fully realized unity (in and for itself).',
    speculativeDe:
      'Ein Eichelkern ist „an sich“ schon eine Eiche, aber noch nicht „für sich“; erst wenn das Implizite sich durch Differenz und Entfaltung ausdrücklich setzt und zu sich zurückkehrt, ist es „an und für sich“ — völlig verwirklicht und sich selbst durchsichtig.',
    speculativeEn:
      'An acorn is “in itself” already an oak, yet not yet “for itself”; only when what is implicit articulates itself through differentiation and returns to itself is it “in and for itself”—fully realized and self-transparent.',
    distinctionDe: 'Kehrt Kants unerkennbares „Ding an sich“ um: das bloße „An sich“ ist bei Hegel nicht das Höchste, sondern das noch Unentwickelte.',
    distinctionEn: 'Inverts Kant’s unknowable “thing-in-itself”: for Hegel, the bare “in-itself” is not the highest reality, but the merely undeveloped.',
    translations: [
      { translator: 'A. V. Miller', work: 'PhG / WdL', rendering: 'in itself / for itself / in and for itself' },
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'in itself / for itself / in and for itself' },
    ],
    relatedIds: ['vermittlung', 'aufhebung', 'geist'],
    keyPassageIds: ['phg-hk-1', 'phg-vor-2', 'enz-377'],
  },
  {
    id: 'unendlichkeit',
    termDe: 'Wahrhafte vs. schlechte Unendlichkeit',
    termEn: 'True vs. Spurious Infinity',
    variants: ['Unendlichkeit', 'unendlich', 'schlechte Unendlichkeit', 'wahrhafte Unendlichkeit'],
    category: 'logik',
    shortDefDe: 'Wahre Unendlichkeit ist kein endloses Immer-Weiter (Progreß), sondern das Bei-sich-selbst-Sein im Anderen (Kreis).',
    shortDefEn: 'True infinity is not an endless “and so on” (bad infinite), but being-at-home-with-oneself in one’s other (a self-closing circle).',
    speculativeDe:
      'Die „schlechte“ Unendlichkeit setzt das Unendliche bloß jenseits des Endlichen und macht es dadurch selbst endlich (begrenzt durch das Endliche). Die wahrhafte Unendlichkeit umgreift das Endliche als sein eigenes Moment; ihr Bild ist nicht die gerade Linie, sondern der in sich zurückgebogene Kreis.',
    speculativeEn:
      '“Spurious” or “bad” infinity places the infinite merely beyond the finite, thereby making it finite too (bounded by what it excludes). True infinity encompasses the finite as its own moment; its image is not an endless line, but a self-returning circle.',
    distinctionDe: 'Grundfigur für Hegels Freiheitsbegriff: frei sein heißt nicht Grenzenlosigkeit, sondern im Anderen bei sich selbst sein.',
    distinctionEn: 'Foundational figure for Hegel’s concept of freedom: being free is not lack of bounds, but being with oneself in the other.',
    translations: [
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'true / spurious infinity' },
      { translator: 'A. V. Miller', work: 'WdL', rendering: 'true / spurious infinite' },
    ],
    relatedIds: ['dasein', 'freiheit', 'begriff'],
    keyPassageIds: ['wdl-unend-1'],
  },
  {
    id: 'idee',
    termDe: 'Idee / Absolute Idee',
    termEn: 'The Idea / Absolute Idea',
    variants: ['Idee', 'absolute Idee', 'Ideen'],
    category: 'logik',
    shortDefDe: 'Die adäquate Einheit von Begriff und Realität — und als absolute Idee die vollständige spekulative Methode selbst.',
    shortDefEn: 'The adequate unity of Concept and reality — and as Absolute Idea, the complete self-knowing speculative method itself.',
    speculativeDe:
      'Anders als ein unerreichbares bloßes Ideal ist die Idee bei Hegel der verwirklichte Begriff. Am Ende der Wissenschaft der Logik hat die absolute Idee keinen neuen gegenständlichen Inhalt mehr außer der Einsicht in die gesamte Methode ihrer eigenen Selbstbewegung.',
    speculativeEn:
      'Unlike an unattainable mere ideal, the Idea for Hegel is the realized Concept. At the close of the Science of Logic, the Absolute Idea has no external content beyond the transparent comprehension of the method of its own self-development.',
    distinctionDe: 'Nicht Platos jenseitiges Urbild und nicht Kants bloß regulative Idee.',
    distinctionEn: 'Neither Plato’s transcendent archetype nor Kant’s merely regulative idea.',
    translations: [
      { translator: 'George di Giovanni', work: 'WdL', rendering: 'the Idea / absolute Idea' },
      { translator: 'Brinkmann & Dahlstrom', work: 'Enz I', rendering: 'Idea' },
    ],
    relatedIds: ['begriff', 'wirklichkeit', 'absolutes-wissen'],
    keyPassageIds: ['wdl-idee-1', 'enz-247', 'va-1'],
  },
  {
    id: 'freiheit',
    termDe: 'Freiheit',
    termEn: 'Freedom',
    variants: ['Freiheit', 'frei', 'freie', 'freien'],
    category: 'recht',
    shortDefDe: 'Bei-sich-selbst-Sein im Anderen — nicht bloße Willkür, sondern vernünftige Selbstbestimmung in Institutionen.',
    shortDefEn: 'Being-with-oneself in another — not arbitrary caprice, but rational self-determination realized in institutions.',
    speculativeDe:
      'Freiheit ist die Substanz des Geistes wie die Schwere die Substanz der Materie ist. Bloße Willkür („tun können, was man will“) bleibt abhängig von zufälligen Trieben; wirkliche Freiheit bildet sich im freien Willen, der die Freiheit selbst will — im Recht, in der Familie, Gesellschaft und im Staat.',
    speculativeEn:
      'Freedom is the substance of spirit just as gravity is the substance of matter. Mere caprice (“doing whatever one pleases”) remains enslaved to arbitrary impulses; genuine freedom is the free will that wills freedom itself within ethical institutions.',
    distinctionDe: 'Abgegrenzt von bloß negativer Freiheit (Abwesenheit von Zwang) und subjektiver Willkür.',
    distinctionEn: 'Contrasted with merely negative liberty (absence of constraint) and arbitrary caprice (Willkür).',
    translations: [
      { translator: 'H. B. Nisbet', work: 'PR', rendering: 'freedom' },
      { translator: 'T. M. Knox', work: 'PR', rendering: 'freedom' },
    ],
    relatedIds: ['sittlichkeit', 'anerkennung', 'unendlichkeit', 'geist'],
    keyPassageIds: ['pr-4', 'pr-142', 'pr-257', 'vpg-1'],
  },
  {
    id: 'spekulativ',
    termDe: 'Spekulativ / Spekulativer Satz',
    termEn: 'Speculative / Speculative Proposition',
    variants: ['spekulativ', 'spekulative', 'Spekulation', 'spekulativen'],
    category: 'methode',
    shortDefDe: 'Das positiv-vernünftige Denken, das Entgegengesetzte in ihrer Einheit faßt und die starre Subjekt-Prädikat-Form sprengt.',
    shortDefEn: 'Positively rational cognition that grasps opposites in their unity and disrupts the static subject-predicate form of ordinary judgment.',
    speculativeDe:
      'Ein spekulativer Satz (wie „Das Wirkliche ist das Vernünftige“ oder „Die Substanz ist Subjekt“) weist kein bloß akzidentelles Prädikat einem festen Subjekt zu, sondern zwingt das Denken in eine Gegenbewegung, in der das Subjekt im Prädikat untergeht und neu begriffen wird.',
    speculativeEn:
      'A speculative proposition (such as “Substance is Subject”) does not attach an external predicate to a fixed subject; it throws thought back into a rhythmic counter-movement in which the subject dissolves into and is reconstituted through its predicate.',
    distinctionDe: 'Hat nichts mit haltloser Spekulation oder Raterei zu tun — im Gegenteil: strengste immanente Begriffsarbeit.',
    distinctionEn: 'Has nothing to do with groundless guesswork; it denotes the most rigorous immanent conceptual comprehension.',
    translations: [
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'speculative' },
      { translator: 'Brinkmann & Dahlstrom', work: 'Enz I', rendering: 'speculative / positively rational' },
    ],
    relatedIds: ['vernunft', 'verstand', 'aufhebung'],
    keyPassageIds: ['enz-82', 'phg-vor-4', 'diff-2'],
  },
  {
    id: 'vorstellung',
    termDe: 'Vorstellung',
    termEn: 'Representation / Picture-Thinking',
    variants: ['Vorstellung', 'Vorstellungen', 'vorstellen'],
    category: 'geist',
    shortDefDe: 'Die bildhafte, noch mit Sinnlichkeit vermischte Denkform — charakteristisch für Alltag und Religion.',
    shortDefEn: 'Pictorial, representational thinking still mixed with sensuous imagery — characteristic of ordinary consciousness and religion.',
    speculativeDe:
      'Die Religion hat denselben absoluten Inhalt wie die Philosophie, aber in der Form der Vorstellung (Erzählung, Bild, zeitliches Nacheinander), während die Philosophie diesen Inhalt in die reine Form des Begriffs erhebt.',
    speculativeEn:
      'Religion shares the same absolute content as philosophy, yet apprehends it in the form of Vorstellung (narrative, imagery, temporal sequence), whereas philosophy elevates that content into the pure form of the Concept.',
    distinctionDe: 'Mittelstufe zwischen sinnlicher Anschauung und reinem philosophischen Begriff.',
    distinctionEn: 'Intermediate stage between sensuous intuition (Anschauung) and pure philosophical Concept (Begriff).',
    translations: [
      { translator: 'A. V. Miller', work: 'PhG', rendering: 'picture-thinking' },
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'representational thought' },
      { translator: 'Peter Hodgson', work: 'VPR', rendering: 'representation' },
    ],
    relatedIds: ['begriff', 'geist', 'absolutes-wissen'],
    keyPassageIds: ['vpr-1', 'enz-553', 'va-1'],
  },
  {
    id: 'list-der-vernunft',
    termDe: 'List der Vernunft',
    termEn: 'Cunning of Reason',
    variants: ['List der Vernunft', 'List', 'Leidenschaft'],
    category: 'geist',
    shortDefDe: 'Daß die Vernunft die Leidenschaften und partikularen Interessen der Menschen für ihre eigenen allgemeinen Zwecke wirken läßt.',
    shortDefEn: 'Reason letting human passions and particular interests act on its behalf to realize universal historical ends.',
    speculativeDe:
      'In der Weltgeschichte verfolgen Individuen und welthistorische Persönlichkeiten ihre eigenen Leidenschaften — „nichts Großes in der Welt ist ohne Leidenschaft vollbracht worden“ — und bringen doch gerade dadurch ein höheres Allgemeines hervor, das sie selbst nicht unmittelbar bezweckten.',
    speculativeEn:
      'In world history, individuals pursue their own passions—“nothing great in the world has been accomplished without passion”—and yet precisely through their finite struggles bring forth a higher universal end beyond their conscious aim.',
    distinctionDe: 'Kein zynischer Puppenspieler, sondern die strukturelle Vermittlung von subjektiver Leidenschaft und objektiver Geschichtsentwicklung.',
    distinctionEn: 'Not a cynical puppeteer, but the structural mediation between subjective passion and objective historical transformation.',
    translations: [
      { translator: 'H. B. Nisbet', work: 'VPG', rendering: 'cunning of reason' },
      { translator: 'J. Sibree', work: 'VPG', rendering: 'cunning of reason' },
    ],
    relatedIds: ['vernunft', 'geist', 'freiheit'],
    keyPassageIds: ['vpg-2', 'vpg-1'],
  },
  {
    id: 'entfremdung',
    termDe: 'Entfremdung / Entäußerung',
    termEn: 'Alienation / Externalization',
    variants: ['Entfremdung', 'Entäußerung', 'entfremdet', 'entäußert'],
    category: 'geist',
    shortDefDe: 'Das Sich-Anders-Werden des Geistes in einer selbstgeschaffenen Welt, die ihm zunächst als fremde Macht gegenübertritt.',
    shortDefEn: 'Spirit becoming other to itself in a world of its own making that initially confronts it as an alien power.',
    speculativeDe:
      'Entäußerung ist notwendig, damit der Geist sich objektiviert und bildet; zur Entfremdung wird sie, wo das Bewußtsein seine eigene Tat nicht mehr als die seinige wiedererkennt. Die Überwindung der Entfremdung geschieht nicht durch Rückzug, sondern durch erkennende Aneignung.',
    speculativeEn:
      'Externalization (Entäußerung) is necessary for spirit to objectify and cultivate itself; it becomes alienation (Entfremdung) when consciousness fails to recognize its own creation as its own. Overcoming it requires not retreat, but comprehending re-appropriation.',
    distinctionDe: 'Entäußerung ist oft produktive Selbstobjektivierung; Entfremdung bezeichnet die schmerzhafte Zerrissenheit.',
    distinctionEn: 'Entäußerung often marks productive self-objectification; Entfremdung highlights painful self-estrangement.',
    translations: [
      { translator: 'A. V. Miller', work: 'PhG', rendering: 'alienation / externalization' },
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'alienation / relinquishment' },
    ],
    relatedIds: ['geist', 'anerkennung', 'absolutes-wissen'],
    keyPassageIds: ['phg-ub-1', 'phg-hk-4', 'phg-aw-1'],
  },
  {
    id: 'absolutes-wissen',
    termDe: 'Absolutes Wissen',
    termEn: 'Absolute Knowing',
    variants: ['absolutes Wissen', 'absolute Wissen', 'Schädelstätte'],
    category: 'geist',
    shortDefDe: 'Das Ziel der Phänomenologie: der Geist, der sich selbst in der Gestalt des Geistes weiß und den Gegensatz von Gewißheit und Wahrheit aufhebt.',
    shortDefEn: 'The culmination of the Phenomenology: spirit knowing itself in the shape of spirit, overcoming the gulf between certainty and truth.',
    speculativeDe:
      'Absolutes Wissen ist keine Allwissenheit über empirische Fakten, sondern die Einsicht des Geistes, daß die Gegenständlichkeit selbst sein eigenes begriffliches Element ist — die „begriffene Geschichte“, welche den Übergang in die reine Wissenschaft der Logik eröffnet.',
    speculativeEn:
      'Absolute knowing is not omniscience about empirical facts, but spirit’s realization that objectivity is its own intelligible element—“comprehended history”—opening the threshold to the pure Science of Logic.',
    distinctionDe: 'Kein Ende des Denkens, sondern der eigentliche Anfang der voraussetzungslosen Logik.',
    distinctionEn: 'Not the termination of inquiry, but the true threshold of presuppositionless Logic.',
    translations: [
      { translator: 'Terry Pinkard', work: 'PhG', rendering: 'absolute knowing' },
      { translator: 'A. V. Miller', work: 'PhG', rendering: 'Absolute Knowing' },
    ],
    relatedIds: ['geist', 'begriff', 'idee', 'entfremdung'],
    keyPassageIds: ['phg-aw-1', 'phg-aw-2', 'phg-vor-1'],
  },
  {
    id: 'sinnliches-scheinen',
    termDe: 'Sinnliches Scheinen der Idee',
    termEn: 'Sensuous Shining of the Idea',
    variants: ['Scheinen', 'sinnliche Scheinen', 'Kunstschöne', 'Schöne'],
    category: 'aesthetik',
    shortDefDe: 'Hegels Grunddefinition der Schönheit in der Kunst: die Wahrheit erscheint unmittelbar in sinnlicher Gestalt.',
    shortDefEn: 'Hegel’s core definition of artistic beauty: truth appearing immediately within sensuous form.',
    speculativeDe:
      'Das Schöne ist weder bloß angenehmer Sinnenreiz noch abstrakter Gedanke, sondern die vollendete Durchdringung beider. Weil jedoch die Moderne ihre höchste Wahrheit im freien Gedanken reflektiert, ist die Kunst „nach der Seite ihrer höchsten Bestimmung für uns ein Vergangenes“.',
    speculativeEn:
      'Beauty is neither mere sensory pleasure nor abstract thought, but their complete interpenetration. Because modernity grasps its highest truth reflectively in thought, art “on the side of its highest vocation remains for us a thing of the past.”',
    distinctionDe: '„Scheinen“ meint hier nicht Täuschung, sondern leuchtendes Erscheinen (Offenbarwerden).',
    distinctionEn: 'Scheinen here does not mean illusion or deception, but luminous shining-forth and manifestation.',
    translations: [
      { translator: 'T. M. Knox', work: 'VA', rendering: 'sensuous semblance / shining of the Idea' },
      { translator: 'Stephen Houlgate', work: 'VA', rendering: 'sensuous shining of the Idea' },
    ],
    relatedIds: ['idee', 'vorstellung', 'geist'],
    keyPassageIds: ['va-1', 'va-2', 'enz-553'],
  },
];

export const LEXICON_BY_ID: Record<string, LexiconEntry> = Object.fromEntries(
  LEXICON.map((entry) => [entry.id, entry])
);
