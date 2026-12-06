// Every API function throws this on failure, whether it's the mock or the real server,
// so components can show err.message and check err.status.
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}
