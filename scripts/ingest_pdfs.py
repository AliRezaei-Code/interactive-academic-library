#!/usr/bin/env python3
"""Ingest source PDFs into structured curriculum manifests.

The script only extracts bibliographic structure (chapter/section titles and
page references). It never copies textbook prose into the repository.

Usage:
    python3 scripts/ingest_pdfs.py

Local PDF paths are resolved through BOOKS_DIR and TELEGRAM_DIR. The ten
Landau & Lifshitz volumes can be downloaded from the public GitHub mirror
referenced in scripts/book_sources.json if LANDAU_DIR does not contain them.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys
import urllib.request
from pathlib import Path
from typing import Any

import fitz  # PyMuPDF

sys.path.insert(0, str(Path(__file__).resolve().parent))
import curated_tocs as curated  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
BOOKS_OUT = ROOT / "src" / "content" / "books"
DOWNLOADS = Path(os.environ.get("BOOKS_DIR", "/media/ali0rez/ext4-Linux/downloads"))
TELEGRAM = Path(os.environ.get("TELEGRAM_DIR", str(DOWNLOADS / "Telegram Desktop")))
LANDAU_DIR = Path(os.environ.get("LANDAU_DIR", "/tmp/opencode/landau"))

LANDAU_REPO_API = "https://api.github.com/repos/AliRezaei-Code/Course_of_Theoretical_Physics_Landau_Lifshitz/contents"
LANDAU_REPO_URL = "https://github.com/AliRezaei-Code/Course_of_Theoretical_Physics_Landau_Lifshitz"

# ---------------------------------------------------------------------------
# Book metadata. `source` points at the local file name used for ingestion.
# ---------------------------------------------------------------------------
BOOKS: list[dict[str, Any]] = [
    {
        "id": "feynman-computation", "code": "TH-CS-01",
        "title": "Feynman Lectures on Computation", "shortTitle": "Lectures on Computation",
        "author": "Richard P. Feynman (ed. Anthony J. G. Hey & Robin W. Allen)",
        "edition": "1st", "year": 1996, "group": "Computation", "category": "Theoretical Computer Science",
        "description": "Feynman's Caltech course on what computers can and cannot do, from file-clerk machines and Turing machines to reversible logic, information theory, and the thermodynamics and quantum mechanics of computation.",
        "source": {"file": "Richard_Feynman_Feynman_Lectures_on_Computation_Addison_Wesley,.pdf", "dir": "telegram", "pages": 162, "sha256": "97ba4071c390"},
        "extraction": "curated:feynman-computation",
        "concepts": ["turing-machine", "reversible-computation", "landauer-principle", "quantum-computation", "information-theory"],
    },
    {
        "id": "feynman-gravitation", "code": "TH-PHY-02",
        "title": "Feynman Lectures on Gravitation", "shortTitle": "Lectures on Gravitation",
        "author": "Richard P. Feynman (ed. Brian Hatfield)",
        "edition": "1st", "year": 1995, "group": "Physics", "category": "Relativity & Gravitation",
        "description": "Feynman's 1962-63 Caltech lectures deriving gravity as the field of a massless spin-2 graviton and connecting the quantum field-theoretic viewpoint with the geometric principle of equivalence.",
        "source": {"file": "Richard_Feynman_Feynman_Lectures_on_Gravitation_Addison_Wesley,.pdf", "dir": "telegram", "pages": 273, "sha256": "52ac4c36336c"},
        "extraction": "gravitation",
        "concepts": ["equivalence-principle", "graviton", "general-relativity", "gravitational-redshift"],
    },
    {
        "id": "griffiths-electrodynamics", "code": "TH-PHY-03",
        "title": "Introduction to Electrodynamics", "shortTitle": "Electrodynamics (Griffiths)",
        "author": "David J. Griffiths",
        "edition": "4th", "year": 2012, "group": "Physics", "category": "Electromagnetism",
        "description": "The standard undergraduate introduction to electricity and magnetism, distinguished by its clear vector-calculus foundations and physical intuition for fields, potentials, and Maxwell's equations.",
        "source": {"file": "David J. Griffiths-Introduction to Electrodynamics-Addison-Wesley (2012).pdf", "dir": "downloads", "pages": 623, "sha256": "6a404b4436f9"},
        "extraction": "outline",
        "concepts": ["vector-calculus", "divergence", "curl", "gauss-law", "maxwell-equations"],
    },
    {
        "id": "landau-mechanics", "code": "TH-PHY-01",
        "title": "Mechanics", "shortTitle": "Mechanics (Landau & Lifshitz)",
        "author": "L. D. Landau & E. M. Lifshitz",
        "edition": "3rd English (Course of Theoretical Physics, Vol. 1)", "year": 1976, "group": "Physics", "category": "Classical Mechanics",
        "description": "A terse, foundational treatment of classical mechanics built from the principle of least action, symmetry and conservation laws, canonical equations, and adiabatic invariants.",
        "source": {"file": "Vol 1 - Landau, Lifshitz - Mechanics (3rd ed, 1976).pdf", "dir": "landau", "pages": 197, "sha256": "33997581d502", "url": LANDAU_REPO_URL, "alternateFile": "Mechanics, Third Edition, by L D Landau, E.M. Lifshitz.pdf"},
        "extraction": "landau-roman", "contentsPages": [4, 5],
        "concepts": ["least-action", "lagrangian", "noether-theorem", "hamiltonian", "canonical-equations"],
    },
    {
        "id": "nielsen-chuang", "code": "TH-CS-02",
        "title": "Quantum Computation and Quantum Information", "shortTitle": "Quantum Computation & Information",
        "author": "Michael A. Nielsen & Isaac L. Chuang",
        "edition": "10th Anniversary", "year": 2010, "group": "Computation", "category": "Quantum Information",
        "description": "The canonical textbook of quantum information science: qubits, quantum circuits, algorithms, noise and error correction, and the mathematical theory of information in quantum systems.",
        "source": {"file": "Quantum_Computation_and_Quantum_Information,_10th_Anniversary_Edition.pdf", "dir": "telegram", "pages": 710, "sha256": "0032657dd255"},
        "extraction": "outline",
        "concepts": ["qubit", "bloch-sphere", "quantum-gates", "entanglement", "quantum-circuits"],
    },
    {
        "id": "calkin-solutions", "code": "TH-PHY-04",
        "title": "Lagrangian and Hamiltonian Mechanics: Solutions to the Exercises", "shortTitle": "Calkin Solutions",
        "author": "M. G. Calkin",
        "edition": "1st", "year": 1999, "group": "Physics", "category": "Classical Mechanics",
        "description": "Complete worked solutions to the exercises in Calkin's Lagrangian and Hamiltonian Mechanics, covering Newton's laws through action-angle variables and non-integrable systems.",
        "source": {"file": "Lagrangian_and_Hamiltonian_Mechanics_Solutions_to_the_Exercises.pdf", "dir": "telegram", "pages": 239, "sha256": "3420f446f24d"},
        "extraction": "curated:calkin",
        "concepts": ["lagrangian", "hamiltonian", "canonical-transformations", "action-angle"],
    },
    {
        "id": "hamill-lagrangians", "code": "TH-PHY-05",
        "title": "A Student's Guide to Lagrangians and Hamiltonians", "shortTitle": "Lagrangians & Hamiltonians (Hamill)",
        "author": "Patrick Hamill",
        "edition": "1st", "year": 2014, "group": "Physics", "category": "Classical Mechanics",
        "description": "A concise, example-rich bridge from Newtonian mechanics to variational principles, Lagrange's equations, Hamilton's equations, canonical transformations, and Hamilton-Jacobi theory.",
        "source": {"file": "A_Students_Guide_to_Lagrangians_and_Hamiltonians_by_Patrick_Hamill.pdf", "dir": "telegram", "pages": 186, "sha256": "85657b95b25f"},
        "extraction": "outline",
        "concepts": ["calculus-of-variations", "euler-lagrange", "lagrangian", "hamiltonian", "poisson-brackets"],
    },
    {
        "id": "griffiths-qm", "code": "TH-PHY-06",
        "title": "Introduction to Quantum Mechanics", "shortTitle": "Quantum Mechanics (Griffiths & Schroeter)",
        "author": "David J. Griffiths & Darrell F. Schroeter",
        "edition": "3rd", "year": 2018, "group": "Physics", "category": "Quantum Mechanics",
        "description": "A lucid first course in quantum mechanics emphasizing the wave function, the Schrodinger equation, operator formalism, and approximation methods, with a modern chapter on symmetries.",
        "source": {"file": "Introduction_to_Quantum_Mechanics_3rd_Edition_with_Second_errata.pdf", "dir": "telegram", "pages": 528, "sha256": "98621b00cada"},
        "extraction": "outline",
        "concepts": ["wavefunction", "schrodinger-equation", "uncertainty-principle", "infinite-square-well", "eigenstates"],
    },
    {
        "id": "canada-coin", "code": "TH-PRO-01",
        "title": "Counter-Insurgency Operations", "shortTitle": "Counter-Insurgency Operations",
        "author": "Canadian Army Land Force Doctrine (B-GL-323-004/FP-003)",
        "edition": "2008", "year": 2008, "group": "Professional Reading", "category": "Military Doctrine",
        "description": "Canadian Army doctrine on the nature of insurgency, the principles of counter-insurgency, and the strategic, operational, and tactical considerations that shape campaign design.",
        "source": {"file": "CanadaCOIN.pdf", "dir": "telegram", "pages": 249, "sha256": "dae0283d51ef"},
        "extraction": "outline",
        "concepts": ["counter-insurgency", "campaign-design", "operational-art"],
    },
    {
        "id": "canada-land-ops", "code": "TH-PRO-02",
        "title": "Land Operations", "shortTitle": "Land Operations",
        "author": "Canadian Army Land Force Doctrine (B-GL-300-001/FP-001)",
        "edition": "2008", "year": 2008, "group": "Professional Reading", "category": "Military Doctrine",
        "description": "Canadian Army keystone doctrine describing the operating environment, the nature of land combat, fighting power, and the frameworks used to plan and integrate land operations.",
        "source": {"file": "CanadaLandOps.pdf", "dir": "telegram", "pages": 457, "sha256": "cd852f3e902d"},
        "extraction": "outline",
        "concepts": ["land-power", "fighting-power", "battlespace", "campaign-design"],
    },
    {
        "id": "avicenna-infinity", "code": "TH-PHI-01",
        "title": "Avicenna on Mathematical Infinity", "shortTitle": "Avicenna on Infinity",
        "author": "Mohammad Saleh Zarepour",
        "edition": "Archiv fur Geschichte der Philosophie 102(3), 379-425", "year": 2020, "group": "Mathematics & Philosophy", "category": "Philosophy of Mathematics",
        "description": "A study of Avicenna's mathematical finitism and the Mapping Argument, revealing an unexpectedly modern grasp of one-to-one correspondence as a tool for comparing infinite collections.",
        "source": {"file": "Avicenna on Mathematical Infinity.pdf", "dir": "telegram", "pages": 47, "sha256": "23373d3774d4"},
        "extraction": "curated:avicenna",
        "concepts": ["actual-infinity", "potential-infinity", "bijection", "mathematical-finitism"],
    },
    {
        "id": "feynman-lectures-vol1", "code": "TH-PHY-07",
        "title": "The Feynman Lectures on Physics, Volume I", "shortTitle": "Feynman Lectures, Vol. I",
        "author": "Richard P. Feynman, Robert B. Leighton & Matthew Sands",
        "edition": "New Millennium", "year": 2010, "group": "Physics", "category": "General Physics",
        "description": "Volume I of the legendary Caltech course: mechanics, radiation, heat, and the unifying physical ideas behind them, told with unmatched clarity and playfulness.",
        "source": {"file": "The_Feynman_Lectures_on_Physics,_Vol_1_Mainly_Mechanics,_Radiation.pdf", "dir": "telegram", "pages": 968, "sha256": "ccf3979fc6a6"},
        "extraction": "feynman_lectures",
        "concepts": ["conservation-of-energy", "newtons-laws", "symmetry", "least-action"],
    },
    {
        "id": "feynman-lectures-vol2", "code": "TH-PHY-08",
        "title": "The Feynman Lectures on Physics, Volume II", "shortTitle": "Feynman Lectures, Vol. II",
        "author": "Richard P. Feynman, Robert B. Leighton & Matthew Sands",
        "edition": "New Millennium", "year": 2010, "group": "Physics", "category": "Electromagnetism",
        "description": "Volume II treats electromagnetism and matter through vector calculus, fields, Maxwell's equations, and the wave phenomena that follow from them.",
        "source": {"file": "The_Feynman_Lectures_on_Physics,_Vol_2_Mainly_Electromagnetism_and.pdf", "dir": "telegram", "pages": 1096, "sha256": "b90a04d274c5"},
        "extraction": "feynman_lectures",
        "concepts": ["vector-fields", "divergence", "curl", "maxwell-equations", "electromagnetic-waves"],
    },
    {
        "id": "feynman-lectures-vol3", "code": "TH-PHY-09",
        "title": "The Feynman Lectures on Physics, Volume III", "shortTitle": "Feynman Lectures, Vol. III",
        "author": "Richard P. Feynman, Robert B. Leighton & Matthew Sands",
        "edition": "New Millennium", "year": 2010, "group": "Physics", "category": "Quantum Mechanics",
        "description": "Volume III introduces quantum mechanics from the two-slit experiment onward, using probability amplitudes as the central conceptual and mathematical object.",
        "source": {"file": "The Feynman Lectures on Physics, Vol. 3 Quantum Mechanics.pdf", "dir": "telegram", "pages": 688, "sha256": "d5b322e8a6c0"},
        "extraction": "feynman_lectures",
        "concepts": ["probability-amplitude", "double-slit", "superposition", "uncertainty-principle"],
    },
    {
        "id": "griffiths-qm-solutions", "code": "TH-PHY-10",
        "title": "Introduction to Quantum Mechanics, 2nd ed.: Solutions Manual", "shortTitle": "QM Solutions Manual",
        "author": "David J. Griffiths",
        "edition": "2nd (instructor solutions)", "year": 2005, "group": "Physics", "category": "Quantum Mechanics",
        "description": "Companion solutions manual for the second edition of Griffiths' Quantum Mechanics. Treated here as a problem-solving companion, not as a primary textbook.",
        "source": {"file": "Griffiths_D_J_Introduction_to_quantum_mechanics_2nd_ed_Solutions.pdf", "dir": "telegram", "pages": 303, "sha256": "c82f52f7c239"},
        "extraction": "curated:griffiths-solutions",
        "concepts": ["wavefunction", "schrodinger-equation", "perturbation-theory"],
    },
    {
        "id": "landau-fields", "code": "TH-PHY-11", "landauVolume": 2,
        "title": "The Classical Theory of Fields", "shortTitle": "Classical Theory of Fields",
        "author": "L. D. Landau & E. M. Lifshitz",
        "edition": "4th revised English (Course of Theoretical Physics, Vol. 2)", "year": 1975, "group": "Physics", "category": "Relativity & Field Theory",
        "description": "Relativistic mechanics, the electromagnetic field, and Einstein's gravitational equations developed together from the principle of least action.",
        "source": {"file": "Vol 2 - Landau, Lifshitz-The Classical Theory Of Fields.pdf", "dir": "landau", "pages": 387, "sha256": "57de03326f8e", "url": LANDAU_REPO_URL},
        "extraction": "landau-chapter", "contentsPages": [7, 9],
        "concepts": ["special-relativity", "spacetime-interval", "lorentz-transformation", "maxwell-equations", "general-relativity"],
    },
    {
        "id": "landau-quantum-mechanics", "code": "TH-PHY-12", "landauVolume": 3,
        "title": "Quantum Mechanics: Non-Relativistic Theory", "shortTitle": "Quantum Mechanics (Landau & Lifshitz)",
        "author": "L. D. Landau & E. M. Lifshitz",
        "edition": "3rd revised English (Course of Theoretical Physics, Vol. 3)", "year": 1977, "group": "Physics", "category": "Quantum Mechanics",
        "description": "Landau and Lifshitz's comprehensive formulation of non-relativistic quantum mechanics, from the uncertainty principle and operator algebra to scattering theory.",
        "source": {"file": "Vol 3 - Landau, Lifshitz - Quantum mechanics - non-relativistic theory (3ed., 1991).pdf", "dir": "landau", "pages": 691, "sha256": "a11b5d2d60aa", "url": LANDAU_REPO_URL},
        "extraction": "landau-roman", "contentsPages": [5, 9],
        "concepts": ["uncertainty-principle", "superposition", "operators", "schrodinger-equation", "angular-momentum"],
    },
    {
        "id": "landau-qed", "code": "TH-PHY-13", "landauVolume": 4,
        "title": "Quantum Electrodynamics", "shortTitle": "Quantum Electrodynamics (Landau & Lifshitz)",
        "author": "L. D. Landau & E. M. Lifshitz",
        "edition": "2nd English (Course of Theoretical Physics, Vol. 4)", "year": 1982, "group": "Physics", "category": "Quantum Field Theory",
        "description": "Relativistic quantum theory of photons, electrons, and their interactions, including the diagram technique, radiative corrections, and QED asymptotics.",
        "source": {"file": "Vol 4 - Landau, Lifshitz - Quantum electrodynamics (2ed., 1982).pdf", "dir": "landau", "pages": 666, "sha256": "e749b644323e", "url": LANDAU_REPO_URL},
        "extraction": "landau-roman", "contentsPages": [7, 10],
        "concepts": ["dirac-equation", "photons", "qed", "feynman-diagrams"],
    },
    {
        "id": "landau-stat-phys-1", "code": "TH-PHY-14", "landauVolume": 5,
        "title": "Statistical Physics, Part 1", "shortTitle": "Statistical Physics I",
        "author": "L. D. Landau & E. M. Lifshitz",
        "edition": "3rd English (Course of Theoretical Physics, Vol. 5)", "year": 1980, "group": "Physics", "category": "Statistical Mechanics",
        "description": "The Gibbs distribution, thermodynamics, ideal quantum gases, solids, phase equilibria, fluctuations, and continuous phase transitions.",
        "source": {"file": "Vol 5 - Landau, Lifshitz - Statistical Physics Part 1 (3rd, 1980).pdf", "dir": "landau", "pages": 562, "sha256": "069ef5f12953", "url": LANDAU_REPO_URL},
        "extraction": "landau-roman", "contentsPages": [5, 8],
        "concepts": ["gibbs-distribution", "entropy", "fermi-dirac", "bose-einstein", "phase-transitions"],
    },
    {
        "id": "landau-fluid-mechanics", "code": "TH-PHY-15", "landauVolume": 6,
        "title": "Fluid Mechanics", "shortTitle": "Fluid Mechanics (Landau & Lifshitz)",
        "author": "L. D. Landau & E. M. Lifshitz",
        "edition": "2nd English (Course of Theoretical Physics, Vol. 6)", "year": 1987, "group": "Physics", "category": "Fluid Mechanics",
        "description": "Ideal and viscous fluids, turbulence, boundary layers, sound, shock waves, combustion, relativistic fluids, and superfluid dynamics.",
        "source": {"file": "Vol 6 - Landau, Lifshitz - Fluid mechanics (2nd ed, 1987).pdf", "dir": "landau", "pages": 551, "sha256": "8190abbc3e37", "url": LANDAU_REPO_URL},
        "extraction": "landau-roman", "contentsPages": [3, 6],
        "concepts": ["euler-equation", "navier-stokes", "turbulence", "shock-waves", "sound-waves"],
    },
    {
        "id": "landau-elasticity", "code": "TH-PHY-16", "landauVolume": 7,
        "title": "Theory of Elasticity", "shortTitle": "Theory of Elasticity",
        "author": "L. D. Landau & E. M. Lifshitz",
        "edition": "3rd English (Course of Theoretical Physics, Vol. 7)", "year": 1986, "group": "Physics", "category": "Continuum Mechanics",
        "description": "Stress, strain, Hooke's law, rods and plates, elastic waves, dislocations, and thermal conduction and viscosity in solids.",
        "source": {"file": "Vol 7 - Landau, Lifshitz-Theory Of Elasticity.pdf", "dir": "landau", "pages": 177, "sha256": "56d75114061e", "url": LANDAU_REPO_URL},
        "extraction": "landau-roman", "contentsPages": [7, 8],
        "concepts": ["strain-tensor", "stress-tensor", "hookes-law", "elastic-waves"],
    },
    {
        "id": "landau-electrodynamics-continua", "code": "TH-PHY-17", "landauVolume": 8,
        "title": "Electrodynamics of Continuous Media", "shortTitle": "Electrodynamics of Continua",
        "author": "L. D. Landau & E. M. Lifshitz",
        "edition": "2nd English (Course of Theoretical Physics, Vol. 8)", "year": 1984, "group": "Physics", "category": "Electromagnetism",
        "description": "Macroscopic electrodynamics of conductors, dielectrics, magnets, and superconductors, including magnetohydrodynamics, nonlinear optics, and X-ray diffraction.",
        "source": {"file": "Vol 8 - Landau, Lifshitz - Electrodynamics Of Continuous Media (2ed, 1984).pdf", "dir": "landau", "pages": 474, "sha256": "ef10e22be0bb", "url": LANDAU_REPO_URL},
        "extraction": "landau-roman", "contentsPages": [4, 7],
        "concepts": ["dielectrics", "ferromagnetism", "superconductivity", "magnetohydrodynamics"],
    },
    {
        "id": "landau-stat-phys-2", "code": "TH-PHY-18", "landauVolume": 9,
        "title": "Statistical Physics, Part 2", "shortTitle": "Statistical Physics II",
        "author": "L. D. Landau & E. M. Lifshitz",
        "edition": "2nd English (Course of Theoretical Physics, Vol. 9)", "year": 1980, "group": "Physics", "category": "Statistical Mechanics",
        "description": "The quantum theory of condensed matter: Fermi liquids, Green's functions, superfluidity, superconductivity, electrons in crystals, magnetism, and fluctuations.",
        "source": {"file": "Vol 9 - Landau, Lifshitz - Statistical physics Part 2 (2nd ed, 1981).pdf", "dir": "landau", "pages": 397, "sha256": "04a277944b9b", "url": LANDAU_REPO_URL},
        "extraction": "landau-roman", "contentsPages": [5, 7],
        "concepts": ["fermi-liquid", "greens-functions", "superfluidity", "superconductivity", "magnons"],
    },
    {
        "id": "landau-physical-kinetics", "code": "TH-PHY-19", "landauVolume": 10,
        "title": "Physical Kinetics", "shortTitle": "Physical Kinetics",
        "author": "E. M. Lifshitz & L. P. Pitaevskii",
        "edition": "1st English (Course of Theoretical Physics, Vol. 10)", "year": 1981, "group": "Physics", "category": "Statistical Mechanics",
        "description": "Kinetic theory of gases, plasmas, and quantum liquids, covering the Boltzmann equation, Landau damping, transport phenomena, and non-equilibrium diagram techniques.",
        "source": {"file": "Vol 10 - Landau, Lifshitz - Physical Kinetics (1ed., 1981).pdf", "dir": "landau", "pages": 462, "sha256": "277ca8b5ae99", "url": LANDAU_REPO_URL},
        "extraction": "landau-roman", "contentsPages": [4, 6],
        "concepts": ["boltzmann-equation", "landau-damping", "plasma-physics", "transport-theory"],
    },
    # --- Philosophy & Avicenna studies (added 2026-12-27) -------------------
    {
        "id": "hegel-collected-works", "code": "TH-PHI-02",
        "title": "Collected Works of Georg Wilhelm Friedrich Hegel", "shortTitle": "Hegel: Collected Works",
        "author": "Georg Wilhelm Friedrich Hegel",
        "edition": "Delphi Classics ebook edition", "year": 2019, "group": "Philosophy", "category": "German Idealism",
        "description": "A single-volume collection of Hegel's major works in English: the Phenomenology of Spirit, the Logic, the Philosophy of Mind, the Philosophy of Right, the Philosophy of Fine Art, the Philosophy of History, the Lectures on the History of Philosophy and on the Proofs of the Existence of God, with critical essays and a biography.",
        "source": {"file": "Collected Works of Hegel.pdf", "dir": "downloads", "pages": 6531, "sha256": "af12970caedf"},
        "extraction": "outline",
        "concepts": ["hegelian-dialectic", "phenomenology-of-spirit", "absolute-idealism", "philosophy-of-history"],
    },
    {
        "id": "heidegger-nietzsche", "code": "TH-PHI-03",
        "title": "Nietzsche, Volumes I & II", "shortTitle": "Heidegger: Nietzsche I & II",
        "author": "Martin Heidegger (trans. David Farrell Krell)",
        "edition": "One-volume English edition", "year": 1991, "group": "Philosophy", "category": "Nietzsche & Metaphysics",
        "description": "Heidegger's lecture courses on Nietzsche: Volume I reads The Will to Power as art and as the overturning of Platonism; Volume II develops the eternal recurrence of the same and the figure of Zarathustra.",
        "source": {"file": "Heidegger+Nietzsche+1+and+2.pdf", "dir": "downloads", "pages": 598, "sha256": "1ba0bb4a48b7"},
        "extraction": "outline",
        "concepts": ["will-to-power", "eternal-recurrence", "nihilism", "metaphysics"],
    },
    {
        "id": "heidegger-thinking", "code": "TH-PHI-04",
        "title": "What Is Called Thinking?", "shortTitle": "Heidegger: What Is Called Thinking?",
        "author": "Martin Heidegger (trans. Fred D. Wieck & J. Glenn Gray)",
        "edition": "First Harper & Row English edition", "year": 1968, "group": "Philosophy", "category": "Phenomenology & Hermeneutics",
        "description": "Heidegger's two-part lecture course on thinking as a calling: the history of the question of being, Nietzsche's Zarathustra, technology, and the difference between calculative and meditative thinking.",
        "source": {"file": "Heidegger_What_Is_Called_Thinking.pdf", "dir": "downloads", "pages": 274, "sha256": "59e845269c3f"},
        "extraction": "curated:heidegger-thinking",
        "concepts": ["meditative-thinking", "calculative-thinking", "being", "nietzsche"],
    },
    {
        "id": "heidegger-technology", "code": "TH-PHI-05",
        "title": "The Question Concerning Technology and Other Essays", "shortTitle": "Heidegger: The Question Concerning Technology",
        "author": "Martin Heidegger (trans. William Lovitt)",
        "edition": "First Harper & Row English edition", "year": 1977, "group": "Philosophy", "category": "Phenomenology & Hermeneutics",
        "description": "Five essays on technology, the turning, Nietzsche's 'God is dead', the age of the world picture, and science and reflection, translated from Die Technik und die Kehre, Holzwege, and Vorträge und Aufsätze.",
        "source": {"file": "Heidegger_Martin_The_Question_Concerning_Technology_and_Other_Essays.pdf", "dir": "downloads", "pages": 214, "sha256": "b5f2660d81cf"},
        "extraction": "curated:heidegger-technology",
        "concepts": ["enframing", "technology", "world-picture", "nihilism"],
    },
    {
        "id": "heidegger-collection", "code": "TH-PHI-06",
        "title": "Martin Heidegger Collection, ca. 1918–1976", "shortTitle": "Heidegger Collection (Loyola UA1999.03)",
        "author": "Loyola University Chicago Archives & Special Collections (UA1999.03)",
        "edition": "Archival finding aid", "year": 1999, "group": "Philosophy", "category": "Archival Finding Aid",
        "description": "Finding aid for the Martin Heidegger Collection at Loyola University Chicago: typescripts and photocopies of Heidegger's manuscripts and notes (1918–1976), chiefly typed by Fritz Heidegger, plus a 1960 record album in the second series.",
        "source": {"file": "SC.40-philosophy-heidegger-collection-1918-1976-UA199.03.doc", "dir": "downloads", "pages": 5, "sha256": "7d1e3946642d"},
        "extraction": "curated:heidegger-collection",
        "concepts": ["archival-finding-aid", "manuscripts", "heidegger", "phenomenology"],
    },
    {
        "id": "deleuze-guattari-atp", "code": "TH-PHI-07",
        "title": "A Thousand Plateaus: Capitalism and Schizophrenia", "shortTitle": "Deleuze & Guattari: A Thousand Plateaus",
        "author": "Gilles Deleuze & Félix Guattari (trans. Brian Massumi)",
        "edition": "English edition", "year": 1987, "group": "Philosophy", "category": "Post-Structuralism",
        "description": "Fifteen plateaus on rhizomes, multiplicities, strata, sign regimes, faciality, becoming, the refrain, nomadology, the State apparatus, and the smooth and the striated.",
        "source": {"file": "Deleuze_and_Guattari_A_Thousand_Plateaus.pdf", "dir": "downloads", "pages": 629, "sha256": "178a5c269e17"},
        "extraction": "curated:atp",
        "concepts": ["rhizome", "plateau", "schizoanalysis", "nomadology"],
    },
    {
        "id": "ccru-writings", "code": "TH-PHI-08",
        "title": "CCRU: Writings 1997–2003", "shortTitle": "CCRU: Writings 1997–2003",
        "author": "Ccru (Cybernetic Culture Research Unit)",
        "edition": "Time Spiral Press edition", "year": 2015, "group": "Philosophy", "category": "Cybernetics & Theory-Fiction",
        "description": "Collected writings of the Cybernetic Culture Research Unit: communiqués, hyperstition, the Numogram, Lemurian time war, cybergothic fragments, glossary, and an appendix on TV demonism.",
        "source": {"file": "[Ccru,_Nick_Land]_Ccru_Writings_1997-2003(BookZZ.org) (1).pdf", "dir": "downloads", "pages": 342, "sha256": "995129ac9e9a"},
        "extraction": "outline",
        "concepts": ["hyperstition", "numogram", "cybernetics", "theory-fiction"],
    },
    {
        "id": "levi-transcendental-magic", "code": "TH-PHI-09",
        "title": "Transcendental Magic: Its Doctrine and Ritual", "shortTitle": "Lévi: Transcendental Magic",
        "author": "Éliphas Lévi (Alphonse Louis Constant), trans. A. E. Waite",
        "edition": "English translation by A. E. Waite", "year": 1896, "group": "Philosophy", "category": "Occultism & Esotericism",
        "description": "Lévi's systematic exposition of Western occultism in two parts, Doctrine and Ritual, each with twenty-two chapters, followed by the Nuctemeron of Apollonius of Tyana.",
        "source": {"file": "transcendentalma00leviuoft.pdf", "dir": "downloads", "pages": 444, "sha256": "db8e9a7fb604"},
        "extraction": "curated:levi",
        "concepts": ["occultism", "kabbalah", "ritual-magic", "tarot"],
    },
    {
        "id": "girard-evolution", "code": "TH-PHI-10",
        "title": "Evolution and Conversion: Dialogues on the Origins of Culture", "shortTitle": "Girard: Evolution and Conversion",
        "author": "René Girard with Pierpaolo Antonello & João Cezar de Castro Rocha",
        "edition": "First English edition", "year": 2007, "group": "Philosophy", "category": "Mimetic Theory & Religion",
        "description": "Dialogues in which Girard retraces the mimetic mechanism, the scapegoat, the symbolic species, and the relation of Christianity to modernity, with an introduction and chronology.",
        "source": {"file": "eb0ce-rene-girard-with-pierpaolo-antonello-joao-cezar-de-castro-rocha-evolution-and-conversion-dialogues-on-the-origins-of-culture.pdf", "dir": "downloads", "pages": 297, "sha256": "72b3e33587ae"},
        "extraction": "curated:girard-evolution",
        "concepts": ["mimetic-desire", "scapegoat-mechanism", "sacred-violence", "christianity"],
    },
    {
        "id": "jeffrey-girard-review", "code": "TH-PHI-11",
        "title": "René Girard: I See Satan Fall Like Lightning (review essay)", "shortTitle": "Jeffrey: Review of Girard",
        "author": "David Lyle Jeffrey",
        "edition": "Iowa Journal of Cultural Studies 7 (Fall 2005), 121–124", "year": 2005, "group": "Philosophy", "category": "Review Essay",
        "description": "A four-page review essay assessing Girard's I See Satan Fall Like Lightning, its mimetic account of violence, and its reading of the gospels against Nietzsche and Derrida.",
        "source": {"file": "ijcs-29528-jeffrey.pdf", "dir": "downloads", "pages": 4, "sha256": "00ac250d9293"},
        "extraction": "curated:jeffrey-girard",
        "concepts": ["mimetic-desire", "victim", "gospels", "nietzsche"],
    },
    {
        "id": "avicenna-theology", "code": "TH-PHI-12",
        "title": "Avicenna on Theology", "shortTitle": "Avicenna on Theology (Arberry)",
        "author": "Avicenna (Ibn Sīnā), trans. Arthur J. Arberry",
        "edition": "Wisdom of the East series (reprint of 1951 ed.)", "year": 1951, "group": "Philosophy", "category": "Islamic Theology",
        "description": "Arberry's translation of key theological texts by Avicenna, with an introduction, autobiography and biography, on the nature of God, predestination, prophecy, prayer, the after-life, and the poem of the soul.",
        "source": {"file": "Ibn-Sina-Avicenna-on-Theology-trans.-Arberry.pdf", "dir": "downloads", "pages": 44, "sha256": "069820ac24af"},
        "extraction": "curated:avicenna-theology",
        "concepts": ["necessary-being", "prophecy", "predestination", "islamic-theology"],
    },
    {
        "id": "afnan-avicenna", "code": "TH-PHI-13",
        "title": "Avicenna: His Life and Works", "shortTitle": "Afnan: Avicenna, His Life and Works",
        "author": "Soheil M. Afnan",
        "edition": "First edition", "year": 1958, "group": "Philosophy", "category": "Biography & Islamic Philosophy",
        "description": "Afnan's study of Avicenna in his tenth-century Persian context, tracing his life, logic, metaphysics, psychology, religion, medicine, and his reception in East and West.",
        "source": {"file": "afnan.pdf", "dir": "downloads", "pages": 149, "sha256": "9967b5fd0ae1"},
        "extraction": "curated:afnan",
        "concepts": ["avicenna", "islamic-philosophy", "logic", "metaphysics"],
    },
    {
        "id": "caminada-avicenna-categories", "code": "TH-PHI-14",
        "title": "Avicenna (Ibn Sīnā), Book of the Cure, Categories (al-Maqūlāt): Introduction, Translation and Commentary", "shortTitle": "Caminada: Avicenna’s Categories",
        "author": "Niccolò Caminada",
        "edition": "PhD thesis, Scuola Normale Superiore / Sorbonne Université", "year": 2019, "group": "Philosophy", "category": "Ancient & Islamic Philosophy",
        "description": "A critical introduction, annotated English translation, and commentary on Avicenna's al-Maqūlāt (Categories) from the Book of the Cure, including Greek and Arabic background and detailed doctrinal analysis.",
        "source": {"file": "Tesi_Caminada.pdf", "dir": "downloads", "pages": 621, "sha256": "39edf846f032", "alternateFile": "Tesi_Caminada (1).pdf"},
        "extraction": "curated:caminada",
        "concepts": ["avicenna", "categories", "islamic-logic", "ontology"],
    },
    {
        "id": "avicenna-physics-healing", "code": "TH-PHI-15",
        "title": "The Physics of the Healing (al-Shifāʾ, al-Ṭabīʿiyyāt): Books I–IV", "shortTitle": "Avicenna: Physics of the Healing",
        "author": "Avicenna (Ibn Sīnā), trans. Jon McGinnis",
        "edition": "English translation (Brigham Young University Press)", "year": 2009, "group": "Philosophy", "category": "Natural Philosophy",
        "description": "Avicenna's Physics from the Book of the Cure: four books on causes and principles, motion, place and time, the continuum and the infinite, and the accidents and unity of natural motion.",
        "source": {"file": "fisica_de_avicena.pdf", "dir": "downloads", "pages": 1137, "sha256": "83e5d1884233"},
        "extraction": "curated:avicenna-physics",
        "concepts": ["natural-philosophy", "motion", "causation", "infinity"],
    },
    {
        "id": "avicenna-canon-medicine", "code": "TH-PHI-16",
        "title": "A Treatise on the Canon of Medicine of Avicenna", "shortTitle": "Avicenna: Canon of Medicine",
        "author": "Avicenna (Ibn Sīnā), trans. O. Cameron Gruner",
        "edition": "AMS Press reprint of the 1930 London edition", "year": 1973, "group": "Philosophy", "category": "History of Medicine",
        "description": "Gruner's 1930 translation of the First Book of Avicenna's Canon of Medicine, accompanied by a treatise comparing the Canon with modern medicine and a translation of De Viribus Cordis.",
        "source": {"file": "Avicenna_Canon-of-Medicine_text.pdf", "dir": "downloads", "pages": 641, "sha256": "f65f7bcae599", "alternateFile": "Canon-of-Medicine.pdf"},
        "extraction": "curated:avicenna-canon",
        "concepts": ["canon-of-medicine", "history-of-medicine", "humours", "pulse"],
    },
    # --- Computer science, engineering, history & life sciences (2026-12-27) --
    {
        "id": "computer-architecture-quantitative", "code": "TH-CS-03",
        "title": "Computer Architecture: A Quantitative Approach", "shortTitle": "Computer Architecture (Hennessy & Patterson)",
        "author": "John L. Hennessy & David A. Patterson",
        "edition": "5th", "year": 2012, "group": "Computation", "category": "Computer Architecture",
        "description": "The fifth edition of the quantitative approach to computer architecture: memory hierarchies, instruction-level and data-level parallelism, thread-level parallelism, and warehouse-scale computing, plus reference appendices.",
        "source": {"file": "Computer Architecture, Fifth Edition- A Quantitative Approach.pdf", "dir": "downloads", "pages": 848, "sha256": "55edcab4c3fd"},
        "extraction": "curated:comparch",
        "concepts": ["computer-architecture", "pipelining", "memory-hierarchy", "parallelism"],
    },
    {
        "id": "inside-the-machine", "code": "TH-CS-04",
        "title": "Inside the Machine: An Illustrated Introduction to Microprocessors and Computer Architecture", "shortTitle": "Inside the Machine",
        "author": "Jon Stokes",
        "edition": "1st", "year": 2007, "group": "Computation", "category": "Microarchitecture",
        "description": "An illustrated tour of microprocessor design: basic execution, pipelining, superscalar execution, caches, and the microarchitectures of the Pentium, PowerPC, Pentium 4, Core 2, and PowerPC 970.",
        "source": {"file": "Inside Machine.pdf", "dir": "downloads", "pages": 320, "sha256": "b9c0bd73c816"},
        "extraction": "outline",
        "concepts": ["microarchitecture", "pipelining", "superscalar", "caching"],
    },
    {
        "id": "rf-stealth", "code": "TH-ENG-01",
        "title": "An Introduction to RF Stealth", "shortTitle": "RF Stealth",
        "author": "David L. Lynch Jr.",
        "edition": "2nd", "year": 2021, "group": "Engineering", "category": "Radar & Electronic Warfare",
        "description": "Stealth and low-probability-of-intercept radar engineering: radar cross-section, shaping and absorbing materials, intercept receivers, exploitation of the environment, stealth waveforms, antennas, and passive observables testing.",
        "source": {"file": "An Introduction to RF Stealth (Radar, Sonar and Navigation) -- David L_ Lynch Jr_ -- 2, 2021 -- Institution of Engineering and Technology -- 9781839531590 -- b8038bd8d01090ede8ed8ad962a99ca3 -- Anna’s Archive.pdf", "dir": "downloads", "pages": 615, "sha256": "b71226980815"},
        "extraction": "outline",
        "concepts": ["stealth", "radar-cross-section", "low-probability-of-intercept", "electronic-warfare"],
    },
    {
        "id": "calculus-early-transcendentals", "code": "TH-MAT-01",
        "title": "Calculus: Early Transcendentals", "shortTitle": "Calculus (Stewart, 9th ed.)",
        "author": "James Stewart, Daniel Clegg & Saleem Watson",
        "edition": "9th Metric Edition", "year": 2021, "group": "Mathematics & Philosophy", "category": "Calculus",
        "description": "A complete single-variable and multivariable calculus course with early transcendentals: limits, derivatives, integrals, differential equations, sequences and series, and vector calculus.",
        "source": {"file": "Calculus Early Transcendentals 9th Edition Metric Edition by James Stewart, Daniel Clegg, Saleem Watson.pdf", "dir": "downloads", "pages": 1421, "sha256": "01880ca48283"},
        "extraction": "outline",
        "concepts": ["limits", "derivatives", "integrals", "series"],
    },
    {
        "id": "canadian-arctic-operations", "code": "TH-PRO-03",
        "title": "Canadian Armed Forces Arctic Operations, 1941–2015: Lessons Learned, Lost, and Relearned", "shortTitle": "Canadian Arctic Operations",
        "author": "Adam Lajeunesse & P. Whitney Lackenbauer (eds.)",
        "edition": "1st", "year": 2017, "group": "Professional Reading", "category": "Arctic & Joint Operations",
        "description": "An operational history of Canadian military activity in the Arctic from the Second World War to 2015, with seventeen case-study chapters on raids, exercises, sovereignty patrols, search and rescue, and northern deployments.",
        "source": {"file": "2017-AL-PWL-CAF-Arctic-Ops.pdf", "dir": "downloads", "pages": 539, "sha256": "09e3adf15ea8"},
        "extraction": "curated:arctic-ops",
        "concepts": ["arctic-operations", "joint-operations", "lessons-learned", "canadian-armed-forces"],
    },
    {
        "id": "introduction-to-algorithms", "code": "TH-CS-05",
        "title": "Introduction to Algorithms", "shortTitle": "Introduction to Algorithms (CLRS)",
        "author": "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest & Clifford Stein",
        "edition": "4th", "year": 2022, "group": "Computation", "category": "Algorithms & Data Structures",
        "description": "The comprehensive algorithms reference: foundations and asymptotic analysis, sorting, data structures, advanced design techniques, graph algorithms, and selected advanced topics.",
        "source": {"file": "Introduction_to_Algorithms_Thomas_H_Cormen,_Charles_E_Leiserson.pdf", "dir": "telegram", "pages": 1677, "sha256": "1164896930d1"},
        "extraction": "outline",
        "concepts": ["algorithms", "data-structures", "dynamic-programming", "graph-algorithms"],
    },
    {
        "id": "cambridge-history-iran-vol1", "code": "TH-HIS-01",
        "title": "The Cambridge History of Iran, Volume 1: The Land of Iran", "shortTitle": "Cambridge History of Iran I",
        "author": "W. B. Fisher (ed.)",
        "edition": "1st", "year": 1968, "group": "History", "category": "Iranian History",
        "description": "The first volume of the Cambridge History of Iran surveys the land and its people: physical geography, geology, climate, hydrography, vegetation, fauna, early settlement, population, and economic life.",
        "source": {"file": "Cambridge History of Iran. Vol.1.pdf", "dir": "telegram", "pages": 803, "sha256": "d1c518ed3e68"},
        "extraction": "outline",
        "concepts": ["iran", "physical-geography", "economic-history", "demography"],
    },
    {
        "id": "cambridge-history-iran-vol2", "code": "TH-HIS-02",
        "title": "The Cambridge History of Iran, Volume 2: The Median and Achaemenian Periods", "shortTitle": "Cambridge History of Iran II",
        "author": "Ilya Gershevitch (ed.)",
        "edition": "1st", "year": 1985, "group": "History", "category": "Iranian History",
        "description": "Twenty-one chapters on Elam, Media, the Scythians, the rise and organisation of the Achaemenian Empire, Persia and the Greeks, and the archaeological and documentary evidence for Achaemenian rule.",
        "source": {"file": "Cambridge History of Iran. vol.2.pdf", "dir": "telegram", "pages": 940, "sha256": "fbe5abd5c83f"},
        "extraction": "curated:iran2",
        "concepts": ["achaemenid-empire", "elam", "media", "persia"],
    },
    {
        "id": "cambridge-history-iran-vol3", "code": "TH-HIS-03",
        "title": "The Cambridge History of Iran, Volume 3(1): The Seleucid, Parthian and Sasanian Periods", "shortTitle": "Cambridge History of Iran III(1)",
        "author": "Ehsan Yarshater (ed.)",
        "edition": "1st", "year": 1983, "group": "History", "category": "Iranian History",
        "description": "Political, numismatic, religious, and cultural history of Iran from the Seleucids through the Arsacids and Sasanians, including Iran's relations with Mesopotamia, Armenia, Rome, Byzantium, China, and the Arabs.",
        "source": {"file": "Cambridge History of Iran. Vol.3.pdf", "dir": "telegram", "pages": 861, "sha256": "5df85fd40191"},
        "extraction": "outline",
        "concepts": ["seleucids", "parthians", "sasanians", "numismatics"],
    },
    {
        "id": "cambridge-history-iran-vol4", "code": "TH-HIS-04",
        "title": "The Cambridge History of Iran, Volume 4: The Period from the Arab Invasion to the Saljuqs", "shortTitle": "Cambridge History of Iran IV",
        "author": "R. N. Frye (ed.)",
        "edition": "1st", "year": 1975, "group": "History", "category": "Iranian History",
        "description": "Iran from the Arab conquest through the Tahirids, Saffarids, Samanids, Ghaznavids, minor dynasties and Buyids, with chapters on social organisation, the visual arts, numismatics, the exact and life sciences, theology, and literature.",
        "source": {"file": "Cambridge History of Iran. Vol.4.pdf", "dir": "telegram", "pages": 711, "sha256": "04e50b75ab00"},
        "extraction": "curated:iran4",
        "concepts": ["abbasid-caliphate", "samanids", "buyids", "islamic-science"],
    },
    {
        "id": "cambridge-history-iran-vol6", "code": "TH-HIS-05",
        "title": "The Cambridge History of Iran, Volume 6: The Timurid and Safavid Periods", "shortTitle": "Cambridge History of Iran VI",
        "author": "Peter Jackson & Laurence Lockhart (eds.)",
        "edition": "1st", "year": 1986, "group": "History", "category": "Iranian History",
        "description": "The Timurid and Safavid centuries: dynastic history, administration, trade, science, religion, philosophy, carpets and textiles, architecture, painting, and Persian literature.",
        "source": {"file": "Cambridge History of Iran. Vol.6.pdf", "dir": "telegram", "pages": 1156, "sha256": "1cacd2b3283e"},
        "extraction": "outline",
        "concepts": ["timurids", "safavids", "persian-art", "religion"],
    },
    {
        "id": "cambridge-history-iran-vol7", "code": "TH-HIS-06",
        "title": "The Cambridge History of Iran, Volume 7: From Nadir Shah to the Islamic Republic", "shortTitle": "Cambridge History of Iran VII",
        "author": "Peter Avery, Gavin Hambly & Charles Melville (eds.)",
        "edition": "1st", "year": 1991, "group": "History", "category": "Iranian History",
        "description": "Iran from 1722 to 1979: the Afsharids, Zands, Qajars and Pahlavis; foreign relations with the Ottomans, Russia, Britain and Europe; land, tribes, cities, oil, religion, media, literature, and the arts.",
        "source": {"file": "Cambridge History of Iran. Vol.7.pdf", "dir": "telegram", "pages": 1164, "sha256": "cf3c67f6398b"},
        "extraction": "curated:iran7",
        "concepts": ["qajar-dynasty", "pahlavi", "iranian-oil", "modern-iran"],
    },
    {
        "id": "how-to-think-about-algorithms", "code": "TH-CS-06",
        "title": "How to Think about Algorithms", "shortTitle": "How to Think about Algorithms (Edmonds)",
        "author": "Jeff Edmonds",
        "edition": "2nd", "year": 2024, "group": "Computation", "category": "Algorithms & Problem Solving",
        "description": "A structured introduction to algorithm design through loop invariants, recursion, optimization problems, greedy algorithms, dynamic programming, and reductions, with exercises and partial solutions.",
        "source": {"file": "Jeff Edmonds - How to Think about Algorithms-Cambridge University Press (2024).pdf", "dir": "downloads", "pages": 618, "sha256": "ae274216792b", "alternateFile": "Jeff Edmonds - How to Think about Algorithms-Cambridge University Press (2024) (1).pdf"},
        "extraction": "outline",
        "concepts": ["loop-invariants", "recursion", "dynamic-programming", "greedy-algorithms"],
    },
    {
        "id": "fourier-transform-signal-processing", "code": "TH-ENG-02",
        "title": "Fourier Transform: Signal Processing and Physical Sciences", "shortTitle": "Fourier Transform (Salih)",
        "author": "Salih Mohammed Salih (ed.)",
        "edition": "Open-access edited volume", "year": 2015, "group": "Engineering", "category": "Signal Processing",
        "description": "Eight chapters on Fourier-transform methods: recursive fast transforms, GNSS multipath mitigation, sensitivity analysis, Henstock–Kurzweil integral transforms, double infinitesimal transforms, deconvolution, Gabor–Fourier analysis, and mineralogical characterisation.",
        "source": {"file": "Salih_Mohammed_Salih_Fourier_Transform_Signal_Processing_and_Physical.pdf", "dir": "downloads", "pages": 218, "sha256": "0f6ea2eaa3c0"},
        "extraction": "outline",
        "concepts": ["fourier-transform", "fft", "signal-processing", "gabor-analysis"],
    },
    {
        "id": "tcp-ip-illustrated-vol1", "code": "TH-CS-07",
        "title": "TCP/IP Illustrated, Volume 1: The Protocols", "shortTitle": "TCP/IP Illustrated, Vol. 1",
        "author": "W. Richard Stevens",
        "edition": "1st", "year": 1994, "group": "Computation", "category": "Computer Networking",
        "description": "A protocol-by-protocol tour of the TCP/IP suite — link layer, IP, ARP, RARP, ICMP, routing, UDP, IGMP, DNS, TFTP, BOOTP, TCP, SNMP, and application protocols — with packet-level explanations.",
        "source": {"file": "TCP-IP Illustrated Volunme 1-The Protocols.pdf", "dir": "downloads", "pages": 590, "sha256": "fef283d28d40"},
        "extraction": "curated:tcpip",
        "concepts": ["tcp-ip", "ip-routing", "tcp-congestion", "dns"],
    },
    {
        "id": "vernadsky-the-biosphere", "code": "TH-BIO-01",
        "title": "The Biosphere", "shortTitle": "Vernadsky: The Biosphere",
        "author": "Vladimir I. Vernadsky (trans. David B. Langmuir)",
        "edition": "English-language edition, revised and annotated by Mark A. S. McMenamin", "year": 1998, "group": "Life Sciences", "category": "Biogeochemistry & Earth Systems",
        "description": "Vernadsky's 1926 monograph on the biosphere as a planetary envelope of living matter, tracing cosmic energy, photosynthesis, geochemical cycles, the limits of life, and life in the hydrosphere and on land.",
        "source": {"file": "vladimir-i-vernadsky-the-biosphere.pdf", "dir": "downloads", "pages": 93, "sha256": "69c14d6f9f8c"},
        "extraction": "curated:vernadsky-biosphere",
        "concepts": ["biosphere", "living-matter", "biogeochemistry", "cosmic-energy"],
    },
    {
        "id": "vernadsky-biosphere-noosphere", "code": "TH-BIO-02",
        "title": "The Biosphere and the Noösphere", "shortTitle": "Vernadsky: Biosphere and Noösphere",
        "author": "Vladimir I. Vernadsky",
        "edition": "American Scientist 33(1), January 1945, pp. 1–12", "year": 1945, "group": "Life Sciences", "category": "Biogeochemistry & Earth Systems",
        "description": "Vernadsky's 1945 essay on the biosphere as a geological envelope and on the noösphere as the new planetary stage in which human thought and technology become a geological force.",
        "source": {"file": "Vernadsky_WI_1945_The_Biosphere_and_the_Noosphere.pdf", "dir": "downloads", "pages": 13, "sha256": "cca9336aa271"},
        "extraction": "curated:vernadsky-noosphere",
        "concepts": ["noosphere", "biosphere", "living-matter", "geological-force"],
    },
    {
        "id": "mathematical-logic-tourlakis", "code": "TH-MAT-02",
        "title": "Mathematical Logic", "shortTitle": "Mathematical Logic (Tourlakis)",
        "author": "George Tourlakis",
        "edition": "1st", "year": 2008, "group": "Mathematics & Philosophy", "category": "Mathematical Logic",
        "description": "A rigorous first course in mathematical logic: Boolean connective calculus, syntax and semantics, soundness and completeness, predicate logic, equality, and an introduction to Gödel's incompleteness theorems.",
        "source": {"file": "Mathematical Logic -- George Tourlakis -- 1, 2008 -- Wiley -- 0470280743 -- 145c309bf0a8c70c9c0f3a8b29657ce6 -- Anna’s Archive (1).pdf", "dir": "downloads", "pages": 315, "sha256": "e9cb5ec0e735"},
        "extraction": "outline",
        "concepts": ["propositional-logic", "predicate-logic", "completeness", "godel-theorems"],
    },
    {
        "id": "mcwp-3-40-5-electronic-warfare", "code": "TH-PRO-04",
        "title": "MCWP 3-40.5: Electronic Warfare", "shortTitle": "MCWP 3-40.5 Electronic Warfare",
        "author": "U.S. Marine Corps",
        "edition": "Marine Corps Warfighting Publication", "year": 2003, "group": "Professional Reading", "category": "Military Doctrine — Electronic Warfare",
        "description": "Marine Corps doctrine for electronic warfare: electronic warfare support, electronic attack, electronic protection, spectrum management, command and control, planning, joint and multinational operations, and MAGTF capabilities.",
        "source": {"file": "MCWP 3-40.5 Electronic Warfare.pdf", "dir": "downloads", "pages": 74, "sha256": "cb9ff33a332e"},
        "extraction": "outline",
        "concepts": ["electronic-warfare", "spectrum-management", "electronic-attack", "electronic-protection"],
    },
    {
        "id": "fm-3-36-electronic-warfare", "code": "TH-PRO-05",
        "title": "FM 3-36: Electronic Warfare in Operations", "shortTitle": "FM 3-36 Electronic Warfare",
        "author": "U.S. Department of the Army",
        "edition": "25 February 2009", "year": 2009, "group": "Professional Reading", "category": "Military Doctrine — Electronic Warfare",
        "description": "Army doctrine for integrating electronic warfare across full-spectrum operations: organisation, the operations process, coordination and deconfliction, joint and multinational integration, capabilities, and appendices.",
        "source": {"file": "fm3-36(09).pdf", "dir": "downloads", "pages": 114, "sha256": "3133d262011c"},
        "extraction": "curated:fm336",
        "concepts": ["electronic-warfare", "operations-process", "joint-operations", "spectrum-management"],
    },
    {
        "id": "series-i-milling-machines-manual", "code": "TH-ENG-04",
        "title": "Installation, Operation, Maintenance, and Parts List: Series I Milling Machines", "shortTitle": "Series I Milling Machines Manual",
        "author": "Manual No. M-450 (machine tool manufacturer)",
        "edition": "Revised 29 August 2005", "year": 2005, "group": "Engineering", "category": "Mechanical Engineering & Machining",
        "description": "A machine-tool service manual: installation and levelling, head and power-feed controls, lubrication and maintenance, gib and screw adjustment, and illustrated parts listings for Series I milling machines.",
        "source": {"file": "05e4f307-f646-4d38-ab55-01f9994148ff.pdf", "dir": "telegram", "pages": 134, "sha256": "f7740fb8a3b2"},
        "extraction": "outline",
        "concepts": ["milling-machine", "maintenance", "lubrication", "parts-list"],
    },
    {
        "id": "pattern-recognition-machine-learning", "code": "TH-CS-08",
        "title": "Pattern Recognition and Machine Learning", "shortTitle": "Pattern Recognition and Machine Learning (Bishop)",
        "author": "Christopher M. Bishop",
        "edition": "1st", "year": 2006, "group": "Computation", "category": "Machine Learning",
        "description": "A Bayesian treatment of pattern recognition: probability distributions, linear models, neural networks, kernel methods, graphical models, mixture models and EM, approximate inference, sampling, latent variables, and sequential data.",
        "source": {"file": "Bishop_Pattern_Recognition_And_Machine.pdf", "dir": "telegram", "pages": 758, "sha256": "4ee767e0a6b0"},
        "extraction": "outline",
        "concepts": ["bayesian-inference", "graphical-models", "kernel-methods", "variational-inference"],
    },
    {
        "id": "social-economic-networks", "code": "TH-MAT-03",
        "title": "Social and Economic Networks", "shortTitle": "Social and Economic Networks (Jackson)",
        "author": "Matthew O. Jackson",
        "edition": "1st", "year": 2008, "group": "Mathematics & Philosophy", "category": "Network Science & Economics",
        "description": "A synthesis of network analysis and theory: representing and measuring networks, random graph models, strategic network formation, diffusion, learning, games on networks, networked markets, cooperative games, and empirical identification.",
        "source": {"file": "Social_and_Economic_Networks_by_Matthew_O_Jackson_z_lib_org.pdf", "dir": "telegram", "pages": 648, "sha256": "c3b7fb483b68"},
        "extraction": "curated:jackson",
        "concepts": ["network-structure", "random-graphs", "strategic-network-formation", "diffusion"],
    },
    {
        "id": "deep-reinforcement-learning-action", "code": "TH-CS-09",
        "title": "Deep Reinforcement Learning in Action", "shortTitle": "Deep Reinforcement Learning in Action",
        "author": "Alexander Zai & Brandon Brown",
        "edition": "1st", "year": 2020, "group": "Computation", "category": "Reinforcement Learning",
        "description": "A hands-on introduction to deep reinforcement learning: Markov decision processes, deep Q-networks, policy gradients, actor–critic methods, evolutionary strategies, distributional DQN, curiosity-driven exploration, and multi-agent RL.",
        "source": {"file": "Deep_Reinforcement_Learning_in_Action_Manning_Publications_2020.pdf", "dir": "telegram", "pages": 383, "sha256": "1dc2c122a08d"},
        "extraction": "outline",
        "concepts": ["reinforcement-learning", "markov-decision-processes", "policy-gradients", "q-learning"],
    },
    {
        "id": "art-of-memory-forensics", "code": "TH-CS-10",
        "title": "The Art of Memory Forensics: Detecting Malware and Threats in Windows, Linux, and Mac Memory", "shortTitle": "The Art of Memory Forensics",
        "author": "Michael Hale Ligh, Andrew Case, Jamie Levy & Aaron Walters",
        "edition": "1st", "year": 2014, "group": "Computation", "category": "Digital Forensics",
        "description": "Memory forensics across Windows, Linux, and macOS: acquisition, data structures, the Volatility Framework, process and kernel internals, malware hunting, registry and network artifacts, rootkits, and event reconstruction.",
        "source": {"file": "The Art of Memory Forensics.pdf", "dir": "telegram", "pages": 914, "sha256": "a87355591cb5"},
        "extraction": "outline",
        "concepts": ["memory-forensics", "volatility", "malware-analysis", "rootkits"],
    },
    {
        "id": "social-engineering-hadnagy", "code": "TH-CS-11",
        "title": "Social Engineering: The Art of Human Hacking", "shortTitle": "Social Engineering (Hadnagy)",
        "author": "Christopher Hadnagy",
        "edition": "1st", "year": 2011, "group": "Computation", "category": "Security & Human Factors",
        "description": "How social engineering works and how to defend against it: information gathering, elicitation, pretexting, psychological principles, influence, tools, case studies, and prevention.",
        "source": {"file": "Social_Engineering__The_Art_of_Human.pdf", "dir": "telegram", "pages": 477, "sha256": "1a4a521c46a0"},
        "extraction": "curated:social-engineering",
        "concepts": ["social-engineering", "pretexting", "elicitation", "influence"],
    },
    {
        "id": "secure-coding-c-cpp", "code": "TH-CS-12",
        "title": "Secure Coding in C and C++: Chapter 2 — Strings (excerpt)", "shortTitle": "Secure Coding in C and C++ (Chapter 2)",
        "author": "Robert C. Seacord",
        "edition": "2nd edition — supplied PDF contains Chapter 2, Strings, and index", "year": 2013, "group": "Computation", "category": "Software Security",
        "description": "The Strings chapter of Secure Coding in C and C++: character-string representation, common manipulation errors, vulnerabilities and exploits, mitigation strategies, runtime protection, and notable vulnerabilities.",
        "source": {"file": "Secure Coding in C and C++.pdf", "dir": "telegram", "pages": 146, "sha256": "796e28745a1b"},
        "extraction": "outline",
        "concepts": ["buffer-overflow", "string-handling", "runtime-protection", "c-webs"],
    },
    {
        "id": "introduction-to-memeticism", "code": "TH-PHI-17",
        "title": "Introduction to Memeticism", "shortTitle": "Introduction to Memeticism",
        "author": "fren anonymous",
        "edition": "Self-published essay", "year": 2022, "group": "Philosophy", "category": "Memetics & Cybernetics",
        "description": "A short speculative essay presenting memeticism as a practice of identity formation in the information age: the philosopher's meme, memæsis, soul fragments and nexuses, knowledge polarity, and digital templating.",
        "source": {"file": "Introduction to Memeticism.pdf", "dir": "telegram", "pages": 7, "sha256": "72b21628ed17"},
        "extraction": "curated:memeticism",
        "concepts": ["memetics", "identity", "soul-fragment", "templating"],
    },
    {
        "id": "mrbeast-production-handbook", "code": "TH-PRO-07",
        "title": "How to Succeed in MrBeast Production", "shortTitle": "MrBeast Production Handbook",
        "author": "Jimmy Donaldson (MrBeast)",
        "edition": "Internal production handbook", "year": 2024, "group": "Professional Reading", "category": "Content Production",
        "description": "An internal handbook on high-volume YouTube production: click-through rate, average view duration, content and creative process, team ownership, daily bottleneck checks, and career expectations.",
        "source": {"file": "How-To-Succeed-At-MrBeast-Production.pdf", "dir": "telegram", "pages": 36, "sha256": "e524204e4b97"},
        "extraction": "curated:mrbeast",
        "concepts": ["youtube", "click-through-rate", "average-view-duration", "production-management"],
    },
    {
        "id": "fpv-drone-tactics-handbook", "code": "TH-PRO-06",
        "title": "Handbook: Enemy FPV Drone Tactics (Illustrated) and Countermeasures", "shortTitle": "FPV Drone Tactics Handbook",
        "author": "LDV (compiler)",
        "edition": "English edition of the Russian-language tactical handbook", "year": 2024, "group": "Professional Reading", "category": "Unmanned Systems & Tactics",
        "description": "An English-language illustrated handbook cataloguing nineteen FPV-drone employment techniques and recommended countermeasures at the line of contact, with basic FPV characteristics, crew roles, and technical specifications.",
        "source": {"file": "Справочник - Тактика FPV.pdf", "dir": "telegram", "pages": 32, "sha256": "c5d060e43ab7"},
        "extraction": "curated:fpv",
        "concepts": ["fpv-drones", "tactics", "counter-drone", "electronic-warfare"],
    },
    {
        "id": "generic-hypersonic-vehicles", "code": "TH-ENG-05",
        "title": "Generic Hypersonic Vehicles for Conceptual Design Analyses", "shortTitle": "Generic Hypersonic Vehicles (AFRL)",
        "author": "Brent Ruttle, Jacob Stork & Glenn Liston (AFRL/RQHT)",
        "edition": "AFRL technical report, September 2012", "year": 2012, "group": "Engineering", "category": "Aerospace Engineering",
        "description": "The AFRL Road Runner family of five generic hypersonic cruise vehicle concepts (1X–5X), covering mission sizing, scramjet engine scaling, waverider aerodynamics, mass properties, and trajectory data.",
        "source": {"file": "AFRL+Hypersonic+Missile+Report.pdf", "dir": "telegram", "pages": 138, "sha256": "0af7adb670ae"},
        "extraction": "curated:afrl",
        "concepts": ["hypersonic-flight", "scramjet", "waverider", "trajectory"],
    },
    {
        "id": "python-for-signal-processing", "code": "TH-ENG-03",
        "title": "Python for Signal Processing: Featuring IPython Notebooks", "shortTitle": "Python for Signal Processing (Unpingco)",
        "author": "José Unpingco",
        "edition": "1st", "year": 2014, "group": "Engineering", "category": "Signal Processing & Scientific Computing",
        "description": "Signal processing with Python and IPython notebooks: sampling, the discrete-time Fourier transform, spectral analysis and windows, finite impulse response filters, and practical numerical examples.",
        "source": {"file": "signal.pdf", "dir": "telegram", "pages": 133, "sha256": "2001cf97df98"},
        "extraction": "outline",
        "concepts": ["sampling", "dft", "spectral-analysis", "fir-filters"],
    },
    {
        "id": "understanding-machine-learning", "code": "TH-CS-13",
        "title": "Understanding Machine Learning: From Theory to Algorithms", "shortTitle": "Understanding Machine Learning",
        "author": "Shai Shalev-Shwartz & Shai Ben-David",
        "edition": "1st", "year": 2014, "group": "Computation", "category": "Machine Learning Theory",
        "description": "A theoretical foundation for machine learning: PAC learning, uniform convergence, VC-dimension, the bias–complexity trade-off, linear predictors, boosting, stochastic gradient descent, support vector machines, neural networks, and advanced models.",
        "source": {"file": "Understanding Machine Learning (en).pdf", "dir": "telegram", "pages": 416, "sha256": "f0d168982c4a"},
        "extraction": "outline",
        "concepts": ["pac-learning", "vc-dimension", "stochastic-gradient-descent", "regularization"],
    },
    {
        "id": "gaussian-processes-machine-learning", "code": "TH-CS-14",
        "title": "Gaussian Processes for Machine Learning", "shortTitle": "Gaussian Processes for Machine Learning",
        "author": "Carl Edward Rasmussen & Christopher K. I. Williams",
        "edition": "1st", "year": 2006, "group": "Computation", "category": "Machine Learning & Bayesian Statistics",
        "description": "A systematic treatment of Gaussian processes for regression and classification: function-space and weight-space views, covariance functions, model selection, theoretical perspectives, and approximation methods for large datasets.",
        "source": {"file": "Gaussian Processes for Machine Learning (en).pdf", "dir": "telegram", "pages": 266, "sha256": "9500efb9ad61"},
        "extraction": "curated:gpml",
        "concepts": ["gaussian-process", "covariance-function", "marginal-likelihood", "bayesian-inference"],
    },
    {
        "id": "introduction-to-deep-learning", "code": "TH-CS-15",
        "title": "Introduction to Deep Learning: From Logical Calculus to Artificial Intelligence", "shortTitle": "Introduction to Deep Learning (Skansi)",
        "author": "Sandro Skansi",
        "edition": "1st", "year": 2018, "group": "Computation", "category": "Deep Learning",
        "description": "Deep learning from its logical and cognitive-science origins: machine-learning basics, feedforward networks and backpropagation, regularization, convolutional and recurrent networks, autoencoders, and neural language models.",
        "source": {"file": "Introduction to Deep Learning (en).pdf", "dir": "telegram", "pages": 196, "sha256": "8cdfdb3305ac"},
        "extraction": "outline",
        "concepts": ["neural-networks", "backpropagation", "convolutional-networks", "recurrent-networks"],
    },
    {
        "id": "fundamentals-aerodynamics", "code": "TH-ENG-06",
        "title": "Fundamentals of Aerodynamics", "shortTitle": "Fundamentals of Aerodynamics (Anderson)",
        "author": "John D. Anderson, Jr.",
        "edition": "5th", "year": 2011, "group": "Engineering", "category": "Aerodynamics",
        "description": "Anderson's systematic introduction to aerodynamics: fundamental principles and equations, inviscid incompressible flow over airfoils and finite wings, compressible flow with normal and oblique shocks and nozzles, supersonic and hypersonic flow, viscous flow and boundary layers, and standard-atmosphere/isentropic/shock tables.",
        "source": {"file": "FundamentalsAerodynamics.pdf", "dir": "downloads", "pages": 1131, "sha256": "e112a44fce73"},
        "extraction": "outline",
        "concepts": ["aerodynamics", "incompressible-flow", "shock-waves", "boundary-layers"],
    },
]

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def clean_text(s: str) -> str:
    s = s.replace("\u00ad", "").replace("\u2019", "'").replace("\u2018", "'")
    s = s.replace("\u201c", '"').replace("\u201d", '"').replace("\u2013", "-").replace("\u2014", "—")
    s = re.sub(r"\s+", " ", s).strip()
    s = s.replace("bold0mu mumu", "").replace("bold0mu", "")
    s = re.sub(r"\bhh+h+\b", "", s)
    return re.sub(r"\s+", " ", s).strip(" ,;:-")


SMALL_WORDS = {"a", "an", "and", "as", "at", "but", "by", "for", "from", "in", "into", "of", "on", "or", "the", "to", "with"}


def smart_titlecase(text: str) -> str:
    words = text.split(" ")
    out = []
    for i, w in enumerate(words):
        lw = w.lower()
        if i > 0 and lw in SMALL_WORDS:
            out.append(lw)
        elif lw == "of1":
            out.append("of the")
        else:
            # preserve words that already contain lowercase or digits/tokens
            out.append(w.capitalize() if w.isupper() else w)
    res = " ".join(out)
    res = res.replace("Green's functions", "Green's Functions")
    return res


def make_node(title: str, page: int | None, depth: int, counter: list[int], number: str | None = None) -> dict[str, Any]:
    counter[0] += 1
    title = clean_text(title)
    if number is None:
        number, title = split_number(title)
    slug = re.sub(r"[^a-z0-9]+", "-", (number or title).lower()).strip("-")[:48] or f"node-{counter[0]}"
    node_id = slug if not number else f"n-{re.sub(r'[^a-zA-Z0-9]+', '-', number).strip('-')}"
    return {
        "id": node_id,
        "number": number,
        "title": title,
        "page": page,
        "depth": depth,
        "children": [],
    }


def split_number(title: str) -> tuple[str | None, str]:
    t = clean_text(title)
    m = re.match(r"^§\s*([0-9A-Za-z]+)\.?\s*(.+)$", t)
    if m:
        return m.group(1), clean_text(m.group(2))
    m = re.match(r"^(\d+(?:\.\d+)*)\.?\s+([A-Z].*)$", t)
    if m:
        return m.group(1), clean_text(m.group(2))
    m = re.match(r"^Chapter\s+(\d+)\.?\s*(.*)$", t)
    if m:
        return m.group(1), clean_text(m.group(2))
    return None, t


def dedupe_ids(nodes: list[dict[str, Any]]) -> None:
    seen: dict[str, int] = {}

    def visit(items: list[dict[str, Any]]) -> None:
        for node in items:
            base = node["id"]
            seen[base] = seen.get(base, 0) + 1
            if seen[base] > 1:
                node["id"] = f"{base}-{seen[base]}"
            visit(node.get("children", []))

    visit(nodes)


def count_nodes(nodes: list[dict[str, Any]]) -> int:
    return sum(1 + count_nodes(n.get("children", [])) for n in nodes)


def annotate_depths(nodes: list[dict[str, Any]], depth: int = 1) -> None:
    for n in nodes:
        n["depth"] = depth
        annotate_depths(n.get("children", []), depth + 1)


# ---------------------------------------------------------------------------
# Extraction strategies
# ---------------------------------------------------------------------------

OUTLINE_BLOCKLIST = {
    "cover", "book cover", "half-title", "series-title", "title", "title page", "copyright",
    "copyright page", "imprints", "info page", "contents", "table of contents", "dedication",
    "acknowledgements", "acknowledgments", "preface", "foreword", "index", "bibliography",
    "further reading", "suggested reading", "list of figures", "table of figures",
    "about the author", "about the authors", "notes", "advertisement", "nomenclature and notation",
    "notation", "2nd edition – 1st edition problem correlation grid", "part ii - applications",
    "further problems on chapter 1", "introduction to the tenth anniversary edition",
    "afterword to the tenth anniversary edition", "book cover", "3rd edition info",
    "mathematical notation", "references", "symbols", "halftitle", "imprints page",
    "endorsements", "additional material", "©", "list of plates", "list of maps",
    "list of tables", "list of text figures", "front page", "frontmatter", "units of measurement",
}


def is_blocked(title: str) -> bool:
    t = clean_text(title).lower().strip(" .:")
    if t in OUTLINE_BLOCKLIST:
        return True
    if t.startswith("further problems on chapter"):
        return True
    if re.match(r"^introduction to quantum mechanics.*\.pdf$", t):
        return True
    if t.startswith("afterword: memories of richard feynman"):
        return False
    return False


def trim_subtrees(nodes: list[dict[str, Any]]) -> list[dict[str, Any]]:
    out: list[dict[str, Any]] = []
    for n in nodes:
        title = n.get("title", "")
        if is_blocked(title):
            continue
        n["children"] = trim_subtrees(n.get("children", []))
        out.append(n)
    return out


def from_outline(pdf: Path, mode: str) -> list[dict[str, Any]]:
    doc = fitz.open(pdf)
    toc = doc.get_toc(simple=True)
    raw: list[dict[str, Any]] = []
    stack: list[dict[str, Any]] = []
    for lvl, title, page in toc:
        title = clean_text(str(title))
        if not title:
            continue
        node: dict[str, Any] = {"title": title, "page": int(page) if page else None, "children": [], "_level": int(lvl)}
        while stack and stack[-1]["_level"] >= lvl:
            stack.pop()
        if stack:
            stack[-1]["children"].append(node)
        else:
            raw.append(node)
        stack.append(node)
    # unwrap a synthetic root (Griffiths QM's outline starts with a filename node)
    if raw and raw[0].get("children") and re.search(r"\.pdf$", raw[0]["title"], re.I):
        raw = raw[0]["children"] + [n for n in raw[1:] if not re.search(r"\.pdf$", n["title"], re.I)]
    raw = trim_subtrees(raw)

    if mode == "feynman_lectures":
        raw = [n for n in raw if re.match(r"^(Chapter\s+\d+|Epilogue)", n["title"])]
    elif mode == "griffiths_em":
        raw = [n for n in raw if re.match(r"^\d+\s+[A-Z\"“]", n["title"])]
    elif mode == "nielsen":
        # Keep parts, chapters, appendices. Drop stray top-level front matter.
        raw = [n for n in raw if n["title"].startswith(("I ", "II ", "III ", "Appendix"))]
    elif mode == "hamill":
        raw = [n for n in raw if n["title"].startswith(("Part I", "Part II"))]
    elif mode == "griffiths_qm":
        raw = [n for n in raw if (re.match(r"^\d+\s", n["title"]) and not re.match(r"^1\s+THEORY$", n["title"])) or n["title"].startswith("Appendix")]
    elif mode == "canada_coin":
        raw = [n for n in raw if n["title"].upper().startswith("CHAPTER")]
    elif mode == "canada_land_ops":
        raw = [n for n in raw if n["title"].upper().startswith("CHAPTER")]
    elif mode == "hegel":
        raw = [n for n in raw if n["title"] not in ("The Books", "The Delphi Classics Catalogue")]
    elif mode == "heidegger_nietzsche":
        raw = [n for n in raw if n["title"].startswith(("Introduction to the Paperback Edition", "VOLUME I", "VOLUME II"))]

        def drop_nested(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
            kept = []
            for it in items:
                if it["title"] in ("Contents", "Editor's Preface"):
                    continue
                it["children"] = drop_nested(it.get("children", []))
                kept.append(it)
            return kept

        raw = drop_nested(raw)
    elif mode == "girard_evolution":
        raw = [n for n in raw if n["title"].startswith("Introduction") or re.match(r"^\d+\s", n["title"])]
    elif mode == "inside_machine":
        raw = [n for n in raw if n["title"] not in ("Preface", "Acknowledgments", "Bibliography and Suggested Reading", "Index", "Updates")]
        chapter_no = 0
        for n in raw:
            if n["title"] != "Introduction":
                chapter_no += 1
                n["_forced_number"] = str(chapter_no)
    elif mode == "calculus":
        raw = [n for n in raw if n["title"].startswith(("A Preview of Calculus", "Chapter ", "Appendixes"))]
    elif mode == "iran_outline":
        raw = [n for n in raw if n["title"].startswith(("Part ", "Part-")) or re.match(r"^\d+[a-z]?\s", n["title"])]
    elif mode == "tourlakis":
        raw = [n for n in raw if n["title"].startswith(("PART ", "Appendix A"))]
    elif mode == "mcwp_ew":
        raw = [n for n in raw if n["title"].startswith(("CHAPTER ", "APPENDIX "))]
    elif mode == "milling":
        raw = [n for n in raw if n["title"].startswith("Chapter ")]
    elif mode == "drl":
        raw = [n for n in raw if re.match(r"^(Part \d+|Appendix)", n["title"])]
    elif mode == "secure_coding":
        raw = [n for n in raw if n["title"].startswith("Chapter 2")]
    elif mode == "anderson_aero":
        def fix_chater(items: list[dict[str, Any]]) -> None:
            for it in items:
                if it["title"].startswith("Chater 20"):
                    it["title"] = "Chapter 20" + it["title"][len("Chater 20"):]
                fix_chater(it.get("children", []))

        fix_chater(raw)
        raw = [n for n in raw if n["title"].startswith(("Part ", "Appendix "))]

    def convert(items: list[dict[str, Any]], depth: int, counter: list[int]) -> list[dict[str, Any]]:
        out = []
        for it in items:
            title = it["title"]
            number: str | None = None
            if it.get("_forced_number") is not None:
                number, title = str(it["_forced_number"]), title
            elif mode == "calculus":
                m = re.match(r"^Chapter\s+(\d+):\s*(.*)$", title)
                if m:
                    number, title = m.group(1), m.group(2)
                else:
                    number, title = split_number(title)
            elif mode == "tourlakis":
                m = re.match(r"^PART\s+([IVX]+)\s+(.*)$", title)
                if m:
                    number, title = m.group(1), m.group(2)
                else:
                    number, title = split_number(title)
            elif mode == "mcwp_ew":
                m = re.match(r"^CHAPTER\s+(\d+)\s+(.*)$", title) or re.match(r"^APPENDIX\s+([A-Z])\s+(.*)$", title)
                if m:
                    number, title = m.group(1), m.group(2)
                else:
                    number, title = split_number(title)
            elif mode == "drl":
                m = re.match(r"^Part\s+(\d+)[—\-]\s*(.*)$", title)
                if m:
                    number, title = m.group(1), m.group(2)
                else:
                    number, title = split_number(title)
            elif mode == "heidegger_nietzsche":
                m = re.match(r"^VOLUME\s+([IVX]+):\s*(.*)$", title)
                if m:
                    number, title = m.group(1), m.group(2)
                else:
                    number, title = split_number(title)
            elif mode in ("feynman_lectures", "griffiths_qm", "griffiths_em"):
                m = re.match(r"^Chapter\s+(\d+)\.?\s*(.*)$", title)
                if m:
                    number, title = m.group(1), m.group(2)
                else:
                    number, title = split_number(title)
            elif mode in ("nielsen", "hamill"):
                m = re.match(r"^(Part\s+[IVX]+)\s+(.*)$", title)
                if m:
                    number, title = m.group(1).replace(" ", "-"), m.group(2)
                else:
                    m = re.match(r"^([IVX]+)\s+(.+)$", title) if mode == "nielsen" else None
                    if m:
                        number, title = m.group(1), m.group(2)
                    else:
                        number, title = split_number(title)
            else:
                number, title = split_number(title)
            title = clean_text(title)
            if mode == "milling" and title.startswith("- "):
                title = title[2:].strip()
            if mode == "feynman_lectures" and title.startswith("."):
                title = title.lstrip(". ")
            node = make_node(title, it.get("page"), depth, counter, number)
            # Preserve a readable id for parts and chapters
            node["children"] = convert(it.get("children", []), depth + 1, counter)
            if not node["number"] and depth == 1:
                node["number"] = None
            out.append(node)
        return out

    counter = [0]
    nodes = convert(raw, 1, counter)
    dedupe_ids(nodes)
    return nodes


# ---- Landau & Lifshitz contents parsing -----------------------------------

DIGMAP = str.maketrans({"O": "0", "o": "0", "l": "1", "I": "1", "i": "1", "Z": "2", "S": "5", "J": "1", "B": "8", "g": "9"})


def landau_lines(pdf: Path, pages: list[int]) -> list[str]:
    doc = fitz.open(pdf)
    lines: list[str] = []
    for i in range(pages[0] - 1, min(pages[1], len(doc))):
        for line in doc[i].get_text().split("\n"):
            line = clean_text(line)
            if line:
                lines.append(line)
    return lines


def parse_landau_roman(pdf: Path, pages: list[int]) -> list[dict[str, Any]]:
    """Parser for volumes using `I. TITLE` chapters and `§N. Title page` sections."""
    lines = landau_lines(pdf, pages)
    chapters: list[dict[str, Any]] = []
    cur_ch: dict[str, Any] | None = None
    cur_sec: dict[str, Any] | None = None
    state: str | None = None

    def flush_sec() -> None:
        nonlocal cur_sec
        if cur_sec is not None:
            if cur_ch is not None:
                cur_ch["sections"].append(cur_sec)
            cur_sec = None

    def flush_ch() -> None:
        nonlocal cur_ch
        flush_sec()
        if cur_ch is not None:
            chapters.append(cur_ch)
            cur_ch = None

    i, n = 0, len(lines)
    while i < n:
        l = lines[i]
        if re.match(r"^Index\b", l):
            break
        # split merged OCR lines like "§ 67. ... 8 68. Thermal ..."
        if re.search(r"\s(?:8\s+\d+|§\s*\d+)\.\s", l) and not l.startswith("§"):
            parts = re.split(r"\s(?=(?:8\s+\d+|§\s*\d+)\.\s)", l)
            if len(parts) > 1:
                lines[i : i + 1] = parts
                l = lines[i]
        m = re.match(r"^(?:CHAPTER\s+)?([IVX]+)\.\s*(.*)$", l)
        if m and (m.group(2).isupper() or m.group(2) == "" or re.match(r"^[A-Z0-9 ,'’\-]+$", m.group(2))):
            flush_ch()
            cur_ch = {"number": m.group(1), "title": m.group(2), "page": None, "sections": []}
            state = "chapter"
            i += 1
            while i < n:
                s = lines[i]
                if re.match(r"^(?:§\s*\d|8\s+\d+\.)", s) or re.match(r"^(?:CHAPTER\s+)?[IVX]+\.\s", s):
                    break
                if re.fullmatch(r"\d{1,3}", s):
                    if cur_ch["page"] is None:
                        cur_ch["page"] = int(s)
                        i += 1
                        state = None
                        break
                    break
                if re.match(r"^[A-Z0-9 ,'’\-]+$", s) and len(cur_ch["title"]) < 100:
                    cur_ch["title"] = (cur_ch["title"] + " " + s).strip()
                    i += 1
                    continue
                if len(s) < 70 and not re.search(r"\d$", s) and s[:1].isupper() and not s.startswith("§"):
                    cur_ch["title"] = (cur_ch["title"] + " " + s).strip()
                    i += 1
                    continue
                break
            continue
        m = re.match(r"^(?:§\s*([0-9OolIJZSiBg]+)\.?|8\s+([0-9OolIJZSiBg]+)\.)\s*(.*)$", l)
        if m:
            flush_sec()
            if cur_ch is None:
                cur_ch = {"number": "Introduction", "title": "Introduction", "page": None, "sections": []}
            raw_num = m.group(1) or m.group(2)
            rest = m.group(3).strip() if m.group(3) is not None else ""
            num = re.sub(r"\D", "", raw_num.translate(DIGMAP)) or "?"
            cur_sec = {"number": num, "title": "", "page": None}
            state = "section"
            pm = re.search(r"^(.*?)\s+(\d{1,3})\s*$", rest)
            if pm and pm.group(1):
                cur_sec["title"] = pm.group(1).strip()
                cur_sec["page"] = int(pm.group(2))
                state = None
            elif rest:
                cur_sec["title"] = rest
                if rest.isdigit():
                    cur_sec["title"] = ""
                    cur_sec["page"] = int(rest)
                    state = None
            i += 1
            guard = 0
            while state == "section" and i < n and guard < 5:
                guard += 1
                s = lines[i]
                if re.match(r"^(?:§\s*\d|8\s+\d+\.)", s) or re.match(r"^(?:CHAPTER\s+)?[IVX]+\.\s+[A-Z]", s):
                    break
                if re.fullmatch(r"\d{1,3}", s):
                    cur_sec["page"] = int(s)
                    state = None
                    i += 1
                    break
                pm = re.search(r"^(.*?)\s+(\d{1,3})\s*$", s)
                if pm:
                    cur_sec["title"] = (cur_sec["title"] + " " + pm.group(1)).strip()
                    cur_sec["page"] = int(pm.group(2))
                    state = None
                    i += 1
                    break
                cur_sec["title"] = (cur_sec["title"] + " " + s).strip()
                i += 1
            continue
        i += 1
    flush_ch()
    return chapters


def parse_landau_chapter_style(pdf: Path, pages: list[int]) -> list[dict[str, Any]]:
    """Parser for Vol. 2, where chapters are `Chapter N. Title` and sections are unmarked."""
    lines = landau_lines(pdf, pages)
    chapters: list[dict[str, Any]] = []
    cur: dict[str, Any] | None = None
    i, n = 0, len(lines)
    while i < n:
        l = lines[i]
        if l.startswith("Index"):
            break
        m = re.match(r"^Chapter\s+(\d+)\.\s*(.*)$", l)
        if m:
            cur = {"number": m.group(1), "title": m.group(2).strip(), "page": None, "sections": []}
            chapters.append(cur)
            i += 1
            while i < n and not re.match(r"^\d+\s", lines[i]) and not re.match(r"^Chapter\s+\d+", lines[i]) and not lines[i].startswith("Index"):
                if re.fullmatch(r"\d{1,3}", lines[i]):
                    cur["page"] = int(lines[i])
                    i += 1
                    break
                cur["title"] += " " + lines[i]
                i += 1
            continue
        m = re.match(r"^(\d{1,3})\s+(.*)$", l)
        if m and cur is not None:
            num, title = m.group(1), m.group(2).strip()
            i += 1
            pm = re.search(r"^(.*?)\s+(\d{1,3})$", title)
            if pm:
                cur["sections"].append({"number": num, "title": pm.group(1), "page": int(pm.group(2))})
                continue
            page = None
            guard = 0
            while i < n and guard < 4:
                s = lines[i]
                guard += 1
                if re.fullmatch(r"\d{1,3}", s):
                    page = int(s)
                    i += 1
                    break
                if re.match(r"^Chapter\s+\d+", s) or (re.match(r"^\d{1,3}\s+[A-Za-z]", s) and not re.match(r"^1\s*$", s)):
                    break
                title += " " + s
                i += 1
            cur["sections"].append({"number": num, "title": title, "page": page})
            continue
        if re.fullmatch(r"\d{1,3}", l) and cur is not None:
            num = l
            if i + 1 < n and not re.fullmatch(r"\d{1,3}", lines[i + 1]) and not lines[i + 1].startswith("Chapter"):
                title = lines[i + 1]
                i += 2
                page = None
                if i < n and re.fullmatch(r"\d{1,3}", lines[i]):
                    page = int(lines[i])
                    i += 1
                cur["sections"].append({"number": num, "title": title, "page": page})
                continue
        i += 1
    return chapters


def parse_gravitation(pdf: Path) -> list[dict[str, Any]]:
    lines = landau_lines(pdf, [4, 7])
    lectures: list[dict[str, Any]] = []
    cur: dict[str, Any] | None = None
    i, n = 0, len(lines)
    while i < n:
        l = lines[i]
        m = re.match(r"^Lecture (\d+)$", l)
        if m:
            cur = {"number": m.group(1), "title": f"Lecture {m.group(1)}", "page": None, "sections": []}
            lectures.append(cur)
            i += 1
            if i < n and re.fullmatch(r"\d{1,3}", lines[i]):
                cur["page"] = int(lines[i])
                i += 1
            continue
        m = re.match(r"^(\d+)\.(\d+)\s+(.*)$", l)
        if m and cur:
            title = m.group(3)
            i += 1
            pm = re.search(r"^(.*?)\s+(\d{1,3})$", title)
            if pm:
                page: int | None = int(pm.group(2))
                title = pm.group(1)
            else:
                page = None
                guard = 0
                while i < n and guard < 4:
                    s = lines[i]
                    if re.fullmatch(r"\d{1,3}", s):
                        page = int(s)
                        i += 1
                        break
                    if re.match(r"^Lecture \d+$", s) or re.match(r"^\d+\.\d+\s", s) or s in ("Contents", "Bibliography", "Index"):
                        break
                    pm = re.search(r"^(.*?)\s+(\d{1,3})$", s)
                    if pm and not re.match(r"^\d+\.\d+", s):
                        title += " " + pm.group(1)
                        page = int(pm.group(2))
                        i += 1
                        break
                    title += " " + s
                    i += 1
            cur["sections"].append({"number": f"{m.group(1)}.{m.group(2)}", "title": title, "page": page})
            continue
        i += 1
    return lectures


def landau_to_nodes(chapters: list[dict[str, Any]], book_id: str, is_gravitation: bool = False, is_vol2: bool = False) -> list[dict[str, Any]]:
    fixes = curated.LANDAU_SECTION_FIXES.get(book_id, {})
    title_fixes = curated.LANDAU_TITLE_FIXES.get(book_id, [])
    counter = [0]
    nodes: list[dict[str, Any]] = []
    used_numbers: set[str] = set()
    for ch in chapters:
        ch_title = ch["title"]
        for old, new in title_fixes:
            ch_title = ch_title.replace(old, new)
        if is_gravitation:
            ch_title = f"Lecture {ch['number']}"
            ch_number = ch["number"]
        elif is_vol2:
            ch_title = clean_text(ch_title)
            ch_number = ch["number"]
        else:
            ch_title = clean_text(ch_title)
            ch_number = ch["number"]
        if not ch_title:
            ch_number, ch_title = "Introduction", "Introduction"
        chapter_node = make_node(ch_title, ch.get("page"), 1, counter, ch_number)
        # ensure unique chapter ids
        if chapter_node["id"] in used_numbers:
            chapter_node["id"] += f"-{ch_number}"
        used_numbers.add(chapter_node["id"])
        sections = ch.get("sections", [])
        # handle fix insertion
        insertions = {v["insert_after"]: v for v in fixes.values() if isinstance(v, dict) and "insert_after" in v}
        new_sections: list[dict[str, Any]] = []
        for s in sections:
            num = str(s["number"])
            stitle = s["title"]
            spage = s.get("page")
            for old, new in title_fixes:
                stitle = stitle.replace(old, new)
            # OCR sometimes misreads a section number (e.g. "§io." -> 10 instead of 46).
            if stitle.strip().lower() == "the wave function in the quasi-classical case" and book_id == "landau-quantum-mechanics":
                num = "46"
            if num in fixes:
                fx = fixes[num]
                stitle = fx.get("title", stitle)
                spage = fx.get("page", spage) if "page" in fx else spage
            # drop bogus duplicates that are not real sections
            if is_vol2 and num == "1" and name_is_decay(stitle):
                num = "11"
            if not stitle and is_vol2:
                stitle = f"Section {num}"
            if not stitle and not spage:
                continue  # spurious OCR row
            node = make_node(stitle or f"Section {num}", spage, 2, counter, num)
            if node["id"] in used_numbers:
                node["id"] = f"{node['id']}-{len(used_numbers)}"
            used_numbers.add(node["id"])
            new_sections.append(node)
            if num in insertions:
                ins = insertions[num]
                nnum = next_num(new_sections, num)
                inode = make_node(ins["title"], ins.get("page"), 2, counter, nnum)
                new_sections.append(inode)
        chapter_node["children"] = new_sections
        nodes.append(chapter_node)
    # Global duplicate removal (OCR sometimes yields the same § twice)
    seen_nums: set[str] = set()
    for ch in nodes:
        kept = []
        for sec in ch["children"]:
            if sec["number"] in seen_nums:
                continue
            seen_nums.add(sec["number"])
            kept.append(sec)
        ch["children"] = kept
    return nodes


def name_is_decay(title: str) -> bool:
    return "decay of particles" in title.lower()


def next_num(sections: list[dict[str, Any]], after: str) -> str:
    try:
        return str(int(after) + 1)
    except Exception:
        return after + "a"


CURATED_TREES = {
    "atp": curated.ATP,
    "jeffrey-girard": curated.JEFFREY_GIRARD,
    "girard-evolution": curated.GIRARD_EVOLUTION,
    "avicenna-theology": curated.AVICENNA_THEOLOGY,
    "heidegger-thinking": curated.HEIDEGGER_THINKING,
    "heidegger-technology": curated.HEIDEGGER_TECHNOLOGY,
    "heidegger-collection": curated.HEIDEGGER_COLLECTION,
    "levi": curated.LEVI,
    "afnan": curated.AFNAN,
    "caminada": curated.CAMINADA,
    "avicenna-physics": curated.AVICENNA_PHYSICS,
    "avicenna-canon": curated.AVICENNA_CANON,
    "comparch": curated.COMPARCH,
    "arctic-ops": curated.ARCTIC_OPS,
    "tcpip": curated.TCPIP,
    "iran2": curated.IRAN2,
    "iran4": curated.IRAN4,
    "iran7": curated.IRAN7,
    "fm336": curated.FM336,
    "jackson": curated.JACKSON,
    "social-engineering": curated.SOCIAL_ENGINEERING,
    "gpml": curated.GPML,
    "mrbeast": curated.MRBEAST,
    "fpv": curated.FPV,
    "memeticism": curated.MEMETICISM,
    "afrl": curated.AFRL,
    "vernadsky-biosphere": curated.VERNADSKY_BIOSPHERE,
    "vernadsky-noosphere": curated.VERNADSKY_NOOSPHERE,
}


def curated_tree_to_nodes(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
    counter = [0]

    def convert(entries: list[dict[str, Any]]) -> list[dict[str, Any]]:
        out = []
        for entry in entries:
            node = make_node(entry["title"], entry.get("page"), 1, counter, entry.get("number"))
            node["children"] = convert(entry.get("children", []))
            out.append(node)
        return out

    return convert(items)


def curated_to_nodes(spec: str, book_id: str) -> list[dict[str, Any]]:
    counter = [0]
    if spec in CURATED_TREES:
        return curated_tree_to_nodes(CURATED_TREES[spec])
    if spec == "feynman-computation":
        out = []
        for ch in curated.FEYNMAN_COMPUTATION:
            cnode = make_node(ch["title"], ch["page"], 1, counter, ch["number"])
            cnode["children"] = [make_node(t, p, 2, counter, n) for n, t, p in ch["sections"]]
            out.append(cnode)
        return out
    if spec == "calkin":
        out = []
        for num, title, page, ex, ex_label in curated.CALKIN_SOLUTIONS:
            cnode = make_node(title, page, 1, counter, num)
            cnode["id"] = f"n-{num}"
            # Represent each chapter's exercise range as a single navigable section.
            first_num = ex_label.replace("Exercises ", "").split("-")[0] if "Exercises" in ex_label else ""
            cnode["children"] = [make_node(ex_label, ex[0][2] if ex else page, 2, counter, first_num)]
            out.append(cnode)
        return out
    if spec == "avicenna":
        out = []
        for ch in curated.AVICENNA_INFINITY:
            cnode = make_node(ch["title"], ch["page"], 1, counter, ch["number"])
            cnode["children"] = [make_node(t, p, 2, counter, n) for n, t, p in ch["sections"]]
            out.append(cnode)
        return out
    if spec == "griffiths-solutions":
        return [make_node(ch["title"], ch["page"], 1, counter, ch["number"]) for ch in curated.GRIFFITHS_QM_SOLUTIONS]
    raise ValueError(spec)


# ---------------------------------------------------------------------------
# Orchestration
# ---------------------------------------------------------------------------

def resolve_source(book: dict[str, Any]) -> Path:
    d = book["source"]["dir"]
    name = book["source"]["file"]
    if d == "telegram":
        return TELEGRAM / name
    if d == "downloads":
        return DOWNLOADS / name
    if d == "landau":
        candidate = LANDAU_DIR / name
        if candidate.exists():
            return candidate
        return ensure_landau_pdf(book)
    raise ValueError(f"Unknown source dir {d}")


def ensure_landau_pdf(book: dict[str, Any]) -> Path:
    """Download a single Landau PDF from the public GitHub mirror if missing."""
    LANDAU_DIR.mkdir(parents=True, exist_ok=True)
    dest = LANDAU_DIR / book["source"]["file"]
    if dest.exists():
        return dest
    req = urllib.request.Request(LANDAU_REPO_API, headers={"User-Agent": "theoria-ingest"})
    items = json.load(urllib.request.urlopen(req, timeout=60))
    target = next((it for it in items if it["name"] == book["source"]["file"]), None)
    if target is None:
        raise FileNotFoundError(f"Could not find {book['source']['file']} in Landau mirror")
    print(f"  downloading {target['name']} ({target['size'] // 1024} KB)...")
    urllib.request.urlretrieve(target["download_url"], dest)
    return dest


def sha256_short(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()[:12]


def build_manifest(book: dict[str, Any]) -> dict[str, Any]:
    pdf = resolve_source(book)
    if not pdf.exists():
        raise FileNotFoundError(f"Missing source PDF for {book['id']}: {pdf}")
    extraction = book["extraction"]
    if extraction == "outline":
        mode = {
            "griffiths-electrodynamics": "griffiths_em",
            "nielsen-chuang": "nielsen",
            "hamill-lagrangians": "hamill",
            "griffiths-qm": "griffiths_qm",
            "canada-coin": "canada_coin",
            "canada-land-ops": "canada_land_ops",
            "hegel-collected-works": "hegel",
            "heidegger-nietzsche": "heidegger_nietzsche",
            "girard-evolution": "girard_evolution",
            "inside-the-machine": "inside_machine",
            "calculus-early-transcendentals": "calculus",
            "cambridge-history-iran-vol1": "iran_outline",
            "cambridge-history-iran-vol3": "iran_outline",
            "cambridge-history-iran-vol6": "iran_outline",
            "mathematical-logic-tourlakis": "tourlakis",
            "mcwp-3-40-5-electronic-warfare": "mcwp_ew",
            "series-i-milling-machines-manual": "milling",
            "deep-reinforcement-learning-action": "drl",
            "secure-coding-c-cpp": "secure_coding",
            "fundamentals-aerodynamics": "anderson_aero",
        }.get(book["id"], "generic")
        nodes = from_outline(pdf, mode)
    elif extraction == "feynman_lectures":
        nodes = from_outline(pdf, "feynman_lectures")
    elif extraction == "gravitation":
        nodes = landau_to_nodes(parse_gravitation(pdf), book["id"], is_gravitation=True)
    elif extraction == "landau-roman":
        nodes = landau_to_nodes(parse_landau_roman(pdf, book["contentsPages"]), book["id"])
    elif extraction == "landau-chapter":
        nodes = landau_to_nodes(parse_landau_chapter_style(pdf, book["contentsPages"]), book["id"], is_vol2=True)
    elif extraction.startswith("curated:"):
        nodes = curated_to_nodes(extraction.split(":", 1)[1], book["id"])
    else:
        raise ValueError(extraction)

    annotate_depths(nodes)
    dedupe_ids(nodes)

    def clean_tree(items: list[dict[str, Any]]) -> None:
        for it in items:
            title = clean_text(it["title"])
            if title.endswith(" Page"):
                title = title[: -len(" Page")].strip()
            letters = re.sub(r"[^A-Za-z]", "", title)
            if letters and letters.isupper() and len(letters) > 3:
                title = smart_titlecase(title)
            it["title"] = title
            # strip residual numbers accidentally left in title by fancy outlines
            if it.get("number") and it["title"].startswith(str(it["number"]) + " "):
                it["title"] = it["title"][len(str(it["number"])) + 1 :].strip()
            clean_tree(it.get("children", []))
        # drop empty part-divider headings like "1 THEORY"
        items[:] = [it for it in items if not (re.match(r"^\d+\s+(THEORY|Theory)$", it["title"]) and not it.get("children"))]

    clean_tree(nodes)

    def flatten(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
        out = []
        for it in items:
            out.append(it)
            out.extend(flatten(it.get("children", [])))
        return out

    flat = flatten(nodes)
    all_titles = " ".join(n["title"].lower() for n in flat)
    known_concepts = [c for c in book.get("concepts", []) if c.replace("-", " ") in all_titles.replace("-", " ")] or book.get("concepts", [])

    stat = None
    try:
        doc = fitz.open(pdf)
        stat = {"pages": len(doc), "sha256": sha256_short(pdf)}
    except Exception:
        pass

    manifest = {
        "id": book["id"],
        "code": book["code"],
        "title": book["title"],
        "shortTitle": book["shortTitle"],
        "author": book["author"],
        "edition": book["edition"],
        "year": book["year"],
        "group": book["group"],
        "category": book["category"],
        "description": book["description"],
        "source": {**book["source"], **({"actualPages": stat["pages"]} if stat else {})},
        "concepts": known_concepts,
        "status": "not-started",
        "implementedModules": [],
        "stats": {
            "pages": stat["pages"] if stat else book["source"].get("pages"),
            "topLevelUnits": len(nodes),
            "totalNodes": len(flat),
            "sectionNodes": sum(1 for n in flat if n["depth"] >= 2),
            "leafNodes": sum(1 for n in flat if not n.get("children")),
        },
        "toc": nodes,
    }
    return manifest


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", nargs="*", help="Only ingest these book ids")
    args = parser.parse_args()

    BOOKS_OUT.mkdir(parents=True, exist_ok=True)
    summary = []
    for book in BOOKS:
        if args.only and book["id"] not in args.only:
            continue
        print(f"[ingest] {book['id']} ...", flush=True)
        try:
            manifest = build_manifest(book)
        except Exception as exc:  # keep going; report clearly
            print(f"  ERROR: {exc}", flush=True)
            summary.append({"id": book["id"], "error": str(exc)})
            continue
        out_dir = BOOKS_OUT / book["id"]
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")
        stats = manifest["stats"]
        print(f"  {stats['topLevelUnits']} top-level units, {stats['totalNodes']} nodes, {stats['pages']} pages")
        summary.append({"id": book["id"], **stats})

    # Aggregate manifest
    manifests = []
    for book in BOOKS:
        p = BOOKS_OUT / book["id"] / "manifest.json"
        if p.exists():
            manifests.append(json.loads(p.read_text()))
    aggregate = {
        "schemaVersion": 1,
        "generatedBy": "scripts/ingest_pdfs.py",
        "note": "Structural metadata only. Titles and page references are extracted from the supplied PDFs; no textbook prose is reproduced.",
        "bookCount": len(manifests),
        "totals": {
            "pages": sum(m["stats"].get("pages") or 0 for m in manifests),
            "topLevelUnits": sum(m["stats"]["topLevelUnits"] for m in manifests),
            "nodes": sum(m["stats"]["totalNodes"] for m in manifests),
        },
        "books": [
            {
                "id": m["id"], "code": m["code"], "title": m["title"], "shortTitle": m["shortTitle"],
                "author": m["author"], "group": m["group"], "category": m["category"],
                "stats": m["stats"], "status": m["status"], "concepts": m["concepts"],
            }
            for m in manifests
        ],
    }
    (ROOT / "CURRICULUM_MANIFEST.json").write_text(json.dumps(aggregate, indent=2, ensure_ascii=False) + "\n")
    print(f"[ingest] wrote {len(manifests)} manifests and CURRICULUM_MANIFEST.json")


if __name__ == "__main__":
    main()
