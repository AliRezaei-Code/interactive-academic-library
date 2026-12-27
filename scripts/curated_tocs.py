"""Curated table-of-contents data for sources whose printed TOC has no reliable
PDF outline or text layer.

Provenance:
- feynman-computation: OCR of the printed Contents pages (Addison-Wesley, 1996).
- calkin-solutions: OCR of the printed Contents pages (World Scientific, 1999).
- avicenna-infinity: headings and page ranges of Zarepour (2020), AGPh 102(3), 379-425.
- griffiths-qm-solutions: text layer of the Contents page (2nd ed. instructor solutions).
- ATP, Girard, Avicenna's On Theology, Heidegger's What Is Called Thinking? and
  The Question Concerning Technology, Lévi, Afnan: curated from the printed
  Contents pages (OCR/text layer) of the supplied PDFs.
- Caminada: summary pages v-viii and Part II summary of the supplied thesis PDF.
- Avicenna's Physics of the Healing and Canon of Medicine: printed Contents pages.
- Heidegger Collection: folder list of the Loyola UA1999.03 finding aid (.doc).

Only structural titles and page references are recorded; no source prose is copied.
- Computer architecture, RF stealth, Stewart calculus, CLRS, Iran volumes,
  Arctic operations, TCP/IP Illustrated, milling-machine manual, ML/RL texts and
  other catalogue additions: outlines from the supplied PDFs, with curated TOCs
  where the printed contents or outline required correction.
"""

FEYNMAN_COMPUTATION = [
    {
        "number": "1",
        "title": "Introduction to Computers",
        "page": 1,
        "sections": [
            ("1.1", "The File Clerk Model", 5),
            ("1.2", "Instruction Sets", 8),
            ("1.3", "Summary", 17),
        ],
    },
    {
        "number": "2",
        "title": "Computer Organization",
        "page": 20,
        "sections": [
            ("2.1", "Gates and Combinational Logic", 20),
            ("2.2", "The Binary Decoder", 30),
            ("2.3", "More on Gates: Reversible Gates", 34),
            ("2.4", "Complete Sets of Operators", 39),
            ("2.5", "Flip-Flops and Computer Memory", 42),
            ("2.6", "Timing and Shift Registers", 46),
        ],
    },
    {
        "number": "3",
        "title": "The Theory of Computation",
        "page": 52,
        "sections": [
            ("3.1", "Effective Procedures and Computability", 52),
            ("3.2", "Finite State Machines", 55),
            ("3.3", "The Limitations of Finite State Machines", 60),
            ("3.4", "Turing Machines", 66),
            ("3.5", "More on Turing Machines", 75),
            ("3.6", "Universal Turing Machines and the Halting Problem", 80),
            ("3.7", "Computability", 88),
        ],
    },
    {
        "number": "4",
        "title": "Coding and Information Theory",
        "page": 94,
        "sections": [
            ("4.1", "Computing and Communication Theory", 95),
            ("4.2", "Error Detecting and Correcting Codes", 95),
            ("4.3", "Shannon's Theorem", 106),
            ("4.4", "The Geometry of Message Space", 110),
            ("4.5", "Data Compression and Information", 115),
            ("4.6", "Information Theory", 120),
            ("4.7", "Further Coding Techniques", 123),
            ("4.8", "Analogue Signal Transmission", 129),
        ],
    },
    {
        "number": "5",
        "title": "Reversible Computation and the Thermodynamics of Computing",
        "page": 137,
        "sections": [
            ("5.1", "The Physics of Information", 137),
            ("5.2", "Reversible Computation and the Thermodynamics of Computing", 151),
            ("5.3", "Computation: Energy Cost versus Speed", 167),
            ("5.4", "The General Reversible Computer", 172),
            ("5.5", "The Billiard Ball Computer", 176),
            ("5.6", "Quantum Computation", 182),
        ],
    },
    {
        "number": "6",
        "title": "Quantum Mechanical Computers",
        "page": 185,
        "sections": [
            ("6.1", "Introduction", 185),
            ("6.2", "Computation with a Reversible Machine", 187),
            ("6.3", "A Quantum Mechanical Computer", 191),
            ("6.4", "Imperfections and Irreversible Free Energy Loss", 199),
            ("6.5", "Simplifying the Implementation", 202),
            ("6.6", "Conclusions", 210),
        ],
    },
    {
        "number": "7",
        "title": "Physical Aspects of Computation",
        "page": 212,
        "sections": [
            ("7.1", "The Physics of Semiconductor Devices", 213),
            ("7.2", "Energy Use and Heat Loss in Computers", 238),
            ("7.3", "VLSI Circuit Construction", 257),
            ("7.4", "Further Limitations on Machine Design", 274),
        ],
    },
]

CALKIN_SOLUTIONS = [
    ("I", "Newton's Laws", 1, [("1.01", "Exercise 1.01", 1), ("1.18", "Exercise 1.18", 38)], "Exercises 1.01-1.18"),
    ("II", "The Principle of Virtual Work and D'Alembert's Principle", 41, [], "Exercises 2.01-2.10"),
    ("III", "Lagrange's Equations", 51, [("3.01", "Exercise 3.01", 51), ("3.15", "Exercise 3.15", 69)], "Exercises 3.01-3.15"),
    ("IV", "The Principle of Stationary Action or Hamilton's Principle", 72, [("4.01", "Exercise 4.01", 72), ("4.12", "Exercise 4.12", 99)], "Exercises 4.01-4.12"),
    ("V", "Invariance Transformations and Constants of the Motion", 101, [("5.01", "Exercise 5.01", 101), ("5.04", "Exercise 5.04", 106)], "Exercises 5.01-5.04"),
    ("VI", "Hamilton's Equations", 110, [("6.01", "Exercise 6.01", 110), ("6.15", "Exercise 6.15", 134)], "Exercises 6.01-6.15"),
    ("VII", "Canonical Transformations", 138, [("7.01", "Exercise 7.01", 138), ("7.11", "Exercise 7.11", 153)], "Exercises 7.01-7.11"),
    ("VIII", "Hamilton-Jacobi Theory", 157, [("8.01", "Exercise 8.01", 157), ("8.13", "Exercise 8.13", 188)], "Exercises 8.01-8.13"),
    ("IX", "Action-Angle Variables", 192, [("9.01", "Exercise 9.01", 192), ("9.12", "Exercise 9.12", 217)], "Exercises 9.01-9.12"),
    ("X", "Non-Integrable Systems", 221, [("10.01", "Exercise 10.01", 221), ("10.04", "Exercise 10.04", 227)], "Exercises 10.01-10.04"),
]

AVICENNA_INFINITY = [
    {
        "number": "1",
        "title": "Introduction",
        "page": 379,
        "sections": [],
    },
    {
        "number": "2",
        "title": "The Notion of Mathematical Infinity",
        "page": 380,
        "sections": [],
    },
    {
        "number": "3",
        "title": "Two Arguments against the Actuality of Infinity",
        "page": 388,
        "sections": [
            ("3.1", "The Collimation Argument", 388),
            ("3.2", "The Ladder Argument", 392),
        ],
    },
    {
        "number": "4",
        "title": "Avicenna's Main Argument: The Mapping Argument",
        "page": 399,
        "sections": [
            ("4.1", "The Structure of the Mapping Argument", 401),
            ("4.2", "Insightful Ideas behind the Surface Structure", 406),
            ("4.3", "Non-Ordered Can Be Actually Infinite", 414),
        ],
    },
    {
        "number": "5",
        "title": "Conclusion",
        "page": 420,
        "sections": [],
    },
]

GRIFFITHS_QM_SOLUTIONS = [
    {"number": "1", "title": "The Wave Function", "page": 3, "sections": []},
    {"number": "2", "title": "Time-Independent Schrodinger Equation", "page": 14, "sections": []},
    {"number": "3", "title": "Formalism", "page": 62, "sections": []},
    {"number": "4", "title": "Quantum Mechanics in Three Dimensions", "page": 87, "sections": []},
    {"number": "5", "title": "Identical Particles", "page": 132, "sections": []},
    {"number": "6", "title": "Time-Independent Perturbation Theory", "page": 154, "sections": []},
    {"number": "7", "title": "The Variational Principle", "page": 196, "sections": []},
    {"number": "8", "title": "The WKB Approximation", "page": 219, "sections": []},
    {"number": "9", "title": "Time-Dependent Perturbation Theory", "page": 236, "sections": []},
    {"number": "10", "title": "The Adiabatic Approximation", "page": 254, "sections": []},
    {"number": "11", "title": "Scattering", "page": 268, "sections": []},
    {"number": "12", "title": "Afterword", "page": 282, "sections": []},
]

# Manual OCR fixes for the Landau & Lifshitz contents pages.
LANDAU_SECTION_FIXES = {
    "landau-mechanics": {
        "18": {"title": "Scattering", "page": 49},
    },
    "landau-quantum-mechanics": {
        "46": {"title": "The wave function in the quasi-classical case", "page": 164},
        "84": {"title": "Multiplet terms. Case b", "page": 327},
        "131": {"title": "Scattering at high energies", "page": 538},
        "147": {"title": "Behaviour of cross-sections near the reaction threshold", "page": 618},
    },
    "landau-stat-phys-1": {
        "1": {"title": "Statistical distributions", "page": 1},
    },
    "landau-fluid-mechanics": {
        "109": {"title": "Rarefaction waves", "page": 414},
        "110": {"title": "Classification of intersections of surfaces of discontinuity", "page": 419},
    },
    "landau-electrodynamics-continua": {
        "34": {"title": "The self-inductance of linear conductors", "page": 121},
        "35": {"title": "Forces in a magnetic field", "page": 126},
        "36": {"title": "Gyromagnetic phenomena", "page": 129},
        "37": {"title": "Magnetic symmetry of crystals", "page": 130},
        "38": {"title": "Magnetic classes and space groups", "page": 132},
        "39": {"title": "Ferromagnets near the Curie point", "page": 135},
        "40": {"title": "The magnetic anisotropy energy", "page": 138},
        "41": {"title": "The magnetization curve of ferromagnets", "page": 141},
        "42": {"title": "Magnetostriction of ferromagnets", "page": 144},
        "43": {"title": "Surface tension of a domain wall", "page": 147},
        "44": {"title": "The domain structure of ferromagnets", "page": 153},
        "45": {"title": "Single-domain particles", "page": 157},
        "46": {"title": "Orientational transitions", "page": 159},
        "47": {"title": "Fluctuations in ferromagnets", "page": 162},
        "48": {"title": "Antiferromagnets near the Curie point", "page": 166},
        "49": {"title": "The bicritical point for an antiferromagnet", "page": 170},
        "50": {"title": "Weak ferromagnetism", "page": 172},
        "51": {"title": "Piezomagnetism and the magnetoelectric effect", "page": 176},
        "52": {"title": "Helicoidal magnetic structures", "page": 178},
        "53": {"title": "The magnetic properties of superconductors", "page": 180},
        "54": {"title": "The superconductivity current", "page": 182},
        "55": {"title": "The critical field", "page": 185},
    },
    "landau-stat-phys-2": {
        "69": {"page": 284},
        "70": {"page": 289},
        "71": {"page": 294},
        "72": {"page": 300},
        "73": {"page": 305},
        "74": {"page": 310},
    },
    "landau-physical-kinetics": {
        "59": {"title": "Transport coefficients of a plasma in a strong magnetic field", "page": 245, "insert_after": "58"},
        "68": {"title": "Thermal conduction in insulators. High temperatures", "page": None},
        "69": {"title": "Thermal conduction in insulators. Low temperatures", "page": None, "insert_after": "68"},
    },
}

LANDAU_TITLE_FIXES = {
    "landau-stat-phys-1": [
        ("PHASE TRANSITIONS OF1 THE SECOND KIND AND CRITICAL PHENOMENA", "PHASE TRANSITIONS OF THE SECOND KIND AND CRITICAL PHENOMENA"),
        ("The impossibility of the existence of phases in onc-dimensional systems", "The impossibility of the existence of phases in one-dimensional systems"),
    ],
    "landau-stat-phys-2": [
        ("GREEN'S FUNCTIONS IN A FERMI SYSTEM AT T =* 0", "GREEN'S FUNCTIONS IN A FERMI SYSTEM AT T = 0"),
    ],
    "landau-quantum-mechanics": [
        ("3/-symbols", "3j-symbols"),
    ],
}


# ---------------------------------------------------------------------------
# Additional curated tables of contents (philosophy, Avicenna studies, etc.)
# ---------------------------------------------------------------------------

def N(number, title, page, children=None):
    return {"number": number, "title": title, "page": page, "children": children or []}


ATP = [
    N("1", "Introduction: Rhizome", 3),
    N("2", "1914: One or Several Wolves?", 26),
    N("3", "10,000 B.C.: The Geology of Morals (Who Does the Earth Think It Is?)", 39),
    N("4", "November 20, 1923: Postulates of Linguistics", 75),
    N("5", "587 B.C.–A.D. 70: On Several Regimes of Signs", 111),
    N("6", "November 28, 1947: How Do You Make Yourself a Body Without Organs?", 149),
    N("7", "Year Zero: Faciality", 167),
    N("8", "1874: Three Novellas, or “What Happened?”", 192),
    N("9", "1933: Micropolitics and Segmentarity", 208),
    N("10", "1730: Becoming-Intense, Becoming-Animal, Becoming-Imperceptible…", 232),
    N("11", "1837: Of the Refrain", 310),
    N("12", "1227: Treatise on Nomadology—The War Machine", 351),
    N("13", "7000 B.C.: Apparatus of Capture", 424),
    N("14", "1440: The Smooth and the Striated", 474),
    N("15", "Conclusion: Concrete Rules and Abstract Machines", 501),
]

JEFFREY_GIRARD = [
    N(None, "Review Essay: René Girard, I See Satan Fall Like Lightning", 121),
]

GIRARD_EVOLUTION = [
    N(None, "Introduction: “One long argument from the beginning to the end”", 1),
    N("1", "The Life of the Mind", 17),
    N("2", "“A Theory by Which to Work”: The Mimetic Mechanism", 56),
    N("3", "The Symbolic Species", 96),
    N("4", "Dialogues and Criticism: From Frazer to Lévi-Strauss", 136),
    N("5", "Method, Evidence and Truth", 159),
    N("6", "The Scandal of Christianity", 196),
    N("7", "Modernity, Postmodernity and Beyond", 234),
]

AVICENNA_THEOLOGY = [
    N(None, "Introduction", 1),
    N(None, "Autobiography of Avicenna", 9),
    N(None, "Biography of Avicenna (in Continuation of the Autobiography)", 15),
    N(None, "On the Nature of God", 25),
    N(None, "Predestination", 38),
    N(None, "On Prophecy", 42),
    N(None, "On Prayer", 50),
    N(None, "The After-Life", 64),
    N(None, "Poem of the Soul", 77),
]

HEIDEGGER_THINKING = [
    N(None, "Part One", 3, [
        N("I", "Lecture I", 3),
        N("II", "Lecture II", 19),
        N("III", "Lecture III", 28),
        N("IV", "Lecture IV", 37),
        N("V", "Lecture V", 48),
        N("VI", "Lecture VI", 57),
        N("VII", "Lecture VII", 74),
        N("VIII", "Lecture VIII", 82),
        N("IX", "Lecture IX", 88),
        N("X", "Lecture X", 100),
    ]),
    N(None, "Part Two", 113, [
        N("I", "Lecture I", 113),
        N("II", "Lecture II", 126),
        N("III", "Lecture III", 138),
        N("IV", "Lecture IV", 148),
        N("V", "Lecture V", 163),
        N("VI", "Lecture VI", 172),
        N("VII", "Lecture VII", 182),
        N("VIII", "Lecture VIII", 194),
        N("IX", "Lecture IX", 208),
        N("X", "Lecture X", 216),
        N("XI", "Lecture XI", 229),
    ]),
]

HEIDEGGER_TECHNOLOGY = [
    N(None, "Introduction", None),
    N("1", "The Question Concerning Technology", 3),
    N("2", "The Turning", 36),
    N("3", "The Word of Nietzsche: “God Is Dead”", 53),
    N("4", "The Age of the World Picture", 115),
    N("5", "Science and Reflection", 155),
]

HEIDEGGER_COLLECTION = [
    N(None, "Series 1: Martin Heidegger Manuscripts, ca. 1918–1976 (Boxes 1–4)", None, [
        N(None, "Box 1, Folder 1 — Augustinus: Erkenntnis und Glaube (1918–1919)", None),
        N(None, "Box 1, Folder 2 — Des hl. Augustinus Betrachtung über die Zeit (1930)", None),
        N(None, "Box 1, Folder 3 — Beilagen zu Phänomenologie der Anschauung und des Ausdrucks: Zusammenfassung (1920)", None),
        N(None, "Box 1, Folder 4 — Phänomenologie der Anschauung und des Ausdrucks (1920)", None),
        N(None, "Box 1, Folder 5 — Phänomenologie und Theologie (1927)", None),
        N(None, "Box 1, Folder 6 — Anmerkungen zum Theologievortrag (1927)", None),
        N(None, "Box 1, Folder 7 — Der Anfang der abendländischen Philosophie (1932)", None),
        N(None, "Box 1, Folder 8 — Beiträge I, pp. 1–493 (c. 1931)", None),
        N(None, "Box 1, Folder 9 — Beiträge II, pp. 494–933 (c. 1931)", None),
        N(None, "Box 2, Folder 1 — Besinnungen (c. 1931)", None),
        N(None, "Box 2, Folder 2 — Überlegungen VIII, IX (c. 1930s)", None),
        N(None, "Box 2, Folder 3 — Überlegungen X, XI (c. 1930s)", None),
        N(None, "Box 2, Folder 4 — Das Ereignis, Part I, pp. 1–114 (undated)", None),
        N(None, "Box 2, Folder 5 — Das Ereignis, Part II, pp. 115–259 (undated)", None),
        N(None, "Box 2, Folder 6 — Die Sage (undated)", None),
        N(None, "Box 2, Folder 7 — Über den Anfang (1941)", None),
        N(None, "Box 2, Folder 8 — Die Seynsgeschichte, II. Entwurf, Abschn. II (undated)", None),
        N(None, "Box 3, Folder 1 — Die Geschichte des Seyns, Part I, pp. 1–87 (1937)", None),
        N(None, "Box 3, Folder 2 — Die Geschichte des Seyns, Part II, pp. 1–37 (1937)", None),
        N(None, "Box 3, Folder 3 — Die Geschichte des Seyns, Part I [poor copy] (1937)", None),
        N(None, "Box 3, Folder 4 — Der Anklang (1936)", None),
        N(None, "Box 3, Folder 5 — Aus der Geschichte des Seyns (1939)", None),
        N(None, "Box 3, Folder 6 — Die Überwindung der Metaphysik, Part I (c. 1941 or 1948)", None),
        N(None, "Box 3, Folder 7 — Die Überwindung der Metaphysik, Part II (c. 1941 or 1961)", None),
        N(None, "Box 3, Folder 8 — Beantwortung der Fragen (1951–1952)", None),
        N(None, "Box 3, Folder 9 — Die Geschichte des Seyns als Metaphysik (1956)", None),
        N(None, "Box 3, Folder 10 — Die Metaphysik des deutschen Idealismus (1941)", None),
        N(None, "Box 3, Folder 11 — Parmenides und Heraklit: Vorlesung (c. 1942–1943)", None),
        N(None, "Box 3, Folder 12 — Kurze Wiederholungen zu Parmenides und Heraklit (c. 1942–1943)", None),
        N(None, "Box 3, Folder 13 — Die Wesensherkunft der Onto-Theo-Logik (1956–1957)", None),
        N(None, "Box 3, Folder 14 — Eine Auseinandersetzung mit Hegel aus dem Ansatz in der Negativität (undated)", None),
        N(None, "Box 4, Folder 1 — Neuzeitliche Naturwissenschaft und Moderne Technik (1976)", None),
        N(None, "Box 4, Folder 2 — Nietzsches Metaphysik (1939–1940)", None),
        N(None, "Box 4, Folder 3 — Über Nietzsches Wort “Gott ist tot” (1943)", None),
        N(None, "Box 4, Folder 4 — Einleitung in die Philosophie: Denken und Dichten (c. 1944)", None),
        N(None, "Box 4, Folder 5 — Denken und Dichten (c. 1944)", None),
        N(None, "Box 4, Folder 5 (additional) — Zu Hegels Phänomenologie des Geistes (undated)", None),
        N(None, "Box 4, Folder 6 — Physik des Aristoteles [Übungskurs on Physics III] (1951)", None),
        N(None, "Box 4, Folder 7 — Stundenübergänge zur Vorlesung “Was heißt Denken?” (undated)", None),
        N(None, "Box 4, Folder 8 — “Was heißt Denken?” (1951–1952)", None),
        N(None, "Box 4, Folder 9 — Erbetene Vorbemerkung zu einer Dichterlesung auf Bühlerhöhe (1951)", None),
        N(None, "Box 4, Folder 10 — Zur heutigen Dichtung (undated)", None),
        N(None, "Box 4, Folder 11 — Joh. P. Hebel, der Hausfreund (undated)", None),
        N(None, "Box 4, Folder 12 — Grundsätze des Denkens (1957)", None),
        N(None, "Box 4, Folder 13 — Überlieferte Sprache und technische Sprache (1962)", None),
        N(None, "Box 4, Folder 14 — Hinweise für ein Gespräch über nicht-objektivierendes Denken und Sprechen in der heutigen Theologie (1964)", None),
    ]),
    N(None, "Series 2: Martin Heidegger Recordings, 1960 (Box 5)", None, [
        N(None, "Box 5 — “Hölderlins Erde und Himmel”: Heidelberg lecture, 18 January 1960 (record album)", None),
    ]),
]

_LEVI_DOCTRINE = [
    N(None, "Introduction", 3),
    N("I", "The Candidate", 27),
    N("II", "The Pillars of the Temple", 37),
    N("III", "The Triangle of Solomon", 44),
    N("IV", "The Tetragram", 51),
    N("V", "The Pentagram", 60),
    N("VI", "Magical Equilibrium", 67),
    N("VII", "The Fiery Sword", 75),
    N("VIII", "Realisation", 79),
    N("IX", "Initiation", 86),
    N("X", "The Kabbalah", 89),
    N("XI", "The Magic Chain", 97),
    N("XII", "The Great Work", 106),
    N("XIII", "Necromancy", 111),
    N("XIV", "Transmutations", 120),
    N("XV", "Black Magic", 126),
    N("XVI", "Bewitchments", 128),
    N("XVII", "Astrology", 137),
    N("XVIII", "Charms and Philtres", 144),
    N("XIX", "The Stone of the Philosophers, Elagabalus", 152),
    N("XX", "The Universal Medicine", 157),
    N("XXI", "Divination", 160),
    N("XXII", "Summary and General Key of the Four Secret Sciences", 165),
]

_LEVI_RITUAL = [
    N(None, "Introduction", 175),
    N("I", "Preparations", 191),
    N("II", "Magical Equilibrium", 200),
    N("III", "The Triangle of Pantacles", 206),
    N("IV", "The Conjuration of the Four", 214),
    N("V", "The Blazing Pentagram", 224),
    N("VI", "The Medium and Mediator", 229),
    N("VII", "The Septenary of Talismans", 234),
    N("VIII", "A Warning to the Imprudent", 248),
    N("IX", "The Ceremonial of Initiates", 251),
    N("X", "The Key of Occultism", 256),
    N("XI", "The Triple Chain", 260),
    N("XII", "The Great Work", 264),
    N("XIII", "Necromancy", 270),
    N("XIV", "Transmutations", 281),
    N("XV", "The Sabbath of the Sorcerers", 288),
    N("XVI", "Witchcraft and Spells", 306),
    N("XVII", "The Writing of the Stars", 313),
    N("XVIII", "Philtres and Magnetism", 326),
    N("XIX", "The Mastery of the Sun", 335),
    N("XX", "The Thaumaturge", 339),
    N("XXI", "The Science of the Prophets", 346),
    N("XXII", "The Book of Hermes", 355),
]

LEVI = [
    N(None, "The Doctrine of Transcendent Magic", 3, _LEVI_DOCTRINE),
    N(None, "The Ritual of Transcendent Magic", 175, _LEVI_RITUAL),
    N(None, "Supplement to the Ritual: The Nuctemeron of Apollonius of Tyana", 387),
    N(None, "The Nuctemeron According to the Hebrews", 395),
]

AFNAN = [
    N(None, "Introduction", 9),
    N("I", "Persia in the Tenth Century", 39),
    N("II", "Life and Works of Avicenna", 57),
    N("III", "Problems of Logic", 83),
    N("IV", "Problems of Metaphysics", 106),
    N("V", "Problems of Psychology", 136),
    N("VI", "Problems of Religion", 168),
    N("VII", "Medicine and the Natural Sciences", 201),
    N("VIII", "Avicenna and the East", 233),
    N("IX", "Avicenna and the West", 258),
    N(None, "Conclusion", 289),
]

_CAMINADA_TREATISES = [
    N("First Treatise", "First Treatise", 4, [
        N("I.1", "On the goal of the Categories", 6),
        N("I.2", "On homonyms, synonyms, heteronyms, paronyms, and the like", 11),
        N("I.3", "On what is said of a subject and what exists in a subject", 19),
        N("I.4", "On the definition of the accident as “existent in a subject”", 28),
        N("I.5", "On the combinations of “to say of” and “to exist in”", 37),
        N("I.6", "On refuting the claim that one thing can be accident and substance in two respects", 44),
    ]),
    N("Second Treatise", "Second Treatise", 49, [
        N("II.1", "On genera, differentiae, the ten highest genera, and “existent”", 50),
        N("II.2", "On why accident is not a genus for the nine accidental categories", 57),
        N("II.3", "On those who required fewer or more categories", 61),
        N("II.4", "On realities that suggest the categories share a genus or fall outside them", 65),
        N("II.5", "On the number of the categories", 76),
    ]),
    N("Third Treatise", "Third Treatise", 82, [
        N("III.1", "On primary, secondary, and tertiary substance", 83),
        N("III.2", "On primary, secondary, and tertiary substance (continued)", 88),
        N("III.3", "On the descriptions and properties of substance", 95),
        N("III.4", "On beginning the treatment of quantity", 105),
    ]),
    N("Fourth Treatise", "Fourth Treatise", 119, [
        N("IV.1", "On the second division of quantity and quantity by accident", 120),
        N("IV.2", "On the properties of quantity", 128),
        N("IV.3", "On the relative: definition, indication, and types", 137),
        N("IV.4", "On the properties of the relative", 145),
        N("IV.5", "On the relative as a category and on relatives by accident", 151),
    ]),
    N("Fifth Treatise", "Fifth Treatise", 161, [
        N("V.1", "On quality and its primary subdivisions", 162),
        N("V.2", "On the division of quality into its four species", 169),
        N("V.3", "On state, habit, capacity, and incapacity", 176),
        N("V.4", "On doubts about capacity and incapacity", 181),
        N("V.5", "On affective qualities and affections", 187),
        N("V.6", "On solving the remaining doubts", 192),
    ]),
    N("Sixth Treatise", "Sixth Treatise", 196, [
        N("VI.1", "On the species of the fourth genus of quality", 197),
        N("VI.2", "On angle, countenance, and remaining doubts", 204),
        N("VI.3", "On quality and qualified, and the accidents of quality", 209),
        N("VI.4", "On a doubt concerning quality and relative", 214),
        N("VI.5", "On where and when", 219),
        N("VI.6", "On the rest of the ten categories", 224),
    ]),
    N("Seventh Treatise", "Seventh Treatise", 229, [
        N("VII.1", "On opposites", 230),
        N("VII.2", "On doubts attached to opposition", 238),
        N("VII.3", "On contraries: rules and properties", 247),
        N("VII.4", "On the prior and the posterior", 252),
    ]),
]

CAMINADA = [
    N(None, "Part I: Introduction and Translation", 1, [
        N(None, "Introduction", 9),
        N("1", "Premise: State of the Art", 12),
        N("2", "Avicenna’s Reception of Aristotle’s Categories", 16),
        N("3", "Avicenna’s Interpretation of Aristotle’s Categories", 40),
        N("4", "The Translation: Introductory Remarks", 101),
        N("Appendix", "Appendix", 105),
        N("Bibliography", "Bibliography", 113),
    ] + _CAMINADA_TREATISES),
    N(None, "Part II: Commentary", 5, [
        N(None, "Premise", 7),
        N("I.1", "Commentary on I.1", 8),
        N("I.2", "Commentary on I.2", 16),
        N("I.3", "Commentary on I.3", 27),
        N("I.4", "Commentary on I.4", 37),
        N("I.5", "Commentary on I.5", 47),
        N("I.6", "Commentary on I.6", 57),
        N("II.1", "Commentary on II.1", 61),
        N("II.2", "Commentary on II.2", 68),
        N("II.3", "Commentary on II.3", 72),
        N("II.4", "Commentary on II.4", 77),
        N("II.5", "Commentary on II.5", 86),
        N("III.1", "Commentary on III.1", 93),
        N("III.2", "Commentary on III.2", 99),
        N("III.3", "Commentary on III.3", 106),
        N("III.4", "Commentary on III.4", 115),
        N("IV.1", "Commentary on IV.1", 125),
        N("IV.2", "Commentary on IV.2", 131),
        N("IV.3", "Commentary on IV.3", 138),
        N("IV.4", "Commentary on IV.4", 145),
        N("IV.5", "Commentary on IV.5", 150),
        N("V.1", "Commentary on V.1", 156),
        N("V.2", "Commentary on V.2", 165),
        N("V.3", "Commentary on V.3", 169),
        N("V.4", "Commentary on V.4", 173),
        N("V.5", "Commentary on V.5", 176),
        N("V.6", "Commentary on V.6", 180),
        N("VI.1", "Commentary on VI.1", 184),
        N("VI.2", "Commentary on VI.2", 190),
        N("VI.3", "Commentary on VI.3", 194),
        N("VI.4", "Commentary on VI.4", 198),
        N("VI.5", "Commentary on VI.5", 201),
        N("VI.6", "Commentary on VI.6", 207),
        N("VII.1", "Commentary on VII.1", 212),
        N("VII.2", "Commentary on VII.2", 218),
        N("VII.3", "Commentary on VII.3", 225),
        N("VII.4", "Commentary on VII.4", 228),
    ]),
]

AVICENNA_PHYSICS = [
    N("I", "First Book: On the Causes and Principles of Natural Things", 1, [
        N("1", "Explaining the means by which to arrive at the science of natural things from their first principles", 1),
        N("2", "Enumerating the principles of natural things by assertion and supposition", 13),
        N("3", "How these principles are common", 27),
        N("4", "Examination of what Parmenides and Melissus said regarding the principles of being", 33),
        N("5", "On defining nature", 37),
        N("6", "On nature’s relation to matter, form, and motion", 45),
        N("7", "Of certain terms derived from nature and an explanation of their status", 50),
        N("8", "On how the science of physics conducts investigation and what it shares with other sciences", 54),
        N("9", "On defining the causes of greatest interest to the natural philosopher", 61),
        N("10", "On defining each of the four kinds of causes", 64),
        N("11", "On the interrelations of causes", 71),
        N("12", "On the divisions of causal states", 74),
        N("13", "Discussion of luck and chance: their difference and true state", 81),
        N("14", "Arguments of those in error concerning chance and luck, and their refutation", 91),
        N("15", "How causes enter into investigating and seeking the why-question and its answer", 103),
    ]),
    N("II", "Second Book: On Motion and That Which Follows It", 107, [
        N("1", "On motion", 107),
        N("2", "The relation of motion to the categories", 128),
        N("3", "Concerning the list of those categories alone in which motion occurs", 136),
        N("4", "Establishing the opposition of motion and rest", 152),
        N("5", "Beginning the account of place and reviewing those who deny and affirm it", 157),
        N("6", "The various schools of thought about place and a review of their arguments", 163),
        N("7", "Refuting those who say that place is matter, form, surface, or interval", 170),
        N("8", "The inconsistency of those who defend the void", 177),
        N("9", "The essence of place, its confirmation, and refutation of those who deny it", 201),
        N("10", "Beginning the discussion about time and refuting those in error about it", 219),
        N("11", "Identifying and affirming the essence of time", 229),
        N("12", "Explaining the instant", 237),
        N("13", "Solving skeptical puzzles about time, being in time, eternity, and the temporal expressions", 248),
    ]),
    N("III", "Third Book: Concerning What Belongs to Natural Things Owing to Their Quantity", 260, [
        N("1", "The manner of investigation peculiar to this book", 260),
        N("2", "On succession, contiguity, continuity, limit, being together, and being separate", 262),
        N("3", "The state of bodies with respect to division and the arguments of the detractors", 273),
        N("4", "Establishing the true opinion and refuting the false", 281),
        N("5", "Solution to the puzzles of those who prattle on about the atom", 302),
        N("6", "On distances, motions, and times, and that no first part belongs to them", 311),
        N("7", "Finitude and infinitude of bodies and people’s opinions concerning that", 320),
        N("8", "On the impossibility of an infinite body, magnitude, or number in an ordered series", 325),
        N("9", "How the infinite does and does not enter existence, and refuting actual infinity", 337),
        N("10", "That bodies are finite with respect to influencing and being influenced", 344),
        N("11", "That nothing precedes motion and time save the Creator, and that neither has a first moment", 359),
        N("12", "On the limiting point of natural forms and the least motion", 371),
        N("13", "On the directions of bodies", 380),
        N("14", "The natural directions of rectilinear motions", 389),
    ]),
    N("IV", "Fourth Book: On the Accidents of These Natural Things and Their Interrelations", 402, [
        N("1", "Of the subjects contained in this book", 402),
        N("2", "On the numerical unity of motion", 403),
        N("3", "On motion that is one in genus and species", 410),
        N("4", "Resolving the doubts raised against motion’s being one", 418),
        N("5", "On motions that are and are not in concert", 424),
        N("6", "On the contrariety of motions and their opposites", 432),
        N("7", "Of the opposition of motion and rest", 446),
        N("8", "Whether one motion can be continuous with another or requires rest", 450),
        N("9", "On naturally prior motion and the specific differences of motions", 463),
        N("10", "The way in which space and other things are natural to the body", 471),
        N("11", "That every body has a single natural space, for kind and individual", 477),
        N("12", "That every natural body has a principle of motion in place or position", 485),
        N("13", "Accidental motion", 497),
        N("14", "On forced motion and the mobile’s spontaneous motion", 504),
        N("15", "The states of motive causes and the interrelations of mover and mobile", 513),
    ]),
]

AVICENNA_CANON = [
    N("A", "The Treatise", 1, [
        N(None, "Preliminary Thesis: The Relation between the Canon of Medicine and Modern Thought", 1),
        N("I", "The Intellectual Culture Contemporary with Avicenna", None),
        N("II", "The Knowledge Presented by the Canon as Compared with That of To-Day", 5),
        N("III", "The Basic Difference between the Canon and Modern Medicine", 8),
        N("IV", "Special Differences between the Canon and Modern Medicine", 10),
        N("V", "Of Interest to the Scholar", None),
        N("VI", "Brief Survey of the Intention of This Treatise", 19),
        N(None, "The Doctrine of Matter and Form", 39),
        N(None, "Death and Destiny", None),
        N(None, "The Doctrine of the Breath", None),
        N(None, "Scholastic Psychology", 139),
        N(None, "The Bath-House", None),
        N(None, "Expiative Causes of Disease", None),
        N(None, "Chinese Sphygmology", None),
        N(None, "The Doctrine of the Pulse", 293),
        N(None, "Urinalysis, Ancient versus Modern", 349),
        N(None, "Concluding Survey", 553),
        N(None, "Appendix: Progress; Facts–Knowledge–Truth; The Materia Medica of the Canon", 569),
    ]),
    N("B", "The Translation", 22, [
        N(None, "Introductory Words", 22),
        N(None, "Book I, Part I: General Principles", 25, [
            N("Thesis I", "Definition and Scope of Medicine", 25),
            N("Thesis II", "Cosmology", 34),
            N("Thesis III", "The Temperaments", None),
            N("Thesis IV", "The Humours", None),
            N("Thesis V", "Anatomy", 93),
            N("Thesis VI", "General Physiology", 107),
            N(None, "Psychology", 135),
        ]),
        N(None, "Book I, Part II: Disorders of Health", 156),
        N(None, "Book I, Part III: The Preservation of Health", 357),
        N(None, "Book I, Part IV: The Treatment of Disease", 460),
        N(None, "Books II–V: Brief List of Contents", 532),
        N(None, "Translation of “De Viribus Cordis”", None),
        N(None, "Index", None),
    ]),
]


# ---------------------------------------------------------------------------
# Computer science, engineering, history and life-sciences catalogue additions
# ---------------------------------------------------------------------------

COMPARCH = [
    N("1", "Fundamentals of Quantitative Design and Analysis", 1),
    N("2", "Memory Hierarchy Design", 69),
    N("3", "Instruction-Level Parallelism and Its Exploitation", 145),
    N("4", "Data-Level Parallelism in Vector, SIMD, and GPU Architectures", 257),
    N("5", "Thread-Level Parallelism", 345),
    N("6", "Warehouse-Scale Computers to Exploit Request-Level and Data-Level Parallelism", 427),
    N("A", "Appendix A: Instruction Set Principles", None),
    N("B", "Appendix B: Review of Memory Hierarchy", None),
    N("C", "Appendix C: Pipelining: Basic and Intermediate Concepts", None),
    N("D", "Appendix D: Storage Systems (online)", None),
    N("E", "Appendix E: Embedded Systems (online)", None),
    N("F", "Appendix F: Interconnection Networks (online)", None),
    N("G", "Appendix G: Vector Processors in More Depth (online)", None),
    N("H", "Appendix H: Hardware and Software for VLIW and EPIC (online)", None),
    N("I", "Appendix I: Large-Scale Multiprocessors and Scientific Applications (online)", None),
    N("J", "Appendix J: Computer Arithmetic (online)", None),
    N("K", "Appendix K: Survey of Instruction Set Architectures (online)", None),
    N("L", "Appendix L: Historical Perspectives and References (online)", None),
]

ARCTIC_OPS = [
    N(None, "Introduction: Lessons Learned, Lost, and Relearned", 20),
    N("1", "“A Particularly Spectacular Piece of Demolition”: The Canadian-Led Raid on Spitzbergen, 1941", 48),
    N("2", "Lessons in Arctic Warfare: The Army Experience, 1945–55", 94),
    N("3", "Paper Tiger: The Mobile Striking Force and the Chimera of Arctic Defence", 152),
    N("4", "Operation CANON", 179),
    N("5", "On Frozen Wings and Waves: RCN Operations and RCAF Maritime Air in the Arctic, 1946–1950", 199),
    N("6", "The Labrador and the DEW Line", 231),
    N("7", "Canada’s Northern Deployments, 1970–89: Symbolism and Substance", 243),
    N("8", "Patrouille Nocturne", 264),
    N("9", "SAR HARTWELL", 275),
    N("10", "Operation Morning Light", 292),
    N("11", "“This is no ‘Milk Run’”: Operation Boxtop, 1956–2015", 317),
    N("12", "The CAF Returns to the Arctic, 2000–2006", 354),
    N("13", "The Arctic Response Company Groups: Presence and Mass", 378),
    N("14", "Survivability, Sustainability, and Maneuverability: Implementing DoD Arctic Strategy at the Tactical Level", 400),
    N("15", "Finding Ihuma: Inuit Leadership Norms and Canadian Ranger Operations", 417),
    N("16", "Search and Rescue in the Arctic", 434),
    N("17", "Planning Operation Nanook 2014: Lessons Learned from a Joint Task Force (North) Perspective", 473),
    N(None, "Conclusion: There Is No Glide Path in the Arctic — Operational Lessons Learned", 490),
]

TCPIP = [
    N("1", "Introduction", 16),
    N("2", "Link Layer", 36),
    N("3", "IP: Internet Protocol", 47),
    N("4", "ARP: Address Resolution Protocol", 66),
    N("5", "RARP: Reverse Address Resolution Protocol", 78),
    N("6", "ICMP: Internet Control Message Protocol", 83),
    N("7", "Ping Program", 99),
    N("8", "Traceroute Program", 112),
    N("9", "IP Routing", 129),
    N("10", "Dynamic Routing Protocols", 146),
    N("11", "UDP: User Datagram Protocol", 163),
    N("12", "Broadcasting and Multicasting", 192),
    N("13", "IGMP: Internet Group Management Protocol", 204),
    N("14", "DNS: The Domain Name System", 211),
    N("15", "TFTP: Trivial File Transfer Protocol", 229),
    N("16", "BOOTP: Bootstrap Protocol", 233),
    N("17", "TCP: Transmission Control Protocol", 242),
    N("18", "TCP Connection Establishment and Termination", 248),
    N("19", "TCP Interactive Data Flow", 285),
    N("20", "TCP Bulk Data Flow", 299),
    N("21", "TCP Timeout and Retransmission", 323),
    N("22", "TCP Persist Timer", 352),
    N("23", "TCP Keepalive Timer", 363),
    N("24", "TCP Futures and Performance", 372),
    N("25", "SNMP: Simple Network Management Protocol", 392),
    N("26", "Telnet and Rlogin: Remote Login", 425),
    N("27", "FTP: File Transfer Protocol", 451),
    N("28", "SMTP: Simple Mail Transfer Protocol", 475),
    N("29", "NFS: Network File System", 498),
    N("30", "Other TCP/IP Applications", 521),
    N("A", "Appendix A: The tcpdump Program", 532),
    N("B", "Appendix B: Computer Clocks", 539),
    N("C", "Appendix C: The sock Program", 542),
    N("D", "Appendix D: Solutions to Selected Exercises", 546),
    N("E", "Appendix E: Configurable Options", 566),
    N("F", "Appendix F: Source Code Availability", 582),
]

IRAN2 = [
    N("1", "Elam", 15),
    N("2", "Anshan in the Elamite and Achaemenian Periods", 39),
    N("3", "Media", 50),
    N("4", "The Scyths", 162),
    N("5", "The Rise of the Achaemenids and Establishment of Their Empire", 213),
    N("6", "Persia and the Greeks", 304),
    N("7", "Cyrus the Great (558–529 B.C.)", 403),
    N("8", "Alexander in Iran", 430),
    N("9", "The Persian Occupation of Egypt", 512),
    N("10", "The Babylonian Evidence of Achaemenian Rule in Mesopotamia", 539),
    N("11", "The Evidence of the Persepolis Tablets", 598),
    N("12", "Achaemenid Coins, Weights and Measures", 620),
    N("13", "The Old Eastern Iranian World View According to the Avesta", 650),
    N("14", "The Religion of Achaemenian Iran", 674),
    N("15", "Aramaic in the Achaemenian Empire", 708),
    N("16", "Old Iranian Calendar", 724),
    N("17", "Classic Achaemenian Architecture and Sculpture", 803),
    N("18", "The Behistun Relief", 838),
    N("19", "Tepe Nush-i Jan: The Median Settlement", 842),
    N("20", "Pasargadae", 848),
    N("21", "Metalwork and Glyptic", 866),
    N("Appendix I", "Plant Names", 880),
    N("Appendix II", "The Achaemenid Dynasty", 884),
]

IRAN4 = [
    N("1", "The Arab Conquest of Iran and Its Aftermath", 1),
    N("2", "The ‘Abbasid Caliphate in Iran", 57),
    N("3", "The Tahirids and Saffarids", 90),
    N("4", "The Samanids", 136),
    N("5", "The Early Ghaznavids", 162),
    N("6", "The Minor Dynasties of Northern Iran", 198),
    N("7", "Iran under the Buyids", 250),
    N("8", "Tribes, Cities and Social Organization", 305),
    N("9", "The Visual Arts", 329),
    N("10", "Numismatics", 364),
    N("11", "The Exact Sciences", 378),
    N("12", "Life Sciences, Alchemy and Medicine", 396),
    N("13", "Philosophy and Cosmology; Sufism", 419),
    N("14", "The Religious Sciences", 464),
    N("15", "Sects and Heresies", 481),
    N("16", "Nasir-i Khusrau and Iranian Isma‘ilism", 520),
    N("17", "Zoroastrian Literature after the Muslim Conquest", 543),
    N("18", "Arabic Literature in Iran", 566),
    N("19", "The Rise of the New Persian Language", 595),
    N("20", "The Ruba‘i in Early Persian Literature; ‘Umar Khayyam", 633),
]

IRAN7 = [
    N("1", "Nadir Shah and the Afsharid Legacy", 3),
    N("2", "The Zand Dynasty", 63),
    N("3", "Agha Muhammad Khan and the Establishment of the Qajar Dynasty", 104),
    N("4", "Iran during the Reigns of Fath ‘Ali Shah and Muhammad Shah", 144),
    N("5", "Iran under the Later Qajars, 1848–1922", 174),
    N("6", "The Pahlavi Autocracy: Riza Shah, 1921–1941", 213),
    N("7", "The Pahlavi Autocracy: Muhammad Riza Shah, 1941–1979", 244),
    N("8", "Iranian Relations with the Ottoman Empire in the Eighteenth and Nineteenth Centuries", 297),
    N("9", "Iranian Relations with Russia and the Soviet Union, to 1921", 314),
    N("10", "Iranian Relations with the European Trading Companies, to 1798", 350),
    N("11", "Iranian Relations with Great Britain and British India, 1798–1921", 374),
    N("12", "Iranian Foreign Policy, 1921–1979", 426),
    N("13", "Land Tenure and Revenue Administration in the Nineteenth Century", 459),
    N("14", "The Tribes in Eighteenth- and Nineteenth-Century Iran", 506),
    N("15", "The Traditional Iranian City in the Qajar Period", 542),
    N("16", "European Economic Penetration, 1872–1921", 590),
    N("17", "Economic Development, 1921–1979", 608),
    N("18", "The Iranian Oil Industry", 639),
    N("19", "Religious Forces in Eighteenth- and Nineteenth-Century Iran", 705),
    N("20", "Religious Forces in Twentieth-Century Iran", 732),
    N("21", "Popular Entertainment, Media and Social Change in Twentieth-Century Iran", 765),
    N("22", "Printing, the Press and Literature in Modern Iran", 815),
    N("23", "Persian Painting under the Zand and Qajar Dynasties", 870),
    N("24", "The Arts of the Eighteenth to Twentieth Centuries: Architecture, Ceramics, Metalwork, Textiles", 890),
]

FM336 = [
    N(None, "Preface", None),
    N("1", "Electronic Warfare Overview", None),
    N("2", "Electronic Warfare in Full Spectrum Operations", None),
    N("3", "Electronic Warfare Organization", None),
    N("4", "Electronic Warfare and the Operations Process", None),
    N("5", "Coordination, Deconfliction, and Synchronization", None),
    N("6", "Integration with Joint and Multinational Operations", None),
    N("7", "Electronic Warfare Capabilities", None),
    N("A", "Appendix A: The Electromagnetic Environment", None),
    N("B", "Appendix B: Electronic Warfare Input to Operation Plans and Orders", None),
    N("C", "Appendix C: Electronic Warfare Running Estimate", None),
    N("D", "Appendix D: Electronic Warfare-Related Reports and Messages", None),
    N("E", "Appendix E: Army and Joint Electronic Warfare Capabilities", None),
    N("F", "Appendix F: Tools and Resources Related to Electronic Warfare", None),
]

JACKSON = [
    N("1", "Introduction", 17),
    N("2", "Representing and Measuring Networks", 39),
    N("3", "Empirical Background on Social and Economic Networks", 83),
    N("4", "Random Graph-Based Models of Networks", 107),
    N("5", "Growing Random Networks", 167),
    N("6", "Strategic Network Formation", 201),
    N("7", "Diffusion through Networks", 239),
    N("8", "Learning and Networks", 287),
    N("9", "Decisions, Behavior, and Games on Networks", 333),
    N("10", "Networked Markets", 423),
    N("11", "Game-Theoretic Models of Network Formation", 477),
    N("12", "Allocation Rules, Networks, and Cooperative Games", 531),
    N("13", "Observing and Measuring Social Interaction", 561),
    N("14", "Afterword", 593),
]

SOCIAL_ENGINEERING = [
    N("1", "A Look into the World of Social Engineering", None),
    N("2", "Information Gathering", None),
    N("3", "Elicitation", None),
    N("4", "Pretexting: How to Become Anyone", None),
    N("5", "Mind Tricks: Psychological Principles Used in Social Engineering", None),
    N("6", "Influence: The Power of Persuasion", None),
    N("7", "The Tools of the Social Engineer", None),
    N("8", "Case Studies: Dissecting the Social Engineer", None),
    N("9", "Prevention and Mitigation", None),
]

GPML = [
    N("1", "Introduction", 1),
    N("2", "Regression", 7),
    N("3", "Classification", 33),
    N("4", "Covariance Functions", 79),
    N("5", "Model Selection and Adaptation of Hyperparameters", 105),
    N("6", "Relationships between GPs and Other Models", 129),
    N("7", "Theoretical Perspectives", 151),
    N("8", "Approximation Methods for Large Datasets", 171),
    N("9", "Further Issues and Conclusions", 189),
    N("A", "Appendix A: Mathematical Background", 199),
    N("B", "Appendix B: Gaussian Markov Processes", 207),
]

MRBEAST = [
    N(None, "Prelude: What This Book Is", 3),
    N("1", "What Makes a YouTube Video Viral?", 5),
    N("2", "Creating Content", 10),
    N("3", "Creative", 24),
    N("4", "Your Career", 35),
]

FPV_TECHNIQUES = [
    N("1", "«Классика»", 6),
    N("2", "«Свободная охота»", 7),
    N("3", "«FPV-рой»", 8),
    N("4", "«Сопровождение атаки штурмовой группы FPV-дронами»", 9),
    N("5", "«FPV-дрон в засаде»", 10),
    N("6", "«Комбинированный удар»", 11),
    N("7", "«Двойной удар»", 12),
    N("8", "«FPV-ловушка»", 13),
    N("9", "«FPV-минер»", 14),
    N("10", "«FPV-сапер»", 15),
    N("11", "«FPV-сброс»", 16),
    N("12", "«FPV-дракон»", 17),
    N("13", "«FPV-ПВО»", 18),
    N("14", "«FPV-диверсант»", 19),
    N("15", "«FPV-на матке»", 20),
    N("16", "«FPV-на проводах»", 21),
    N("17", "«Досмотр зданий»", 22),
    N("18", "«FPV-матюгальник»", 23),
    N("19", "«Залистывание»", 24),
]

FPV = [
    N("I", "Введение", 3),
    N("II", "Общие сведения об FPV-дронах", 4),
    N("III", "Тактические приёмы использования FPV-дронов", 6, FPV_TECHNIQUES),
    N("IV", "Способы противодействия FPV-дронам", 25),
    N("V", "Заключение", 31),
]

MEMETICISM = [
    N("1", "Memetic Philosopher’s Stone — Philosopher’s Meme", 1),
    N("2", "Memæsis", 2),
    N("3", "Soul Fragments", 3),
    N("4", "Communicated Forms as Memes; Soul Fragment Resonance", 3),
    N("5", "Soul Nexuses", 4),
    N("6", "Interpretation of an Integration State", 4),
    N("7", "Knowledge Polarity Continuum; State-Based and Transcendent Identities", 5),
    N("8", "Digital Methodology: Templating; The Crown Memeplex", 7),
]

AFRL = [
    N("1", "Fundamental Objective", 1),
    N("2", "Approach of the Design Process", 2),
    N("3", "Products", 7),
    N("4", "Assessment", 11),
    N("5", "Appendix 1: Road Runner 1X Vehicle Concept", 32),
    N("6", "Appendix 2: Road Runner 2X Vehicle Concept", 47),
    N("7", "Appendix 3: Road Runner 3X Vehicle Concept", 62),
    N("8", "Appendix 4: Road Runner 4X Vehicle Concept", 77),
    N("9", "Appendix 5: Road Runner 5X Vehicle Concept", 92),
    N("10", "Appendix 6: Trajectory Data", 107),
]

VERNADSKY_BIOSPHERE = [
    N("I", "Part One: The Biosphere in the Cosmos", 43, [
        N("1", "The Biosphere in the Cosmic Medium", 43),
        N("2", "The Biosphere as a Region of Transformation of Cosmic Energy", 47),
        N("3", "The Empirical Generalization and the Hypothesis", 51),
        N("4", "Living Matter in the Biosphere", 56),
        N("5", "The Multiplication of Organisms and Geochemical Energy in Living Matter", 60),
        N("6", "Photosynthetic Living Matter", 72),
        N("7", "Some Remarks on Living Matter in the Mechanism of the Biosphere", 85),
    ]),
    N("II", "Part Two: The Domain of Life", 91, [
        N("1", "The Biosphere: An Envelope of the Earth", 91),
        N("2", "Living Matter of the First and Second Orders in the Biosphere", 103),
        N("3", "The Limits of Life", 113),
        N("4", "The Limits of Life in the Biosphere", 117),
        N("5", "Life in the Hydrosphere", 126),
        N("6", "Geochemical Cycles of the Living Concentrations and Films of the Hydrosphere", 134),
        N("7", "Living Matter on Land", 142),
        N("8", "The Relationship between the Living Films and Concentrations of the Hydrosphere and Those of Land", 148),
    ]),
]

VERNADSKY_NOOSPHERE = [
    N("1", "The Biosphere", 1),
    N("2", "The Noösphere", 5),
]
