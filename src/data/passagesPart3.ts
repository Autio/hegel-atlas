import type { Passage } from '../types/hegel';

/**
 * Extended canonical passages across Jena, Phenomenology (Antigone, Terror, Beautiful Soul),
 * Science of Logic (Measure, Quantity->Quality, Teleology), Encyclopedia (Circle of Circles,
 * Three Syllogisms), Philosophy of Right (Family, Poverty & Rabble, Slavery), and Berlin Lectures
 * (World-Historical Individuals, Art-Forms, Kant & Swimming-before-water).
 */
export const PASSAGES_PART_3: Passage[] = [
  // ==================== FRÜHE & JENAER SCHRIFTEN ====================
  {
    id: 'diff-3',
    workId: 'diff',
    sectionId: 'diff-beduerfnis',
    titleDe: 'Glauben und Wissen (1802): Der spekulative Karfreitag',
    titleEn: 'Faith and Knowledge (1802): The Speculative Good Friday',
    layer: 'haupttext',
    ref: { gw: 'GW 4:413–414', twa: 'TWA 2:432–433', lines: '413.20–414.12', year: 1802 },
    lineStart: 20,
    textDe:
      'Das Gefühl, worauf die Religion der neuen Zeit beruht — das Gefühl: Gott selbst ist tot — muß die Philosophie in seiner ganzen Wahrheit und Härte als Moment der höchsten Idee begreifen. Aus dem spekulativen Karfreitag allein kann die höchste Totalität in ihrem ganzen Ernst und aus ihrem tiefsten Grunde zugleich allumfassend und in die heiterste Freiheit ihrer Gestalt auferstehen.',
    textEn:
      'The feeling upon which modern religion rests—the feeling that God himself is dead—must be comprehended by philosophy in its full harshness as a moment of the highest Idea. Only out of this speculative Good Friday can the highest totality rise again in full earnestness and in the serenest freedom of its shape.',
    concepts: ['negativitaet', 'spekulativ', 'geist', 'aufhebung'],
    parallels: [
      {
        targetPassageId: 'vpr-1',
        relation: 'aufhebung',
        noteDe: 'Späte Ausarbeitung in den Berliner Vorlesungen über die Philosophie der Religion.',
        noteEn: 'Mature elaboration in the Berlin Lectures on the Philosophy of Religion.',
        similarity: 0.89,
      },
    ],
  },

  // ==================== PHÄNOMENOLOGIE DES GEISTES (ERWEITERUNG) ====================
  {
    id: 'phg-einl-1',
    workId: 'phg',
    sectionId: 'phg-vorrede',
    titleDe: 'Einleitung: Kritik des Erkenntnis-Werkzeugs & Weg der Verzweiflung',
    titleEn: 'Introduction: Critique of Cognition as Instrument & Pathway of Despair',
    layer: 'vorrede',
    ref: { gw: 'GW 9:53–56', twa: 'TWA 3:68–73', paragraph: '§ 73–78', lines: '53.6–56.14', year: 1807 },
    lineStart: 6,
    textDe:
      'Die natürliche Vorstellung meint, man müsse vor dem Erkennen erst das Erkenntnisvermögen als ein Werkzeug oder Medium prüfen; doch diese Furcht zu irren ist schon der Irrtum selbst. Der Weg des natürlichen Bewußtseins zur wahren Wissenschaft ist vielmehr der Weg des Zweifels oder eigentlicher der Weg der Verzweiflung — der sich vollbringende Skeptizismus durch bestimmte Negation.',
    textEn:
      'Natural thinking supposes we must inspect cognition as an instrument or medium before knowing anything; yet this fear of error is already error itself. The path of natural consciousness toward genuine science is rather the way of doubt—more precisely, the pathway of despair: thoroughgoing skepticism enacted through determinate negation.',
    concepts: ['negativitaet', 'vermittlung', 'verstand'],
    parallels: [
      {
        targetPassageId: 'vgp-2',
        relation: 'parallele',
        noteDe: 'Berühmte Schwimmen-Metapher gegen Kants Erkenntniskritik in Enz § 10 / VGP.',
        noteEn: 'Famous swimming metaphor against Kant’s preliminary epistemology in Enz § 10 / VGP.',
        similarity: 0.91,
      },
    ],
  },
  {
    id: 'phg-antigone-1',
    workId: 'phg',
    sectionId: 'phg-herrschaft',
    titleDe: 'Der wahre Geist: Antigone — Göttliches und menschliches Gesetz',
    titleEn: 'True Spirit: Antigone — Divine and Human Law',
    layer: 'haupttext',
    ref: { gw: 'GW 9:241–256', twa: 'TWA 3:327–349', paragraph: '§ 446–472', lines: '254.4–255.16', year: 1807 },
    lineStart: 4,
    textDe:
      'In der griechischen Sittlichkeit stehen sich das menschliche Gesetz des Gemeinwesens (Kreon) und das göttliche Gesetz der Familie und der Unterwelt (Antigone) als gleichberechtigte sittliche Mächte gegenüber. Durch die Tat wird jedes Bewußtsein an dem anderen schuldig: weil wir leiden, anerkennen wir, daß wir gefehlt — und an diesem tragischen Konflikt geht die unmittelbare schöne Sittlichkeit zugrunde.',
    textEn:
      'In Greek ethical life, the human law of the polis (Creon) and the divine law of the family and underworld (Antigone) confront each other as equally valid ethical powers. Through action each incurs guilt toward the other: “because we suffer, we acknowledge we have erred”—and in this tragic collision immediate ethical harmony perishes.',
    concepts: ['sittlichkeit', 'widerspruch', 'geist'],
    apparatus: [
      {
        id: 'phg-antigone-a1',
        kind: 'erlaeuterung',
        label: 'E · Sophokles',
        lemma: 'Antigone',
        textDe: 'Hegel feiert Sophokles’ Antigone sowohl in der Phänomenologie als auch in der Ästhetik als die vollendetste Tragödie: nicht Gut gegen Böse, sondern Recht gegen Recht.',
        textEn: 'Hegel praises Sophocles’ Antigone in both the Phenomenology and Aesthetics as the supreme tragedy: not good versus evil, but right colliding with right.',
      },
    ],
  },
  {
    id: 'phg-terror-1',
    workId: 'phg',
    sectionId: 'phg-unglueck',
    titleDe: 'Die absolute Freiheit und der Schrecken (Französische Revolution)',
    titleEn: 'Absolute Freedom and Terror (The French Revolution)',
    layer: 'haupttext',
    ref: { gw: 'GW 9:318–323', twa: 'TWA 3:431–439', paragraph: '§ 584–594', lines: '320.12–321.15', year: 1807 },
    lineStart: 12,
    textDe:
      'Wo die absolute Freiheit alle vermittelnden Stände, Gesetze und Institutionen auslöscht, um unmittelbare allgemeine Freiheit zu erzwingen, bleibt ihr einziges Werk und ihre einzige Tat der Tod — und zwar ein Tod, der keinen inneren Umfang und keine Erfüllung hat: der kälteste, platteste Tod, ohne mehr Bedeutung als das Durchhauen eines Kohlhaupts oder ein Schluck Wassers.',
    textEn:
      'Where absolute freedom sweeps away all mediating institutions and particular roles to enforce immediate universal will, its sole work and deed is death—a death without inner significance or fulfillment: the coldest, flattest death, no more meaningful than slicing off a head of cabbage or swallowing a draught of water.',
    concepts: ['freiheit', 'negativitaet', 'sittlichkeit', 'entfremdung'],
    parallels: [
      {
        targetPassageId: 'pr-142',
        relation: 'aufhebung',
        noteDe: 'In der Rechtsphilosophie antwortet Hegel auf den abstrakten Terror durch die gegliederte Freiheit der Sittlichkeit.',
        noteEn: 'In the Philosophy of Right, Hegel answers abstract revolutionary terror with the articulated institutions of Sittlichkeit.',
        similarity: 0.83,
      },
    ],
  },
  {
    id: 'phg-seele-1',
    workId: 'phg',
    sectionId: 'phg-absolut',
    titleDe: 'Die schöne Seele, Verzeihung und das versöhnende Ja',
    titleEn: 'The Beautiful Soul, Forgiveness, and the Reconciling “Yes”',
    layer: 'haupttext',
    ref: { gw: 'GW 9:358–362', twa: 'TWA 3:483–494', paragraph: '§ 658–671', lines: '361.8–362.11', year: 1807 },
    lineStart: 8,
    textDe:
      'Die schöne Seele flieht die Berührung der Wirklichkeit, um die Reinheit ihres Herzens nicht durch Handeln zu beflecken, und schwindet als gestaltloser Dunst in sich zusammen. Erst wenn das handelnde und das urteilende Bewußtsein ihre Hartherzigkeit brechen und einander verzeihen, erklingt das versöhnende Ja: die Wunden des Geistes heilen, ohne daß Narben bleiben.',
    textEn:
      'The beautiful soul flees contact with actuality lest action stain the purity of its heart, vanishing into shapeless vapor. Only when acting and judging consciousnesses break their hard-heartedness in mutual forgiveness does the reconciling “Yes” sound forth: the wounds of Spirit heal, and leave no scars behind.',
    concepts: ['anerkennung', 'geist', 'moralitaet', 'aufhebung'],
  },

  // ==================== WISSENSCHAFT DER LOGIK (ERWEITERUNG) ====================
  {
    id: 'wdl-mass-1',
    workId: 'wdl',
    sectionId: 'wdl-dasein',
    titleDe: 'Knotenlinie von Maßverhältnissen: Umschlag von Quantität in Qualität',
    titleEn: 'Nodal Line of Measure-Relations: Quantity Turning into Quality',
    layer: 'anmerkung',
    ref: { gw: 'GW 21:366–369', twa: 'TWA 5:438–442', lines: '367.5–368.18', year: 1832 },
    lineStart: 5,
    textDe:
      'Es wird gesagt, die Natur mache keinen Sprung (natura non facit saltus). Doch an den Knotenpunkten des Maßes schlägt eine bloß allmähliche quantitative Vermehrung oder Verminderung plötzlich in einen qualitativen Sprung um — wie Wasser bei fortschreitender Abkühlung nicht allmählich breiig wird, sondern bei Null Grad plötzlich zu Eis erstarrt.',
    textEn:
      'It is often said that nature makes no leaps (natura non facit saltus). Yet at nodal points of measure, gradual quantitative increase or decrease suddenly flips into a qualitative leap—just as cooling water does not grow gradually pasty, but at zero degrees abruptly crystallizes into solid ice.',
    concepts: ['dasein', 'negativitaet', 'aufhebung'],
    apparatus: [
      {
        id: 'wdl-mass-a1',
        kind: 'erlaeuterung',
        label: 'E · Maß',
        lemma: 'Umschlag von Quantität in Qualität',
        textDe: 'Eine der einflußreichsten Figuren der Großen Logik — später zentral für Engels’ Dialektik der Natur sowie moderne Phasenübergangs- und Systemtheorien.',
        textEn: 'One of the most influential figures in the Science of Logic—later central to dialectical materialism and modern theories of phase transitions.',
      },
    ],
  },
  {
    id: 'wdl-wechsel-1',
    workId: 'wdl',
    sectionId: 'wdl-wesen',
    titleDe: 'Von der Substanz und Kausalität zur Wechselwirkung und Freiheit',
    titleEn: 'From Substance and Causality to Reciprocity and Freedom',
    layer: 'haupttext',
    ref: { gw: 'GW 11:407–409', twa: 'TWA 6:237–240', lines: '407.12–409.5', year: 1813 },
    lineStart: 12,
    textDe:
      'In der Wechselwirkung verliert die starre Kausalität ihre Einseitigkeit: Ursache und Wirkung kehren ineinander zurück. Damit ist die blinde Notwendigkeit der Substanz durchsichtig geworden und enthüllt ihre Wahrheit als die Freiheit — den Übergang aus dem Reiche der Notwendigkeit in das Reich des Begriffs.',
    textEn:
      'In reciprocal action (Wechselwirkung), rigid causality sheds its one-sidedness as cause and effect fold back into each other. Blind necessity thereby becomes transparent to itself and reveals its truth as freedom—the threshold from the realm of necessity into the realm of the Concept.',
    concepts: ['wirklichkeit', 'freiheit', 'begriff'],
    parallels: [
      {
        targetPassageId: 'phg-vor-2',
        relation: 'parallele',
        noteDe: 'Logische Einlösung des Programms „Substanz ebensosehr als Subjekt“.',
        noteEn: 'Logical fulfillment of the Phenomenology’s program “Substance equally as Subject.”',
        similarity: 0.85,
      },
    ],
  },

  // ==================== ENZYKLOPÄDIE (ERWEITERUNG) ====================
  {
    id: 'enz-15',
    workId: 'enz',
    sectionId: 'enz-vorbegriff',
    titleDe: '§ 15: Die Philosophie als ein Kreis von Kreisen',
    titleEn: '§ 15: Philosophy as a Circle of Circles',
    layer: 'haupttext',
    ref: { gw: 'GW 20:56–57', twa: 'TWA 8:60', paragraph: 'Enz § 15', lines: '56.10–57.4', year: 1830 },
    lineStart: 10,
    textDe:
      'Jeder der Teile der Philosophie ist ein philosophisches Ganzes, ein sich in sich selbst schließender Kreis, aber die philosophische Idee ist darin in einer besonderen Bestimmtheit oder Elemente. Das Ganze stellt sich daher als ein Kreis von Kreisen dar, deren jeder ein notwendiges Moment ist, so daß das System ihrer eigentümlichen Elemente die ganze Idee ausmacht.',
    textEn:
      'Each part of philosophy is a philosophical whole, a circle closing upon itself, yet holding the philosophical Idea in a distinct element. The whole accordingly presents itself as a circle of circles, each a necessary moment, so that the system of their distinct elements constitutes the entire Idea.',
    concepts: ['idee', 'unendlichkeit', 'begriff'],
  },
  {
    id: 'enz-24-z',
    workId: 'enz',
    sectionId: 'enz-vorbegriff',
    titleDe: '§ 24 & WdL Einleitung: Logik als Darstellung Gottes vor der Schöpfung',
    titleEn: '§ 24 & WdL Intro: Logic as the Exposition of God Before Creation',
    layer: 'zusatz',
    witness: 'WdL Einleitung (GW 21:34) & Enz § 24 Z (Henning)',
    ref: { gw: 'GW 21:34', twa: 'TWA 5:44 · TWA 8:81', paragraph: 'Enz § 24 Z', lines: '34.1–14', year: 1830 },
    lineStart: 1,
    textDe:
      'Die Logik ist sonach als das System der reinen Vernunft, als das Reich des reinen Gedankens zu fassen. Dieses Reich ist die Wahrheit, wie sie ohne Hülle an und für sich selbst ist. Man kann sich deswegen ausdrücken, daß dieser Inhalt die Darstellung Gottes ist, wie er in seinem ewigen Wesen vor der Erschaffung der Natur und eines endlichen Geistes ist.',
    textEn:
      'Logic must therefore be grasped as the system of pure reason, the realm of pure thought. This realm is truth unveiled, as it is in and for itself. One may accordingly say that its content is the exposition of God as he is in his eternal essence before the creation of nature and of a finite spirit.',
    concepts: ['vernunft', 'begriff', 'idee', 'an-sich-fuer-sich'],
  },
  {
    id: 'enz-574',
    workId: 'enz',
    sectionId: 'enz-geist',
    titleDe: '§ 574–577: Die drei Schlüsse der Philosophie (Logik · Natur · Geist)',
    titleEn: '§ 574–577: The Three Syllogisms of Philosophy (Logic · Nature · Spirit)',
    layer: 'haupttext',
    ref: { gw: 'GW 20:569–571', twa: 'TWA 10:393–395', paragraph: 'Enz § 574–577', lines: '569.4–571.15', year: 1830 },
    lineStart: 4,
    textDe:
      'Am Schluß der Enzyklopädie begreift sich das Gesamtsystem in drei ineinandergreifenden Schlüssen: zuerst erscheint die Natur als Mitte zwischen Logik und Geist; sodann vermittelt der Geist selbst die Natur zurück in die Idee; zuletzt ist es die sich selbst wissende Vernunft, die sich in Geist und Natur entzweit und in ihrer eigenen Einheit erkennt.',
    textEn:
      'At the close of the Encyclopedia, the entire system comprehends itself through three interlocking syllogisms: first Nature mediates Logic and Spirit; next Spirit mediates Nature back to the Idea; finally self-knowing Reason itself divides into Spirit and Nature and recognizes its own living unity.',
    concepts: ['idee', 'geist', 'vernunft', 'spekulativ'],
  },

  // ==================== RECHTSPHILOSOPHIE (ERWEITERUNG) ====================
  {
    id: 'pr-57',
    workId: 'pr',
    sectionId: 'pr-recht-moral',
    titleDe: '§ 57 Anmerkung: Unveräußerlichkeit der Freiheit & Kritik der Sklaverei',
    titleEn: '§ 57 Remark: Inalienability of Freedom & Critique of Slavery',
    layer: 'anmerkung',
    ref: { gw: 'GW 14,1:64–66', twa: 'TWA 7:122–125', paragraph: 'PR § 57 A', lines: '64.10–65.18', year: 1820 },
    lineStart: 10,
    textDe:
      'Der Mensch ist an sich frei und vernünftig; jede Berufung auf ein vermeintliches Naturrecht der Sklaverei bleibt auf dem einseitigen Standpunkt des bloßen Naturzustands stehen. Die Sklaverei ist an und für sich Unrecht, denn das Wesen des Menschen ist die Freiheit — obgleich er zu ihr erst reif werden und sich durch Bildung befreien muß.',
    textEn:
      'The human being is in itself free and rational; any appeal to a supposed natural justification of slavery remains stuck at the one-sided standpoint of bare nature. Slavery is in and for itself absolute injustice, for the essence of humanity is freedom—though humanity must cultivate itself into actualized freedom.',
    concepts: ['freiheit', 'anerkennung', 'an-sich-fuer-sich'],
    parallels: [
      {
        targetPassageId: 'phg-hk-4',
        relation: 'parallele',
        noteDe: 'Verbindet die Phänomenologie der Knechtschaft mit der rechtlichen Unveräußerlichkeit der Person.',
        noteEn: 'Links the Phenomenology’s bondage dialectic with the legal inalienability of personhood.',
        similarity: 0.82,
      },
    ],
  },
  {
    id: 'pr-243',
    workId: 'pr',
    sectionId: 'pr-sittlichkeit',
    titleDe: '§ 243–245: Übermaß des Reichtums, Armut und Erzeugung des Pöbels',
    titleEn: '§ 243–245: Excess of Wealth, Poverty, and the Creation of the Rabble',
    layer: 'haupttext',
    ref: { gw: 'GW 14,1:192–194', twa: 'TWA 7:389–390', paragraph: 'PR § 243–245', lines: '192.6–193.19', year: 1820 },
    lineStart: 6,
    textDe:
      'Wenn die bürgerliche Gesellschaft sich in ungehinderter Wirksamkeit befindet, häuft sich einerseits der Reichtum an, andererseits wächst die Vereinzelung und Beschränktheit der besonderen Arbeit und damit die Abhängigkeit und Not der an diese Arbeit gebundenen Klasse. Es kommt zum Vorschein, daß bei dem Übermaße des Reichtums die bürgerliche Gesellschaft nicht reich genug ist, dem Übermaße der Armut und der Erzeugung des Pöbels zu steuern.',
    textEn:
      'When civil society operates unhindered, wealth accumulates on one side while the specialization and narrowness of particular labor—and thus the dependence and distress of the class tied to it—grow on the other. It becomes evident that despite an excess of wealth, civil society is not rich enough to check the excess of poverty and the creation of a disenfranchised rabble.',
    concepts: ['sittlichkeit', 'widerspruch', 'entfremdung'],
    apparatus: [
      {
        id: 'pr-243-a1',
        kind: 'erlaeuterung',
        label: 'E · Moderne',
        lemma: 'Pöbel & Strukturkrise',
        textDe: 'Eine der hellsichtigsten Sozialdiagnosen des 19. Jahrhunderts: Hegel erkennt die strukturelle Armut als immanenten Widerspruch der modernen Marktgesellschaft — ohne eine vollständige Lösung innerhalb der bürgerlichen Gesellschaft selbst.',
        textEn: 'One of the most prescient social diagnoses of the 19th century: Hegel identifies structural poverty as an immanent contradiction of modern market society itself.',
      },
    ],
  },

  // ==================== BERLINER VORLESUNGEN (ERWEITERUNG) ====================
  {
    id: 'vpg-3',
    workId: 'vpg',
    sectionId: 'vpg-einleitung',
    titleDe: 'Einer, Einige, Alle sind frei — Stufen der Weltgeschichte',
    titleEn: 'One, Some, All Are Free — Epochs of World History',
    layer: 'zusatz',
    witness: 'Vorlesungen 1822–1831 (TWA 12:31–32)',
    ref: { gw: 'GW 18:153', twa: 'TWA 12:31–32', lines: '31.10–32.6', year: 1822 },
    lineStart: 10,
    textDe:
      'Die Orientalen wissen es noch nicht, daß der Geist oder der Mensch als solcher an sich frei ist; sie wissen nur, daß Einer frei ist. In den Griechen ist erst das Bewußtsein der Freiheit aufgegangen, aber sie wie auch die Römer wußten nur, daß Einige frei sind, nicht der Mensch als solcher. Erst die moderne Welt weiß, daß Alle an sich frei sind — der Mensch als Mensch ist frei.',
    textEn:
      'The ancient East knew only that One is free. Among the Greeks the consciousness of freedom first dawned, yet they—and the Romans—knew only that Some are free, not humanity as such. Only the modern world knows that All are in themselves free: the human being as human is free.',
    concepts: ['freiheit', 'geist', 'anerkennung'],
  },
  {
    id: 'vgp-2',
    workId: 'vgp',
    sectionId: 'vgp-einleitung',
    titleDe: 'Kritik an Kant: Schwimmen lernen, ehe man ins Wasser geht',
    titleEn: 'Critique of Kant: Learning to Swim Before Entering the Water',
    layer: 'zusatz',
    witness: 'Enz § 10 A & VGP III (TWA 20:334)',
    ref: { gw: 'GW 20:51', twa: 'TWA 8:54 · TWA 20:334', paragraph: 'Enz § 10 A', lines: '51.4–16', year: 1830 },
    lineStart: 4,
    textDe:
      'Es ist eine der Hauptansichten der kritischen Philosophie, daß, ehe man daran gehe, Gott, das Wesen der Dinge usf. zu erkennen, das Erkenntnisvermögen selbst vorher untersucht werden müsse. Erkennen wollen aber, ehe man erkenne, ist ebenso ungereimt als der weise Vorsatz jenes Scholastikus, schwimmen zu lernen, ehe er sich ins Wasser wage.',
    textEn:
      'A chief premise of Kant’s critical philosophy is that before attempting to know reality, we must first examine the faculty of cognition itself. Yet wanting to know before knowing is as absurd as the wise resolution of that Scholastic who vowed to learn how to swim before venturing into the water.',
    concepts: ['verstand', 'vernunft', 'vermittlung'],
    parallels: [
      {
        targetPassageId: 'phg-einl-1',
        relation: 'parallele',
        noteDe: 'Jenaer Erstfassung der Werkzeug-Kritik in der Einleitung der Phänomenologie.',
        noteEn: 'Original Jena critique of cognition-as-instrument in the Phenomenology Introduction.',
        similarity: 0.91,
      },
    ],
  },
];
