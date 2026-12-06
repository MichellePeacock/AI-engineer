import { httpApi } from "./http.js";
import { createMockApi } from "./mock.js";

// npm run dev:mock runs Vite in "mock" mode, so the app runs with no back end at all.
// You can also set VITE_USE_MOCK=true in .env.
const useMock = import.meta.env.MODE === "mock" || import.meta.env.VITE_USE_MOCK === "true";
export const api = useMock ? createMockApi() : httpApi;
