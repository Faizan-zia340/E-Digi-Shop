import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const files = [];
const walk = (dir) => readdirSync(dir).forEach((name) => {
  const path = join(dir, name);
  statSync(path).isDirectory() ? walk(path) : files.push(path);
});
walk("src");
const text = files.map((f) => readFileSync(f, "utf8")).join("\n");
const rules = readFileSync("firestore.rules", "utf8");
const checks = [
  ["no query string concatenation", !/(collection|doc|where)\([^)]*\+/.test(text)],
  ["order userid from auth", text.includes("userid: current.uid")],
  ["role fixed user on signup", text.includes('role: "user"')],
  ["disposable email block", text.includes("disposableEmail")],
  ["email verification sent", text.includes("sendEmailVerification")],
  ["rate limits present", (text.match(/rateLimit\(/g) || []).length >= 6],
  ["rules own order only", rules.includes("resource.data.userid == request.auth.uid")],
  ["rules role cannot self assign", rules.includes("request.resource.data.role == 'user'")],
  ["rules deny rest", rules.includes("allow read, write: if false")],
];
let failed = false;
for (const [name, ok] of checks) { console.log(`${ok ? "PASS" : "FAIL"} ${name}`); failed ||= !ok; }
process.exit(failed ? 1 : 0);
