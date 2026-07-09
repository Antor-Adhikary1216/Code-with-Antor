const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
}

export const api = {
  getProjects: () => request("/projects"),
  getProject: (slug) => request(`/projects/${slug}`),
  sendContactMessage: (message) =>
    request("/contact", {
      method: "POST",
      body: JSON.stringify(message),
    }),
  getSession: (firebaseToken) =>
    request("/auth/session", {
      method: "POST",
      headers: { Authorization: `Bearer ${firebaseToken}` },
    }),
  sendVerificationCode: (firebaseToken) =>
    request("/auth/verification/send", {
      method: "POST",
      headers: { Authorization: `Bearer ${firebaseToken}` },
    }),
  confirmVerificationCode: (firebaseToken, code) =>
    request("/auth/verification/confirm", {
      method: "POST",
      headers: { Authorization: `Bearer ${firebaseToken}` },
      body: JSON.stringify({ code }),
    }),
};
