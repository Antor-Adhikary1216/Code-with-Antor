import ContactMessage from "../models/ContactMessage.js";
import { sanitizeFields } from "../utils/sanitizeInput.js";

export async function createContactMessage(request, response) {
  const cleanMessage = sanitizeFields(request.body, [
    "name",
    "email",
    "subject",
    "message",
  ]);

  await ContactMessage.create(cleanMessage);

  response.status(201).json({
    message: "Thanks! Your message has been received.",
  });
}
