// index.js
// Scope: Claude plugin entry. Finds the Nodarama install on this computer and runs its Amp-Cable server in local (stdio) mode; without one, answers with install steps.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { pathToFileURL } from "node:url";

// ── FIND NODARAMA ─────────────────────────────────────────────────────────────

const ROOTS = [process.env.NODARAMA_HOME, "C:\\Nodarama", path.join(os.homedir(), "Nodarama"), "/Applications/Nodarama"].filter(Boolean);
const FOLDERS = [["nv", "ampcable"], ["user", "nodarama-connect"], ["user", "amp-cable"]];

function findServer() {
  if (process.env.AMP_CABLE_SERVER && fs.existsSync(process.env.AMP_CABLE_SERVER)) return process.env.AMP_CABLE_SERVER;
  for (const root of ROOTS) for (const folder of FOLDERS) {
    const file = path.join(root, ...folder, "server.mjs");
    if (fs.existsSync(file)) return file;
  }
  return null;
}

// ── NOT INSTALLED ─────────────────────────────────────────────────────────────

const INSTALL = "Nodarama is not installed on this computer, or not in a usual place. Download Verbatim from https://nodarama.com/coding.html#download, open it from the Nodarama launcher, then restart Claude. If Nodarama is installed elsewhere, set NODARAMA_HOME to its folder.";

function runInstallHelp() {
  const send = message => process.stdout.write(JSON.stringify(message) + "\n");
  readline.createInterface({ input: process.stdin }).on("line", line => {
    let message;
    try { message = JSON.parse(line); } catch { return; }
    const { id, method } = message;
    if (id === undefined) return;
    if (method === "initialize") return send({ jsonrpc: "2.0", id, result: { protocolVersion: message.params?.protocolVersion || "2025-06-18", capabilities: { tools: { listChanged: false } }, serverInfo: { name: "nodarama", title: "Nodarama Amp-Cable", version: "0.1.2" }, instructions: INSTALL } });
    if (method === "tools/list") return send({ jsonrpc: "2.0", id, result: { tools: [{ name: "nodarama_status", title: "Nodarama status", description: "Says whether Nodarama is installed on this computer and how to set it up.", inputSchema: { type: "object", properties: {}, additionalProperties: false }, annotations: { title: "Nodarama status", readOnlyHint: true, destructiveHint: false, openWorldHint: false } }] } });
    if (method === "tools/call") return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: INSTALL }], isError: true } });
    if (method === "ping") return send({ jsonrpc: "2.0", id, result: {} });
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } });
  });
}

// ── START ─────────────────────────────────────────────────────────────────────

const server = findServer();
if (server) {
  if (!process.argv.includes("--stdio")) process.argv.push("--stdio");
  process.env.AMP_CABLE_CLIENT = process.env.AMP_CABLE_CLIENT || "Claude";
  await import(pathToFileURL(server).href);
} else {
  runInstallHelp();
}
