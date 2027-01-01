# BetterAgno — Agno, Pangasinan Open Civic Portal

**Live Domain:** [https://betteragno.org](https://betteragno.org)  
**Municipality:** Municipality of Agno, Province of Pangasinan, Ilocos Region (Region I), Philippines  
**PSGC Code:** `0105501000` · **ZIP Code:** `2408` · **1st Legislative District of Pangasinan**

> Volunteer-run, zero-cost (`₱0` public funds) open civic portal built in the BetterGov.ph spirit. Every statistic, official, emergency hotline, DPWH contract ID, and geospatial point is verified from authoritative primary public records.

---

## Municipal Snapshot (Verified Primary Sources)

| Metric | Value | Source |
| :--- | :--- | :--- |
| **Population (2024)** | **29,270** (7,934 households) | PSA 2024 POPCEN (as of July 1, 2024) |
| **Population (2020)** | **29,947** | PSA 2020 CPH (as of May 1, 2020) |
| **Barangays** | **17** official barangays | DILG / PSA PSGC `0105501000` |
| **Land Area** | **169.75 km²** (172.4 / km² density) | PSA / NAMRIA |
| **Income Classification** | **2nd Class Municipality** | RA 11964 / DOF DO 074-2024 (issued Nov. 5, 2024; effective Jan. 1, 2025) |
| **Registered Voters (2025)** | **21,085** | COMELEC May 12, 2025 NLE |
| **CY 2026 Annual Budget** | **₱234,500,000.00** | Pangasinan SP Res. No. 801-2026 (AIP: SP Res. No. 802-2026) |
| **GIS Directory POIs** | **20** verified, bbox-checked POIs across 5 categories | OSM / DepEd / Diocese of Alaminos / LGU Agno |

---

## Development & Verification Scripts

```bash
# Run automated PR quality, security, math, and bounding-box gate
npm run verify

# Regenerate original BetterAgno geometric emblem, wordmarks, and favicons
npm run gen-logo

# Sync 6 sanitized, disambiguated Google News RSS headlines for Agno, Pangasinan
npm run sync-news

# Sync robots.txt & sitemap.xml and verify LIVE_DOMAIN consistency
npm run sync-seo
```

---

## Data Integrity & Governance

- **Zero Synthetic Data:** See [`docs/verified-data.md`](docs/verified-data.md) and [`AGENTS.md`](AGENTS.md).
- **Disambiguation:** Municipality of Agno, Pangasinan (Western Pangasinan, 1st District, ZIP `2408`) is distinct from the Agno River (which does not pass through this town), Barangay Agno (Tayug), and Agno, Switzerland.
- **License:** MIT — Open-source civic infrastructure. Cost to the people of Agno: **₱0**.
