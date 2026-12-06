# Exercise 1: Hello Express

20 minutes · individual or pairs

## User story

As a developer, I want my own server answering HTTP requests, so I can build the back end of an application.

## Brief

Install the dependencies and start the starter server. Add a logging middleware, a route with a path parameter, a route that reads a query string, and an echo route for POST.

Test every route with curl.

## Acceptance criteria

- npm start runs the server on port 3001
- Every request is logged with its method and URL
- GET /hello/:name and GET /add?a=2&b=3 work, with 400 for bad numbers
- POST /echo returns the JSON body it was sent
- Unknown routes return 404 with a JSON error

## Suggested steps

1. Run npm install and npm start
2. Add the logging middleware
3. Add the hello and add routes
4. Add the echo route and the 404 handler
5. Test with the curl commands in the README, then commit

## Try it

```bash
npm install
npm start
```

In a second terminal:

```bash
curl http://localhost:3001/
curl http://localhost:3001/hello/Sam
curl "http://localhost:3001/add?a=2&b=3"
curl "http://localhost:3001/add?a=2&b=banana"
curl -X POST http://localhost:3001/echo -H "Content-Type: application/json" -d '{"msg":"hi"}'
curl -i http://localhost:3001/nowhere
```

On Windows PowerShell, use `curl.exe` instead of `curl`.
