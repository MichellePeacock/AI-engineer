# Launch checklist

## Security

- [ ] Threat model reviewed: every high risk has its control in place and tested
- [ ] SECURITY-REVIEW.md complete for the OWASP web and LLM top 10s
- [ ] `npm run scan` (prelaunch scanner) shows no high findings
- [ ] `npm audit --audit-level=high` clean in server and client, or each finding explained
- [ ] No secrets in the repo history (if one ever was, the key has been rotated)
- [ ] CORS allows only the client's URL; helmet on; cookies Secure, HttpOnly and SameSite
- [ ] Red-team prompts tried, and results recorded

## Quality

- [ ] CI green on main; branch protection on
- [ ] The ten tests that matter most exist and pass
- [ ] Evaluation score recorded, and no regression since the last change

## Deployment

- [ ] Both services deploy from main with render.yaml
- [ ] Environment variables set in the dashboard, not the repo
- [ ] Health check passes; refreshing a deep link works
- [ ] Migrations run; demo data seeded (fake people only)
- [ ] Spend limit set on the API key

## Demo readiness

- [ ] Demo accounts created and tested on the live site
- [ ] The API warmed up before presenting (free services sleep)
- [ ] A backup video of the demo, in case the network fails
