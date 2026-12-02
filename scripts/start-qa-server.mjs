import { spawn } from "node:child_process";

// Keep the payment QA server distinct from the meeting demo (port 3101) and
// from any production process. The QA credentials remain in ignored .env.qa.
const child = spawn(process.execPath, ["--env-file=.env.qa", "hostinger-server.mjs"], {
  env: { ...process.env, PORT: "3100" },
  stdio: "inherit",
});

child.on("exit", (code, signal) => process.exit(code ?? (signal ? 1 : 0)));

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => child.kill(signal));
}
