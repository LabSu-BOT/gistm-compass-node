/**
 * Versão em inglês do catálogo de normas (aba "Normas e prazos").
 *
 * Regra: nomes oficiais de leis, resoluções e normas técnicas ficam no original
 * (ex.: "Lei 12.334/2010", "Resolução ANM 95/2022", "ABNT NBR 17188:2024"); só o
 * texto explicativo é traduzido. Siglas brasileiras (PSB, PAE, RISR, DCE, RPSB,
 * SIGBM, Sigibar, ZAS etc.) continuam como estão, com a tradução do termo na
 * primeira aparição quando ajuda o leitor.
 *
 * Chaves = código da obrigação (`Obligation.code`) e id da norma (`Norm.id`).
 */

export const OBLIGATION_EN: Record<string, { title: string; description: string }> = {
  "GISTM-2.1": {
    title: "Update the knowledge base",
    description: "Update the knowledge base at least every five years and whenever there is a relevant change.",
  },
  "GISTM-6.4": {
    title: "Review the OMS manual",
    description:
      "Review annually, and update when needed, the Operation, Maintenance and Surveillance (OMS) manual.",
  },
  "GISTM-7.5": {
    title: "Report monitoring results",
    description: "Report the results of each monitoring program at least once a year.",
  },
  "GISTM-10.1": {
    title: "Update the risk assessment",
    description:
      "Carry out and update the risk assessment with a multidisciplinary team at least every three years and whenever there is a relevant change.",
  },
  "GISTM-10.2": {
    title: "Review the tailings management system",
    description:
      "Review the TMS and the ESMS by a senior technical reviewer at least every three years (High, Very High or Extreme consequence).",
  },
  "GISTM-10.4": {
    title: "Annual construction and performance review",
    description:
      "The EoR or an independent senior reviewer carries out the construction and performance review at least once a year.",
  },
  "GISTM-10.5": {
    title: "Independent Dam Safety Review (DSR)",
    description:
      "Independent DSR at least every 5 years (Very High or Extreme consequence) or every 10 years (others).",
  },
  "GISTM-5.8": {
    title: "ALARP confirmation by the Accountable Executive",
    description:
      "For an existing structure with High, Very High or Extreme consequence, the Accountable Executive confirms at each DSR, or at least every 5 years, that the design meets ALARP.",
  },
  "GISTM-13.3": {
    title: "Annual training and emergency drills",
    description:
      "Annual training and exercises with the community and public authorities; response simulations at least every 3 years when there is potential for loss of life.",
  },
  "GISTM-15.1": {
    title: "Annual public disclosure",
    description:
      "Publish and update, at least once a year, the structure's information (description, consequence classification, review results, financial capacity, etc.).",
  },
  "PNSB-PSB": {
    title: "Updated Dam Safety Plan (PSB)",
    description:
      "Prepare and keep the PSB up to date, following the recommendations of inspections and periodic safety reviews.",
  },
  "PNSB-PAE": {
    title: "Emergency Action Plan (PAE/PAEBM)",
    description:
      "PAE is mandatory for mining tailings dams, for medium or high DPA, and for high risk; it must be available at the site, the municipalities and civil defense.",
  },
  "PNSB-MONTANTE": {
    title: "Ban and decharacterization of upstream dams",
    description:
      "Upstream raises are prohibited; upstream dams must be decharacterized (original legal deadline 25/02/2022, with case-by-case extensions granted by ANM).",
  },
  "PNSB-GARANTIA": {
    title: "Financial guarantee (bond, insurance, surety)",
    description:
      "The supervising authority may require a bond, insurance, surety or other guarantee for tailings dams with high risk or medium or high DPA. Check whether a requirement is already regulated for the structure.",
  },
  "ANM95-EIR": {
    title: "Biweekly regular inspection and EIR in SIGBM",
    description:
      "Biweekly Regular Inspection and Inspection Record form; Regular Inspection Extract in SIGBM by the end of the following fortnight. Four fortnights without an EIR lead to embargo or suspension.",
  },
  "ANM95-RISR": {
    title: "RISR and Stability Condition Statement (DCE)",
    description:
      "Semiannual RISR and DCE, submitted in SIGBM from 1 to 31 March and from 1 to 30 September. The September reports must be prepared by an external consultancy.",
  },
  "ANM95-RPSB": {
    title: "Periodic Dam Safety Review (RPSB)",
    description:
      "RPSB every 3 years (high DPA), 5 years (medium) or 7 years (low); a dam raised continuously every 2 years or every 10 m raised. A new RPSB within 6 months of a structural modification.",
  },
  "ANM95-DCO": {
    title: "PAEBM conformity and operability assessment and DCO in SIGBM",
    description:
      "Annual Conformity and Operability Assessment of the PAEBM, with RCO and submission of the DCO in SIGBM from 1 to 30 June.",
  },
  "ANM95-SEMINARIO": {
    title: "Annual guidance seminar",
    description:
      "Annual seminar with municipalities, civil defense, the safety team and the population of the ZAS.",
  },
  "ANM95-TREINAMENTO": {
    title: "Internal training and PAEBM drill",
    description: "Internal training at most every 6 months and at least one practical drill per year.",
  },
  "ANM95-MONITORAMENTO": {
    title: "Automated monitoring and 24-hour video monitoring",
    description:
      "High DPA: real-time automated monitoring and 24-hour video monitoring, with images kept for at least 90 days.",
  },
  "ANM95-PGRBM": {
    title: "Update the PGRBM",
    description:
      "Update the Dam Risk Management Plan before structural modifications, after incidents, and at most every 2 years.",
  },
  "ANM95-QUALIFICACAO": {
    title: "Technical qualification of professionals",
    description:
      "Since 01/01/2024, coordinators of RISR, RPSB, DCE, decharacterization design and other activities must hold the minimum required qualification.",
  },
  "ANM220-INUNDACAO": {
    title: "New flood and affected-area studies",
    description:
      "Complete the studies that delimit the new flood and affected areas, considering the failure of each structure and ABNT NBR 17188:2024.",
  },
  "ANM220-ZAS": {
    title: "Withdraw workers from mining, processing and disposal activities in the ZAS",
    description: "Deadline extended to 31/12/2029 by ANM in August 2026.",
  },
  "MG-SIGIBAR": {
    title: "Registration and classification in Sigibar",
    description: "Keep the dam registered and classified by Feam (Sigibar), with up-to-date information.",
  },
  "MG-AUDITORIA": {
    title: "Technical safety audit (RTSB and state DCE)",
    description:
      "Technical safety audit by an independent auditor, with the Dam Safety Technical Report (RTSB) and DCE in Sigibar, at the periodicity set by Feam.",
  },
  "MG-CAUCAO": {
    title: "Environmental bond",
    description: "Present and maintain the environmental bond required by PESB during licensing and operation.",
  },
};

/** Resumos das normas em inglês. Os nomes oficiais continuam no original. */
export const NORM_SUMMARY_EN: Record<string, string> = {
  GISTM:
    "Global Industry Standard on Tailings Management. Conformance required by 05/08/2023 for Extreme or Very High consequence structures and by 05/08/2025 for the others (ICMM members).",
  "LEI-12334":
    "National Dam Safety Policy: owner obligations (PSB, PAE, inspections, periodic reviews, DCE), ban on upstream raises, and infractions and penalties.",
  "ANM-95":
    "Safety regulation for mining dams in force: inspections and EIR, RISR/DCE, RPSB, PAEBM, ACO/DCO, monitoring. Revoked by ANM Resolution 220/2025 from 02/08/2027.",
  "ANM-220":
    "New mining dam regulation, aligned with CNRH Resolution 241/2024 (DPA in four components). Takes effect on 02/08/2027; safety levels replace emergency levels; failure study under ABNT NBR 17188:2024. Withdrawal of workers from the ZAS by 31/12/2029.",
  "MG-23291":
    "Minas Gerais State Dam Safety Policy: registration and classification in Sigibar (Feam), technical safety audit with RTSB and DCE, ban on upstream dams.",
  "MG-48747":
    "Environmental bond for dams covered by PESB (cash, BDMG CDB, surety or insurance bond).",
  "NBR-13028":
    "Mining: preparation and presentation of dam design, including decharacterization.",
  "NBR-17188": "Hypothetical failure study and flood maps; mandatory under ANM Resolution 220/2025.",
};

export function obligationText(
  code: string,
  lang: "pt" | "en",
  pt: { title: string; description: string }
): { title: string; description: string } {
  if (lang !== "en") return pt;
  return OBLIGATION_EN[code] ?? pt;
}

export function normSummary(id: string, lang: "pt" | "en", pt: string): string {
  if (lang !== "en") return pt;
  return NORM_SUMMARY_EN[id] ?? pt;
}

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Periodicidade em inglês (mesma lógica de `recurrenceLabel`, com o texto traduzido). */
export function recurrenceLabelEn(r: import("@/lib/legal-catalog").Recurrence): string {
  switch (r.kind) {
    case "every":
      if (r.months < 1) return "Fortnightly";
      if (r.months % 12 === 0) return r.months === 12 ? "Annual" : `Every ${r.months / 12} years`;
      return `Every ${r.months} months`;
    case "window":
      return `Due in ${r.months.map((m) => MONTHS_EN[m - 1]).join(" and ")}`;
    case "deadline":
      return `Deadline ${r.date.split("-").reverse().join("/")}`;
    case "continuous":
      return "Continuous";
  }
}
