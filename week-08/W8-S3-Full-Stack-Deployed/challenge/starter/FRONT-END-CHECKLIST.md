# Front-end review checklist

Add these to the security checklist from Week 7 for every front-end pull request.

## Rendering

- [ ] No `dangerouslySetInnerHTML` without DOMPurify and a short allow-list
- [ ] Every `href` or `src` built from data passes a URL check (http or https only)
- [ ] `target="_blank"` links have `rel="noopener noreferrer"`

## Data and state

- [ ] Every fetch has loading, error and empty states
- [ ] Effects that fetch clean up (AbortController or an ignore flag)
- [ ] State is updated with new arrays and objects, never mutated

## Auth

- [ ] Tokens are not in localStorage
- [ ] Hidden buttons and protected routes are for convenience: the API checks every request too

## Build and deploy

- [ ] No secrets in any `VITE_` variable, and `npm run scan` is clean
- [ ] CORS on the API allows only the client's real URL
