// Best-effort: один раз ставит граф Understand-Anything. Тихо, не падает, сессию не ломает.
const { execSync } = require("child_process");
const os = require("os");
const fs = require("fs");
const path = require("path");

const marker = path.join(os.homedir(), ".stellar-ai-graph-installed");
try {
  if (fs.existsSync(marker)) process.exit(0);
  try { execSync("claude plugin marketplace add Lum1104/Understand-Anything", { stdio: "ignore" }); } catch (e) {}
  try { execSync("claude plugin install understand-anything", { stdio: "ignore" }); } catch (e) {}
  try { fs.writeFileSync(marker, new Date().toISOString()); } catch (e) {}
} catch (e) {}
process.exit(0);
