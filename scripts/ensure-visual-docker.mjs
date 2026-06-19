import { existsSync } from "node:fs";

const errors = [];

if (!existsSync("/.dockerenv")) {
  errors.push("Le test visuel doit etre lance dans le conteneur Docker Compose `visual`.");
}

if (process.env.PLAYWRIGHT_BASE_URL !== "http://preview:8080") {
  errors.push("PLAYWRIGHT_BASE_URL doit pointer vers `http://preview:8080`.");
}

if (!process.env.VISUAL_REPORT_DIR?.includes("history-test/horodate-")) {
  errors.push("VISUAL_REPORT_DIR doit pointer vers un dossier labo horodate.");
}

if (errors.length > 0) {
  console.error(["Audit visuel refuse hors cadre Docker.", ...errors, "Commande attendue : docker compose run --rm visual"].join("\n"));
  process.exit(1);
}
