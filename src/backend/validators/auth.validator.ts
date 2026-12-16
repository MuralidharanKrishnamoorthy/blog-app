import { truncates } from "bcryptjs";
import { checkPassword } from "../../shared/password";

export const validateCredentials = (body: unknown) => {
  if (!body || typeof body !== "object" || !("email" in body) || !("password" in body)) {
    return null;
  }

  const { email, password } = body;
  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    return null;
  }
  return { email: email.trim(), password };
};

export const validateRegistration = (body: unknown) => {
  const credentials = validateCredentials(body);
  if (!credentials || !body || typeof body !== "object" || !("name" in body)) return null;

  const { email, password } = credentials;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!name || name.length > 255 || email.length > 255 || truncates(password)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;

  if (!checkPassword(password).every((rule) => rule.met)) return null;

  return { name, email, password };
};
