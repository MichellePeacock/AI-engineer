const { getUserRepos } = require("../github");

// A tiny helper that builds the parts of a Response that github.js uses.
function fakeResponse(status, body) {
  return { ok: status >= 200 && status < 300, status, json: async () => body };
}

beforeEach(() => {
  // Replace the real fetch with a mock before every test.
  global.fetch = jest.fn();
});

test("returns the repos for a valid user", async () => {
  const repos = [{ name: "repo1" }, { name: "repo2" }];
  fetch.mockResolvedValue(fakeResponse(200, repos));

  await expect(getUserRepos("sam")).resolves.toEqual(repos);
  expect(fetch).toHaveBeenCalledWith("https://api.github.com/users/sam/repos");
});

// TODO 1: a missing username rejects with "Username is required" and fetch is NOT called
//         Hint: expect(fetch).not.toHaveBeenCalled()

// TODO 2: a 404 rejects with "User nobody not found"

// TODO 3: a 403 rejects with a rate limit message

// TODO 4: a network failure (fetch.mockRejectedValue(new Error("offline"))) rejects with "Could not reach GitHub"

// Two other things I'd mock in a real project, and why:
//
