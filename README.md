# ⚡ k6 Performance & Load Platform

> Threshold-gated performance engineering suite with **Grafana k6** covering Smoke, Load, and Spike scenarios.

## 📊 Scenarios & SLOs
| Scenario | Purpose | Key SLO Thresholds |
| :--- | :--- | :--- |
| `scenarios/smoke.js` | Baseline sanity check (2 VUs) | `p(95) < 500ms`, Error `< 1%` |
| `scenarios/load.js` | Sustained traffic ramp & steady state | `p(95) < 400ms`, `p(99) < 800ms`, Error `< 1%` |
| `scenarios/spike.js` | Sudden burst & recovery resilience | `p(95) < 1000ms`, Error `< 5%` |

## 🚀 Quick Start
```bash
k6 run scenarios/smoke.js
k6 run scenarios/load.js
```
