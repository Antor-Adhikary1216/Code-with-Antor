const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactMessage(input) {
  const errors = [];

  if (!input.name || input.name.length < 2 || input.name.length > 80) {
    errors.push("Name must be between 2 and 80 characters.");
  }

  if (!emailPattern.test(input.email || "")) {
    errors.push("Please enter a valid email address.");
  }

  if (
    !input.subject ||
    input.subject.length < 3 ||
    input.subject.length > 120
  ) {
    errors.push("Subject must be between 3 and 120 characters.");
  }

  if (
    !input.message ||
    input.message.length < 20 ||
    input.message.length > 2000
  ) {
    errors.push("Message must be between 20 and 2000 characters.");
  }

  return errors;
}
