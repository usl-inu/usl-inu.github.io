/* Menu */
const MENU = [
  { name: "Members", link: "/members" },
  { name: "News", link: "/news" },
  { name: "Publications", link: "/publications" },
  { name: "Contact", link: "/contact" }
];

/* Lab members */
const LAB = ["Changmin Lee", "Hyejeong Park"];

/* News */
const NEWS = [
  { 
    date: "2026.08.24-26", 
    text: "고려대학교 세종캠퍼스 실험 출장",
    photos: ["sejong1.jpeg", "sejong2.jpeg"]
  },
  { date: "2026.07.14-17", text: "포항 실험 출장" },
  { date: "2026.06.22-24", text: "2026 물리화학분과회 출장" },
  {
    date: "2026.05.06-09",
    text: "2026 ALTA 학회 출장 및 포스터 발표 - 박혜정 학생 우수포스터상 수상",
    photos: ["alta1.jpg", "alta2.jpg", "alta3.jpg", "alta4.jpg", "alta5.jpg"]
  },
  { date: "2026.05.01", text: "신입 학부 연구생: 고승우, 곽재원, 채현지" },
  { date: "2026.01.12-15", text: "펨토초 심포지엄 및 충북대학교 실험 출장" },
  {
    date: "2025.07.28-30",
    text: "포항 실험 출장",
    photos: ["pohang1.jpg"]
  },
  { date: "2025.07", text: "신입 학부 연구생: 이선우, 박혜정, 조재혁" }
];

/* Publications */
const PAPERS = [
  {
    year: 2026,
    title: "Quantum-Indeterminate Proton Positions in Ultrafast Excited-State Intramolecular Proton Transfer",
    authors: "Minhyuk Lee, Changmin Lee*, JunWoo Kim*",
    journal: "J. Phys. Chem. Lett. 2026, 17 (19), 5424-5431.",
    link: "https://pubs.acs.org/doi/10.1021/acs.jpclett.6c01188"
  },

  {
    year: 2025,
    title: "Post-Synthetic Anchoring of an Iodinated BOPHY Photosensitizer into Defect-Engineered UiO-67 for Enhanced Photocatalytic Oxidation",
    authors: "Yena Choe, Yun Yeong Choe, Gi Hyeok Park, Tra Phuong Trinh, Gajendra Gupta*, Hyejeong Park, Changmin Lee*, Chang Yeon Lee*",
    journal: "Bull. Korean Chem. Soc. 2025, 46 (12), 1153-1160.",
    link: "https://onlinelibrary.wiley.com/doi/10.1002/bkcs.70080"
  },

  {
    year: 2025,
    title: "Understanding Contrasting S<sub>2</sub> → S<sub>1</sub> Internal Conversion Rates in Boron-Dipyrromethene Derivatives via Multi-Configuration Time-Dependent Hartree Method",
    authors: "Neethu Anand, Munnyon Kim, Changmin Lee, Jinhyuk Ma, Taiha Joo*",
    journal: "Phys. Chem. Chem. Phys. 2025, 27, 23550-23560.",
    link: "https://pubs.rsc.org/en/content/articlelanding/2025/cp/d5cp02771c"
  },

  {
    year: 2025,
    title: "Millisecond Phase Transition Kinetics of Lyotropic Liquid Crystalline Nanoparticles Observed by Time-Resolved Small Angle X-ray Solution Scattering",
    authors: "Changmin Lee‡, Arnold M. Chan‡, Adam K. Nijhawan, Madeline B. Ho, Irina Kosheleva, Lin X. Chen*",
    journal: "ChemPhysChem 2025, e202401072.",
    link: "https://doi.org/10.1002/cphc.202401072"
  },

  {
    year: 2025,
    before: true,
    title: "Unfolding of the Villin Headpiece Domain: Revealing Structural Heterogeneity with Time-Resolved X-ray Solution Scattering and Markov State Modeling",
    authors: "Adam K. Nijhawan, Arnold M. Chan, Madeline B. Ho, Changmin Lee, Irina Kosheleva, Lin X. Chen*, Kevin L. Kohlstedt*",
    journal: "ChemPhysChem 2025, e202500049.",
    link: "https://doi.org/10.1002/cphc.202500049"
  },

  {
    year: 2025,
    title: "Tracking Nuclear Wave Packets in Excited-State Reactions via Quantum Mechanics/Molecular Dynamics Simulations",
    authors: "Wooseok Heo, Changmin Lee, So Hyeong Sohn, Taiha Joo*",
    journal: "J. Chem. Phys. 2025, 162, 154108.",
    link: "https://doi.org/10.1063/5.0256737"
  },

  {
    year: 2024,
    title: "Generation of 1 MHz 15 fs Pulses in the Near-Infrared with High Energy and Their Application to Time-Resolved Spectroscopy",
    authors: "Munnyon Kim‡, Changmin Lee‡, Pyongsik Shin, Taiha Joo*",
    journal: "Opt. Express 2024, 32 (21), 36577-36585.",
    link: "https://opg.optica.org/oe/fulltext.cfm?uri=oe-32-21-36577&id=560101"
  },

  {
    year: 2024,
    title: "Slowing Hot Electron Cooling in CdSe Quantum Dots Using Electron-Rich Exciton-Delocalizing Ligands",
    authors: "Matthew T. Baldwin, Changmin Lee, Rafael López-Arteaga, Emily A. Weiss, Lin X. Chen*",
    journal: "ChemPhotoChem 2024, 8 (5), e202300234.",
    link: "https://chemistry-europe.onlinelibrary.wiley.com/doi/full/10.1002/cptc.202300234"
  },

  {
    year: 2022,
    title: "Charge Transfer Dynamics and Interlayer Exciton Formation in MoS<sub>2</sub>/VOPc Mixed Dimensional Heterojunction",
    authors: "Madison C. Schwinn, Shahnawaz R. Rather, Changmin Lee, Matthew P. Bland, Thomas W. Song, Vinod K. Sangwan, Mark C. Hersam, Lin X. Chen*",
    journal: "J. Chem. Phys. 2022, 157 (18), 184701.",
    link: "https://pubs.aip.org/aip/jcp/article/157/18/184701/2842197"
  },

  {
    year: 2022,
    title: "Toward Ideal Metal–Organic Framework Thin-Film Growth via Automated Layer-by-Layer Deposition: Examples Based on Perylene Diimide Linkers",
    authors: "Subhadip Goswami, Martino Rimoldi, Ryther Anderson, Changmin Lee, Xinlin Li, Alice Li, Pravas Deria, Lin X. Chen, Richard D. Schaller, Diego A. Gómez-Gualdrón, Omar K. Farha, Joseph T. Hupp*",
    journal: "Chem. Mater. 2022, 34 (21), 9446-9454.",
    link: "https://pubs.acs.org/doi/full/10.1021/acs.chemmater.2c01753"
  },

  {
    year: 2021,
    title: "Bismuth Organic Frameworks Exhibiting Enhanced Phosphorescence",
    authors: "Jin Young Koo, Changmin Lee, Taiha Joo, Hee Cheul Choi*",
    journal: "Commun. Chem. 2021, 4 (1), 167.",
    link: "https://www.nature.com/articles/s42004-021-00607-x"
  },

  {
    year: 2021,
    title: "Coherent Internal Conversion from High Lying Electronic States to S<sub>1</sub> in Boron-Dipyrromethene Derivatives",
    authors: "Changmin Lee‡, Kiho Seo‡, Munnyon Kim, Taiha Joo*",
    journal: "Phys. Chem. Chem. Phys. 2021, 23 (44), 25200-25209.",
    link: "https://pubs.rsc.org/en/content/articlelanding/2021/cp/d1cp03513d"
  },

  {
    year: 2021,
    title: "Excited State Proton Transfer of Quinone Cyanine 9: Implications on the Origin of Super-Photoacidity",
    authors: "Changmin Lee, Seyoung Chung, Hayoung Song, Young Min Rhee, Eunsung Lee, Taiha Joo*",
    journal: "ChemPhotoChem 2021, 5 (3), 245-252.",
    link: "https://chemistry-europe.onlinelibrary.wiley.com/doi/full/10.1002/cptc.202000254",
    note: "Front cover"
  },

  {
    year: 2020,
    title: "A Solvent–Solute Cooperative Mechanism for Symmetry-Breaking Charge Transfer",
    authors: "Changmin Lee, Cheol Ho Choi*, Taiha Joo*",
    journal: "Phys. Chem. Chem. Phys. 2020, 22 (3), 1115-1121.",
    link: "https://doi.org/10.1039/C9CP05090F",
    note: "2020 PCCP hot articles"
  },

  {
    year: 2019,
    title: "Electronic and Structural Dynamics of Dicyanoaurate Trimer in Excited State",
    authors: "So Hyeong Sohn, Wooseok Heo, Changmin Lee, Joonghan Kim, Taiha Joo*",
    journal: "J. Phys. Chem. A 2019, 123 (32), 6904-6910.",
    link: "https://pubs.acs.org/doi/full/10.1021/acs.jpca.9b05613"
  }
];

/* Students */
const STUDENTS = [
  { name: "이선우", en: "Seonwoo Lee", since: "2025.07", photo: "student.jpg" },
  { name: "박혜정", en: "Hyejeong Park", since: "2025.07", photo: "student.jpg" },
  { name: "고승우", en: "Seungwoo Ko", since: "2026.05", photo: "student.jpg" },
  { name: "곽재원", en: "Jaewon Kwak", since: "2026.05", photo: "student.jpg" },
  { name: "채현지", en: "Hyunji Chae", since: "2026.05", photo: "student.jpg" }
];
