export const checkPassword = (password: string) => [
  { label: "At least 5 characters", met: Array.from(password).length >= 5 },
  { label: "One uppercase letter", met: /\p{Lu}/u.test(password) },
  { label: "One lowercase letter", met: /\p{Ll}/u.test(password) },
  { label: "One number", met: /\p{Nd}/u.test(password) },
  { label: "One symbol (e.g. !@#)", met: /[\p{P}\p{S}]/u.test(password) },
];
