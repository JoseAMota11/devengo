import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const nextBin = fileURLToPath(
  new URL("../node_modules/next/dist/bin/next", import.meta.url)
);

const child = spawn(process.execPath, [nextBin, ...process.argv.slice(2)], {
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_TELEMETRY_DISABLED: "1",
  },
});

const signals =
  process.platform === "win32"
    ? ["SIGINT", "SIGTERM"]
    : ["SIGINT", "SIGTERM", "SIGHUP"];

const handlers = new Map();

for (const signal of signals) {
  const handler = () => {
    if (child.exitCode === null && child.signalCode === null) {
      try {
        child.kill(process.platform === "win32" ? undefined : signal);
      } catch {
        // Child process already exited
      }
    }
  };
  handlers.set(signal, handler);
  process.on(signal, handler);
}

function cleanupListeners() {
  for (const [signal, handler] of handlers) {
    process.off(signal, handler);
  }
}

child.on("error", (error) => {
  cleanupListeners();
  console.error(error);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  cleanupListeners();
  if (signal) {
    if (process.platform !== "win32") {
      process.kill(process.pid, signal);
      return;
    }
    process.exit(1);
  }
  process.exit(code ?? 1);
});
