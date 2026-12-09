# Paradigm Demo Studio — Content and Product Analysis (Progress Report)

**Status:** Blocked — authenticated Studio not reachable from this environment  
**Target:** https://pcollab-demo-studio-209524490702.us-central1.run.app/  
**Research window:** 9 Dec 2026, ~15:42–15:50 Asia/Calcutta (IST)  
**Method attempted:** Headed browser inspection (read-only) + HTTP header check  
**Constraint followed:** No credentials requested, entered, exposed, or stored; Github plugin auth declined by user and not used

---

## 1. Executive summary

**What can be stated from Studio evidence:** Nothing about product behavior, audiences, workflows, Build-for-a-client, Paradigm OS contents, or demo-generation UX. The Studio did not load authenticated UI in this run.

**What was observed instead:** The target URL is protected by Google Cloud Identity-Aware Proxy (IAP). Unauthenticated requests receive HTTP 302 to Google OAuth. The headed Chrome session on this VM has no signed-in Google session and shows the Google Accounts sign-in wall. Per safety rules, sign-in was not attempted.

**Implication for marketing/content work:** This report cannot yet distinguish demonstrable Studio product behavior from claims, examples, or illustrative demo data. All catalog, journey-map, and product-model sections below are incomplete by access gap, not by scope choice.

**Separate note (not Studio evidence):** Public 66degrees marketing pages discuss Paradigm° / Paradigm°OS outside this Studio. Those pages were not used to invent Studio findings. See Appendix A for pointers only.

---

## 2. Page and navigation inventory

| Target / intended page | URL / location | Access status | Contents / actions observed |
|---|---|---|---|
| Studio root | `https://pcollab-demo-studio-209524490702.us-central1.run.app/` | **Blocked** — IAP → Google sign-in | Sign-in wall only; no Studio chrome |
| Clients | Unknown (not reached) | Not reached | — |
| Demos | Unknown (not reached) | Not reached | — |
| Pitches | Unknown (not reached) | Not reached | — |
| Generic library | Unknown (not reached) | Not reached | — |
| How it works | Unknown (not reached) | Not reached | — |
| Build for a client | Unknown (not reached) | Not reached | — |

**Access gap detail**

- `curl -I` on Studio root: HTTP 302; response header `x-goog-iap-generated-response: true`; `Location` → `accounts.google.com` OAuth.
- Headed Chrome: page titled along the lines of “Sign in – Google Accounts” / “to continue to Google Cloud”; empty email field.
- Local Chrome profiles checked by the browser agent (`~/.config/google-chrome-cdp`, `~/.config/google-chrome-playwright`) lacked usable cookies/login data for this app.
- Screenshot: `evidence/00-iap-sign-in-wall.png`

No primary navigation items were visible. Existence of the named nav destinations inside the Studio is **unconfirmed from this environment** (they are only known as review targets from the research brief).

---

## 3. Build-for-client journey map

**Not observed.**

| Item | Status |
|---|---|
| Entry CTA / starting point | Not reached |
| Steps, fields, options, validation | Not reached |
| Industry / client / workflow / department / cluster selection | Not reached |
| Required vs optional vs inferred vs demo-populated fields | Not reached |
| Audience / role / pitch / deck / CTA settings | Not reached |
| Contrast with generic demo path | Not reached |
| Actions that appear to create/publish/generate | Not reached — none executed |
| Stopping point before create/publish | N/A — flow never entered |

---

## 4. Product and data model

**No Studio-sourced product or data-model evidence.**

| Research question | Studio evidence |
|---|---|
| Catalog → pitch → Workspace demo → Live Discovery → Design and Intake → Gemini Enterprise agent → command center | Not observed |
| What Paradigm OS contains (workflow defs, agent chains, systems, steps, roles, outcomes) | Not observed in Studio |
| User-supplied vs catalog vs demo vs generated data | Not observed |
| Human review / configuration / approval points | Not observed |
| Integrations / system types / named platforms in workflow details | Not observed |
| Limits, caveats, illustrative vs real behavior labels | Not observed |

---

## 5. Workflow catalog inventory

| Metric | Value |
|---|---|
| Studio-displayed total workflow count | Unknown (UI not loaded) |
| Industries listed in Studio | Unknown |
| Catalog entries listed | 0 observed |
| Workflows with detail panel opened and title match (reviewed) | **0** |
| Workflows remaining | **All** (unknown set) |

### Reviewed / not-reviewed reconciliation

- Studio claimed total: **unavailable**
- Entries listed in catalog: **unavailable**
- Reviewed (detail panel open + matching title): **0**
- Not reviewed: **entire catalog (unknown cardinality)**

No industry groupings or per-workflow fields (department/cluster, tier, outcome, process steps, agent chain, system types) can be reported from Studio.

---

## 6. Content implications

### Supported from Studio evidence

None yet. Do not base website or marketing copy on Studio product behavior until an authenticated pass completes.

### Open questions for product owner (cannot be answered from this run)

1. Can this research environment be allow-listed for IAP, or can a pre-authenticated browser session be attached without sharing credentials in chat?
2. Which Google identities are authorized for the Demo Studio?
3. Are Clients / Demos / Pitches / Generic library / How it works / Build for a client the complete primary nav, or are there additional destinations?
4. What is the Studio’s displayed workflow and industry counts, and which values are labeled illustrative?
5. Which Build-for-a-client actions create persistent client artifacts vs preview-only states?

### Terminology / themes

Deferred until Studio text is captured. Public marketing terminology (Appendix A) must not be treated as Studio UX vocabulary without Studio confirmation.

---

## 7. Evidence log

| # | Page / context | Observed statement or behavior | Source |
|---|---|---|---|
| E1 | Studio root (HTTP) | 302 redirect to Google OAuth; `x-goog-iap-generated-response: true` | `curl -I` on Studio URL, 9 Dec 2026 ~15:48 IST |
| E2 | Studio root (browser) | Google Accounts sign-in wall; empty email; “to continue to Google Cloud” framing | Headed Chrome; `evidence/00-iap-sign-in-wall.png` |
| E3 | Local browser profiles | No usable signed-in cookies/session for the Studio | Browser agent inspection of Chrome user-data dirs |
| E4 | Research safety | Credentials not requested/entered; no Studio mutations | Session policy |
| E5 | Github plugin | User declined Github MCP authentication; plugin not used | User message “Declined Github” |
| E6 | Cursor built-in GitHub | Connected account `eneelkant`; no `pcollab-demo-studio` code search hits; `org:66degrees` not visible to Cursor GitHub App search | `cursor-github` tools |
| E7 | Environments | No environment named for Demo Studio; personal envs available are unrelated (ToonForge, bubble-shooter, 66degrees-content-marketing) | `cursor-cloud-list-environments` |

---

## Completion status vs brief

| Brief requirement | Status |
|---|---|
| Inspect every primary nav item | Incomplete — access blocked |
| Build-for-client deep dive (stop before create/publish) | Incomplete — access blocked |
| Full workflow catalog with detail panels | Incomplete — 0 reviewed |
| Paradigm OS / end-to-end flow evidence from Studio | Incomplete |
| Structured report sections 1–7 | Present as **progress / gap report** |
| Distinguish demonstrable product vs claims/demo data | Not possible yet |

### Industries / workflows completed

- **Completed:** none  
- **Remaining:** all industries and all workflows (set unknown until catalog loads)

---

## Unblock checklist (for a successful resume)

Any one of the following would allow the browser research to continue without putting credentials in chat:

1. Sign in to an authorized Google account in Chrome on this VM’s display (`DISPLAY=:1`), then ask the agent to resume from that session.  
2. Attach a Chrome user-data directory that already contains a valid IAP session for the Studio.  
3. Allow-list this Cloud Agent / environment for the IAP-protected Cloud Run service.  
4. Provide an alternate authenticated preview URL that does not require interactive Google login from the agent.

After unblock, resume order: (1) full nav inventory, (2) Build-for-client map stopping before create/publish, (3) catalog industry-by-industry with detail panels, (4) product/OS evidence pass, (5) replace this progress report with a complete evidence report.

---

## Appendix A — Public marketing pointers (NOT Studio evidence)

These URLs were found via public web search. They are **marketing/claims sources**, not authenticated Demo Studio observations. Do not merge into product-behavior claims without Studio confirmation.

| URL | Topic (paraphrase) |
|---|---|
| https://www.66degrees.com/offerings/paradigm | Paradigm° umbrella; Paradigm° Data, Paradigm°OS, Paradigm° Legacy described |
| https://www.66degrees.com/insights/66degrees-named-launch-partner-for-google-clouds-gemini-enterprise-for-industries | Gemini Enterprise for Industries launch-partner messaging; FS/Legal use cases |
| https://www.66degrees.com/insights/why-enterprise-ai-plateaus-and-what-an-agenticos-changes | AgenticOS architectural narrative |
| LinkedIn posts from 66degrees | Catalog size / industry-count claims (e.g. expanded catalog, “350+ workflows”, “16 industries”) — treat as public claims only |

---

## Appendix B — Files in this project

| Path | Description |
|---|---|
| `REPORT.md` | This progress report |
| `evidence/00-iap-sign-in-wall.png` | Screenshot of Google sign-in wall |
| `evidence/paradigm-studio-notes-*.md` | Browser agent stub notes (access blocker only) |
