export function greeting(name, language) {
  const normalizedName = typeof name === "string" ? name.trim() : "";

  if (language === "es") {
    const subject = normalizedName || "mundo";
    return `Hola, ${subject}!`;
  }

  const subject = normalizedName || "world";
  return `Hello, ${subject}!`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(greeting(process.argv[2], process.argv[3]));
}
