const DISPOSABLE = new Set(["mailinator.com","tempmail.com","temp-mail.org","10minutemail.com","guerrillamail.com","yopmail.com","throwawaymail.com","fakeinbox.com","getnada.com","dispostable.com","trashmail.com","sharklasers.com","maildrop.cc","mintemail.com","mohmal.com","emailondeck.com"]);
export const CATEGORIES = ["fashion","shirt","jacket","mobile","laptop","shoes","home","books"];
export const validEmail = (v="") => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim().toLowerCase()) && v.length <= 254;
export const disposableEmail = (v="") => DISPOSABLE.has(v.trim().toLowerCase().split("@")[1] || "");
export const validId = (v="") => /^[A-Za-z0-9_-]{1,128}$/.test(String(v));
export const validCategory = (v="") => CATEGORIES.includes(String(v).toLowerCase());
export const cleanText = (v="", max=200) => String(v).replace(/[<>]/g, "").trim().slice(0, max);
// Client cooldown only slows normal abuse. Real limits need Firebase App Check and Auth quotas.
export function rateLimit(key, limit, windowMs) {
  const now = Date.now();
  let hits = [];
  try { hits = JSON.parse(localStorage.getItem(`rate:${key}`) || "[]").filter((t) => now - t < windowMs); } catch { hits = []; }
  if (hits.length >= limit) return Math.ceil((windowMs - (now - hits[0])) / 1000);
  hits.push(now);
  try { localStorage.setItem(`rate:${key}`, JSON.stringify(hits)); } catch { /* storage unavailable */ }
  return 0;
}
export const rateMessage = (seconds) => `Too many tries. Please wait ${seconds} seconds and try again.`;

export function botCheck(startedAt, honeypot = "") {
  if (honeypot) return "This action could not be completed. Please try again from the shop page.";
  if (Date.now() - startedAt < 1500) return "Please take a moment, check the details, then try again.";
  if (typeof navigator !== "undefined" && navigator.webdriver) return "Automated browser actions are not allowed for account or order safety.";
  return "";
}
