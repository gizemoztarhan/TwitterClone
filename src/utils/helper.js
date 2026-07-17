export const getUserName = (name = "") =>
  "@" + name.trim().toLowerCase().replaceAll(" ", "_");