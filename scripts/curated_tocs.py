"""Curated table-of-contents data for sources whose printed TOC has no reliable
PDF outline or text layer.

Provenance:
- feynman-computation: OCR of the printed Contents pages (Addison-Wesley, 1996).
- calkin-solutions: OCR of the printed Contents pages (World Scientific, 1999).
- avicenna-infinity: headings and page ranges of Zarepour (2020), AGPh 102(3), 379-425.
- griffiths-qm-solutions: text layer of the Contents page (2nd ed. instructor solutions).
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
