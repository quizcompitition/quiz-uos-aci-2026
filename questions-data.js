const QUIZ_QUESTIONS = [
  // Section 1: Construction Site – Practical Knowledge Quiz
  {
    id: 0,
    section: "Section 1: Construction Site",
    title: "1. What should be used to check the horizontal level of formwork before concrete casting?",
    options: ["A. Excavator", "B. Concrete hammer", "C. Concrete pump", "D. Spirit level"],
    answer: 3,
    explanation: "Spirit level is used to verify horizontal alignment and plumbness of formwork before casting."
  },
  {
    id: 1,
    section: "Section 1: Construction Site",
    title: "2. What is the main purpose of a concrete cover block?",
    options: ["A. Replace main reinforcement", "B. Increase concrete volume", "C. Maintain reinforcement cover", "D. Improve concrete color"],
    answer: 2,
    explanation: "Cover blocks keep rebar at the specified distance from the surface to protect against corrosion and fire."
  },
  {
    id: 2,
    section: "Section 1: Construction Site",
    title: "3. Which instrument is commonly used to measure elevation differences on a construction site?",
    options: ["A. Concrete vibrator", "B. Crane", "C. Bulldozer", "D. Level instrument"],
    answer: 3,
    explanation: "An optical/auto level instrument measures elevation differences and establishes datum heights on site."
  },
  {
    id: 3,
    section: "Section 1: Construction Site",
    title: "4. During concrete casting, why should concrete be placed in suitable layers when using an internal vibrator?",
    options: ["A. Allow effective consolidation", "B. Remove all cement", "C. Reduce reinforcement diameter", "D. Increase the water content"],
    answer: 0,
    explanation: "Layer placement lets the vibrator penetrate into the layer below and expel entrapped air effectively."
  },
  {
    id: 4,
    section: "Section 1: Construction Site",
    title: "5. What is the main purpose of a site inspection before concrete casting?",
    options: ["A. Increase the number of workers", "B. Change the building design", "C. Verify work against approved drawings and specifications", "D. Avoid concrete testing"],
    answer: 2,
    explanation: "Pre-pour inspection confirms dimensions, bar spacing, cover, formwork stability, and embeds match drawings."
  },
  {
    id: 5,
    section: "Section 1: Construction Site",
    title: "6. What is the main purpose of curing concrete?",
    options: ["A. Reduce reinforcement quantity", "B. Maintain moisture for hydration", "C. Remove cement from concrete", "D. Increase aggregate size"],
    answer: 1,
    explanation: "Curing preserves moisture and temperature so cement hydration continues and strength develops."
  },
  {
    id: 6,
    section: "Section 1: Construction Site",
    title: "7. Which test is used to measure the workability of fresh concrete?",
    options: ["A. Compression test", "B. Sieve analysis", "C. California Bearing Ratio test", "D. Slump test"],
    answer: 3,
    explanation: "The slump test is the standard field indicator of fresh concrete consistency and workability."
  },
  {
    id: 7,
    section: "Section 1: Construction Site",
    title: "8. What is the main function of stirrups in a reinforced concrete beam?",
    options: ["A. Resist shear forces", "B. Replace all main reinforcement", "C. Reduce concrete density", "D. Increase beam length"],
    answer: 0,
    explanation: "Stirrups (shear links) resist diagonal tension/shear stresses and confine longitudinal bars."
  },
  {
    id: 8,
    section: "Section 1: Construction Site",
    title: "9. What does a water–cement ratio of 0.45 mean by mass?",
    options: ["A. 45 kg water per 120 kg cement", "B. 54 kg water per 120 kg cement", "C. 60 kg water per 120 kg cement", "D. 120 kg water per 54 kg cement"],
    answer: 2,
    explanation: "Kept exact per source file answer key (C)."
  },
  {
    id: 9,
    section: "Section 1: Construction Site",
    title: "10. What is the main purpose of a retaining wall?",
    options: ["A. Support roof loads", "B. Resist lateral soil pressure", "C. Increase floor finishing thickness", "D. Improve concrete workability"],
    answer: 1,
    explanation: "Retaining walls hold back soil (and groundwater/surcharge) where there is an abrupt grade change."
  },
  {
    id: 10,
    section: "Section 1: Construction Site",
    title: "11. During foundation excavation, groundwater continuously enters the excavation. Which method may be used to control this condition?",
    options: ["A. Compacting the subgrade with a vibratory roller", "B. Dewatering system", "C. Installing an open-cut benching or sloping system", "D. Pouring a lean concrete blinding layer"],
    answer: 1,
    explanation: "Dewatering (wellpoints, sumps, or cut-off walls) lowers the water table for dry excavation and casting."
  },
  {
    id: 11,
    section: "Section 1: Construction Site",
    title: "12. A simply supported beam carries a uniformly distributed load of 20 kN/m over a 6 m span. What is the reaction at each support?",
    options: ["A. 90 kN", "B. 30 kN", "C. 120 kN", "D. 60 kN"],
    answer: 3,
    explanation: "Total load = 20 × 6 = 120 kN; by symmetry each reaction R = 120 / 2 = 60 kN."
  },
  {
    id: 12,
    section: "Section 1: Construction Site",
    title: "13. A soil sample has a wet mass of 282 g and a dry mass of 240 g. What is its water content?",
    options: ["A. 14.9%", "B. 16.5%", "C. 18.5%", "D. 17.5%"],
    answer: 3,
    explanation: "w = (282 − 240) / 240 = 42 / 240 = 0.175 = 17.5%."
  },
  {
    id: 13,
    section: "Section 1: Construction Site",
    title: "14. A concrete column carries an axial load of 900 kN. Its cross-sectional area is 0.30 m². What is the average compressive stress?",
    options: ["A. 1 MPa", "B. 3 MPa", "C. 2 MPa", "D. 6 MPa"],
    answer: 1,
    explanation: "σ = 900 kN / 0.30 m² = 3000 kPa = 3 MPa."
  },
  {
    id: 14,
    section: "Section 1: Construction Site",
    title: "15. What is the main reason for providing development length to reinforcing bars in concrete?",
    options: ["A. Increase the concrete’s tensile strength along the tension zone", "B. Reduce flexural crack widths and control long-term deflection", "C. Ensure adequate bond and force transfer", "D. Eliminate the need for shear reinforcement near the supports"],
    answer: 2,
    explanation: "Development length anchors the bar so bond stress transfers yield force without slip or pullout."
  },

  // Section 2: Mathematics & Calculations
  {
    id: 15,
    section: "Section 2: Mathematics & Calculations",
    title: "1. What volume of concrete is required to cast a rectangular slab measuring 5 m long, 4 m wide, and 0.20 m thick?",
    options: ["A. 2.0 m³", "B. 4.0 m³", "C. 20.0 m³", "D. 40.0 m³"],
    answer: 1,
    explanation: "V = 5 × 4 × 0.20 = 4.0 m³."
  },
  {
    id: 16,
    section: "Section 2: Mathematics & Calculations",
    title: "2. If the density of normal-weight concrete is 2,400 kg/m³, what is the mass of 2.5 m³ of concrete?",
    options: ["A. 960 kg", "B. 4,800 kg", "C. 6,000 kg", "D. 12,000 kg"],
    answer: 2,
    explanation: "m = 2400 × 2.5 = 6,000 kg."
  },
  {
    id: 17,
    section: "Section 2: Mathematics & Calculations",
    title: "3. A road rises vertically by 3 m over a horizontal distance of 60 m. What is the slope (gradient) of the road?",
    options: ["A. 5%", "B. 10%", "C. 15%", "D. 20%"],
    answer: 0,
    explanation: "Slope = (3 / 60) × 100% = 5%."
  },
  {
    id: 18,
    section: "Section 2: Mathematics & Calculations",
    title: "4. On a site plan drawn to a scale of 1:200, a retaining wall measures 7.5 cm in length. What is the actual length of the wall?",
    options: ["A. 1.5 m", "B. 15 m", "C. 150 m", "D. 26.7 m"],
    answer: 1,
    explanation: "Actual length = 7.5 cm × 200 = 1500 cm = 15 m."
  },
  {
    id: 19,
    section: "Section 2: Mathematics & Calculations",
    title: "5. What is the approximate cross-sectional area of a single 16 mm diameter reinforcing steel bar? (Use π ≈ 3.14)",
    options: ["A. 50 mm²", "B. 100 mm²", "C. 201 mm²", "D. 804 mm²"],
    answer: 2,
    explanation: "A = π d² / 4 = 3.14 × 16² / 4 ≈ 201 mm²."
  },
  {
    id: 20,
    section: "Section 2: Mathematics & Calculations",
    title: "6. Water flows steadily through a full pipe at a velocity of 2 m/s. If the pipe cross-sectional area is reduced to half its original value, what is the new flow velocity?",
    options: ["A. 1 m/s", "B. 2 m/s", "C. 3 m/s", "D. 4 m/s"],
    answer: 3,
    explanation: "By continuity (A₁V₁ = A₂V₂), V₂ = 2 × (A / 0.5A) = 4 m/s."
  },
  {
    id: 21,
    section: "Section 2: Mathematics & Calculations",
    title: "7. A concrete mix uses a 1:2:4 ratio (cement : sand : gravel) by volume. If 3 m³ of cement is used, what is the combined volume of sand and gravel required?",
    options: ["A. 12 m³", "B. 18 m³", "C. 21 m³", "D. 24 m³"],
    answer: 1,
    explanation: "Sand = 6 m³, gravel = 12 m³; combined = 6 + 12 = 18 m³."
  },
  {
    id: 22,
    section: "Section 2: Mathematics & Calculations",
    title: "8. A benchmark has an elevation of 100.00 m. The backsight (BS) reading on the benchmark is 1.45 m, and the foresight (FS) reading on Point A is 2.15 m. What is the elevation of Point A?",
    options: ["A. 99.30 m", "B. 100.70 m", "C. 101.45 m", "D. 103.60 m"],
    answer: 0,
    explanation: "HI = 100.00 + 1.45 = 101.45 m; Elev_A = 101.45 − 2.15 = 99.30 m."
  },
  {
    id: 23,
    section: "Section 2: Mathematics & Calculations",
    title: "9. Four masons working at the same constant rate can build a brick wall in 9 days. How many days will it take 6 masons working at the same rate to build the same wall?",
    options: ["A. 13.5 days", "B. 8 days", "C. 7 days", "D. 6 days"],
    answer: 3,
    explanation: "Total man-days = 4 × 9 = 36; days for 6 masons = 36 / 6 = 6 days."
  },
  {
    id: 24,
    section: "Section 2: Mathematics & Calculations",
    title: "10. A floor measuring 6 m by 5 m is to be covered with square tiles measuring 50 cm by 50 cm, assuming no waste. How many tiles are needed?",
    options: ["A. 60 tiles", "B. 100 tiles", "C. 120 tiles", "D. 240 tiles"],
    answer: 2,
    explanation: "Area = 30 m²; tile area = 0.5 × 0.5 = 0.25 m²; count = 30 / 0.25 = 120 tiles."
  },
  {
    id: 25,
    section: "Section 2: Mathematics & Calculations",
    title: "11. A simply supported beam with a span of 8 m carries a uniformly distributed load of 15 kN/m over its entire length. What is the maximum bending moment in the beam?",
    options: ["A. 60 kN·m", "B. 120 kN·m", "C. 240 kN·m", "D. 480 kN·m"],
    answer: 1,
    explanation: "M_max = wL² / 8 = 15 × 8² / 8 = 120 kN·m."
  },
  {
    id: 26,
    section: "Section 2: Mathematics & Calculations",
    title: "12. For a rectangular beam cross-section, the moment of inertia is I = bh³/12. If the depth h is doubled while the width b stays constant, by what factor does I increase?",
    options: ["A. 2 times", "B. 4 times", "C. 6 times", "D. 8 times"],
    answer: 3,
    explanation: "2³ = 8, so moment of inertia increases by a factor of 8."
  },
  {
    id: 27,
    section: "Section 2: Mathematics & Calculations",
    title: "13. A steel rod of length 4 m and cross-sectional area 500 mm² carries an axial tensile load of 100 kN. If E = 200 GPa, what is the elastic elongation of the rod?",
    options: ["A. 1.0 mm", "B. 2.0 mm", "C. 4.0 mm", "D. 8.0 mm"],
    answer: 2,
    explanation: "ΔL = PL / (AE) = (100×10³ × 4000) / (500 × 200×10³) = 4.0 mm."
  },
  {
    id: 28,
    section: "Section 2: Mathematics & Calculations",
    title: "14. A soil sample has a void ratio e = 0.60. What is its porosity n?",
    options: ["A. 37.5%", "B. 40.0%", "C. 60.0%", "D. 62.5%"],
    answer: 0,
    explanation: "n = e / (1 + e) = 0.60 / 1.60 = 0.375 = 37.5%."
  },
  {
    id: 29,
    section: "Section 2: Mathematics & Calculations",
    title: "15. A cantilever beam of length 3 m carries a point load of 10 kN at its free end and a uniformly distributed load of 4 kN/m along its entire length. What is the bending moment at the fixed support?",
    options: ["A. 30 kN·m", "B. 36 kN·m", "C. 42 kN·m", "D. 48 kN·m"],
    answer: 3,
    explanation: "M = P·L + w·L²/2 = (10 × 3) + (4 × 3² / 2) = 30 + 18 = 48 kN·m."
  },

  // Section 3: Civil Engineering Knowledge
  {
    id: 30,
    section: "Section 3: Civil Engineering Knowledge",
    title: "1. In a simply supported reinforced concrete beam subjected to downward gravity loads, where is the main tensile reinforcement primarily placed?",
    options: ["A. Near the top face", "B. Near the bottom face", "C. Only at the supports", "D. Along the neutral axis"],
    answer: 1,
    explanation: "Gravity bending puts the bottom fibers in tension, so main flexural steel is placed near the bottom."
  },
  {
    id: 31,
    section: "Section 3: Civil Engineering Knowledge",
    title: "2. What is the primary purpose of banking (superelevation) on a horizontal highway curve?",
    options: ["A. Reduce pavement thickness", "B. Increase vehicle braking distance", "C. Counteract centrifugal force on vehicles", "D. Prevent asphalt oxidation"],
    answer: 2,
    explanation: "Superelevation helps balance lateral centrifugal acceleration around curves."
  },
  {
    id: 32,
    section: "Section 3: Civil Engineering Knowledge",
    title: "3. Which type of foundation is typically used when shallow soil layers are too weak to support heavy structural loads?",
    options: ["A. Pile foundation", "B. Isolated pad footing", "C. Strip footing", "D. Wall footing"],
    answer: 0,
    explanation: "Piles transfer loads through weak strata down to competent soil or rock layers."
  },
  {
    id: 33,
    section: "Section 3: Civil Engineering Knowledge",
    title: "4. Which chemical admixture is specifically added to concrete to improve its resistance to freeze-thaw cycles?",
    options: ["A. Retarder", "B. Accelerator", "C. Waterproofing admixture", "D. Air-entraining agent"],
    answer: 3,
    explanation: "Air entrainment creates microscopic voids that relieve hydraulic pressure when water freezes."
  },
  {
    id: 34,
    section: "Section 3: Civil Engineering Knowledge",
    title: "5. What does the Standard Proctor test determine for a soil sample?",
    options: ["A. Shear strength under triaxial loading", "B. Optimum moisture content and maximum dry density", "C. Permeability of coarse gravel", "D. Rate of primary consolidation in clay"],
    answer: 1,
    explanation: "Compaction curves establish optimum moisture content (OMC) and maximum dry unit weight (MDD)."
  },
  {
    id: 35,
    section: "Section 3: Civil Engineering Knowledge",
    title: "6. What is the main structural difference between a flexible pavement and a rigid pavement?",
    options: ["A. Flexible pavements use concrete slabs, while rigid pavements use asphalt", "B. Rigid pavements do not require a subgrade layer", "C. Flexible pavements distribute loads through layered grain-to-grain contact, while rigid pavements distribute loads via slab bending action", "D. Flexible pavements are only used for airport runways"],
    answer: 2,
    explanation: "Rigid slabs bridge irregularities by flexural rigidity; flexible pavements distribute load across layers."
  },
  {
    id: 36,
    section: "Section 3: Civil Engineering Knowledge",
    title: "7. What is the primary purpose of a shear wall in a multi-story building?",
    options: ["A. Resist lateral loads from wind and earthquakes", "B. Carry only vertical floor finishes", "C. Reduce the dead weight of slabs", "D. Provide thermal insulation between rooms"],
    answer: 0,
    explanation: "Shear walls provide lateral stiffness and strength against wind and seismic forces."
  },
  {
    id: 37,
    section: "Section 3: Civil Engineering Knowledge",
    title: "8. What is the primary role of supplementary cementitious materials such as fly ash or silica fume in concrete?",
    options: ["A. Increase the water-cement ratio", "B. Eliminate the need for coarse aggregates", "C. Speed up initial setting to under 5 minutes", "D. React with calcium hydroxide to form additional C-S-H gel"],
    answer: 3,
    explanation: "Pozzolanic reactions consume CH and produce extra C-S-H gel, refining pore structure and durability."
  },
  {
    id: 38,
    section: "Section 3: Civil Engineering Knowledge",
    title: "9. In open-channel hydraulics, which equation is most widely used to estimate uniform flow velocity in a channel or gravity sewer?",
    options: ["A. Hooke's law", "B. Darcy's law", "C. Manning's equation", "D. Terzaghi's bearing capacity equation"],
    answer: 2,
    explanation: "Manning's equation (V = (1/n) R^(2/3) S^(1/2)) governs uniform gravity flow in open channels/pipes."
  },
  {
    id: 39,
    section: "Section 3: Civil Engineering Knowledge",
    title: "10. The Plasticity Index (PI) of a fine-grained soil is defined as the difference between which two Atterberg limits?",
    options: ["A. Liquid Limit and Shrinkage Limit", "B. Liquid Limit and Plastic Limit", "C. Plastic Limit and Shrinkage Limit", "D. Natural Water Content and Liquid Limit"],
    answer: 1,
    explanation: "PI = LL − PL, representing the moisture range over which the soil behaves plastically."
  },
  {
    id: 40,
    section: "Section 3: Civil Engineering Knowledge",
    title: "11. Why are reinforced concrete beams generally designed as under-reinforced rather than over-reinforced sections?",
    options: ["A. To eliminate all cracking under service loads", "B. To maximize the amount of longitudinal steel in the section", "C. To prevent shear forces from developing near the supports", "D. To ensure ductile failure where steel yields before concrete crushes"],
    answer: 3,
    explanation: "Tension-controlled design gives visible warning (cracking/deflection) before brittle concrete crushing."
  },
  {
    id: 41,
    section: "Section 3: Civil Engineering Knowledge",
    title: "12. During an earthquake, which soil condition is most susceptible to liquefaction?",
    options: ["A. Dense, dry gravel", "B. Stiff, overconsolidated clay", "C. Loose, saturated sand", "D. Intact sedimentary bedrock"],
    answer: 2,
    explanation: "Cyclic shear raises pore water pressure in loose saturated sands, reducing effective stress toward zero."
  },
  {
    id: 42,
    section: "Section 3: Civil Engineering Knowledge",
    title: "13. What causes Alkali-Silica Reaction (ASR) deterioration in hardened concrete?",
    options: ["A. Reaction between cement alkalis and reactive siliceous aggregates in the presence of moisture", "B. Corrosion of reinforcing steel due to carbon dioxide ingress alone", "C. Thermal contraction during early curing of lean concrete", "D. Rapid evaporation of mixing water before final setting"],
    answer: 0,
    explanation: "ASR forms an expansive gel that absorbs moisture and causes map cracking."
  },
  {
    id: 43,
    section: "Section 3: Civil Engineering Knowledge",
    title: "14. In highway geometric design, Stopping Sight Distance (SSD) is the sum of which two components?",
    options: ["A. Passing distance and overtaking distance", "B. Perception-reaction distance and braking distance", "C. Acceleration distance and merging distance", "D. Lane width and shoulder width"],
    answer: 1,
    explanation: "SSD combines the distance traveled while perceiving/reacting and the distance required to stop."
  },
  {
    id: 44,
    section: "Section 3: Civil Engineering Knowledge",
    title: "15. According to Euler's buckling theory for a slender column, how does the critical buckling load change if the column's effective length is doubled while its material and cross-section remain unchanged?",
    options: ["A. It decreases to one-quarter of its original value", "B. It decreases to half of its original value", "C. It doubles", "D. It remains unchanged"],
    answer: 0,
    explanation: "P_cr = π²EI / (KL)²; doubling KL multiplies (KL)² by 4, reducing P_cr to 1/4."
  }
];