window.SPOTREBA = {
  updated: "2026-12-01",
  pro: "IP Polná – návrh fotovoltaiky",
  // byty: [{ byt, kwhRok, obdobi, sazba, jistic, poznamka }]
  //   kwhRok  – roční spotřeba v kWh (číslo), prázdné = zatím nevyplněno
  //   obdobi  – za jaké období je údaj, např. "2025" nebo "10/2024–10/2025"
  //   sazba   – distribuční sazba, např. "D02d", "D25d", "D57d"
  //   jistic  – např. "3×20 A", "1×25 A"
  // Byty 6 a 7 mají společný elektroměr, proto jsou v jednom řádku (14 odběrných míst).
  byty: [
    { byt: "1", kwhRok: 1300, obdobi: "plán od 8. 12. 2025", sazba: "D57d", jistic: "3×25 A",
      poznamka: "Odhad, ne naměřená spotřeba: plánovaná spotřeba ze smlouvy s innogy (VT 800 + NT 500 kWh/rok). Nový odběratel od 8. 12. 2025, takže vyúčtování zatím není. Zálohy 2 000 Kč/měsíc (24 000 Kč/rok) naznačují spíš vyšší spotřebu. Dvoutarifní sazba D57d (přímotop/tepelné čerpadlo)." },
    { byt: "2", kwhRok: 2107, obdobi: "23. 10. 2025 – 26. 10. 2026", sazba: "D02d", jistic: "3×25 A",
      poznamka: "Předchozí roky: 1 750 kWh (23/24), 3 317 kWh (24/25)" },
    { byt: "3", poznamka: "chybí podklady" },
    { byt: "4", kwhRok: 790, obdobi: "23. 10. 2025 – 26. 10. 2026", sazba: "D02d", jistic: "1×25 A",
      poznamka: "Předchozí roky: 610 kWh (23/24), 840 kWh (24/25)" },
    { byt: "5", poznamka: "chybí podklady" },
    { byt: "6, 7", kwhRok: 3036, obdobi: "24. 10. 2025 – 26. 10. 2026", sazba: "D02d", jistic: "3×20 A",
      poznamka: "Byty 6 a 7 mají společný elektroměr" },
    { byt: "8", kwhRok: 91, obdobi: "24. 10. 2025 – 26. 10. 2026", sazba: "D02d", jistic: "1×25 A",
      poznamka: "Předchozí roky: cca 90 kWh (23/24), 100 kWh (24/25)" },
    { byt: "9", poznamka: "chybí podklady" },
    { byt: "10", kwhRok: 2052, obdobi: "24. 10. 2025 – 26. 10. 2026", sazba: "D02d", jistic: "1×25 A",
      poznamka: "Předchozí roky: 1 930 kWh (23/24), 1 850 kWh (24/25)" },
    { byt: "11", poznamka: "chybí podklady" },
    { byt: "12", kwhRok: 1168, obdobi: "23. 10. 2025 – 26. 10. 2026", sazba: "D02d", jistic: "1×25 A",
      poznamka: "Předchozí roky: 480 kWh (23/24), 598 kWh (24/25). Topí plynem; kvůli nutné výměně kotle zvažuje při realizaci FVE elektrokotel (při 1×25 A by bylo nutné navýšit jistič)." },
    { byt: "13", kwhRok: 1491, obdobi: "23. 10. 2025 – 26. 10. 2026", sazba: "D02d", jistic: "1×25 A" },
    { byt: "14", kwhRok: 1072, obdobi: "23. 10. 2025 – 26. 10. 2026", sazba: "D02d", jistic: "1×25 A",
      poznamka: "Předchozí roky: 1 120 kWh (23/24), 1 040 kWh (24/25)" },
    { byt: "15", kwhRok: 970, sazba: "D02", poznamka: "Údaj sdělen ústně, bez faktury" }
  ],
  spolecne: { byt: "Společné prostory",
    poznamka: "Odběr na SVJ (E.ON). Zálohy 1 460 Kč/čtvrtletí + doplatky (2023: 420 Kč, 2025: 760 Kč) → cca 6 000–6 600 Kč/rok. Spotřeba v kWh je jen na faktuře E.ON pro SVJ." },
  // poznamky: [{ datum: "2026-11-30", text: "..." }]
  poznamky: [
    { datum: "2026-11-30", text: "Údaje z vyúčtování elektřiny 10/2025–10/2026 a z výpisů z účtu SVJ. Vyplněno 10 ze 14 odběrných míst (byty 6 a 7 mají společný elektroměr); u bytu 1 jde jen o plánovanou spotřebu ze smlouvy. Byt 1 má dvoutarifní sazbu D57d, ostatní známé byty jednotarifní (jen VT)." }
  ]
};
