const app = require("./app");
const clock = require("./utils/clock");

const PORT = 3000;

// npm run start:open / start:closed pasan la hora con --now=...
const argumento = process.argv.find((a) => a.startsWith("--now="));
if (argumento) {
  const iso = argumento.slice("--now=".length);
  clock.setFixedNow(iso);
  console.log(`Reloj fijado en ${iso}`);
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
