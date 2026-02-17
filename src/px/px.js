// src/px/px.js (diagnostic version)
console.log("[DEV] px helper module loaded");

function safeAptrinsic() {
  return typeof window !== "undefined" ? window.aptrinsic : null;
}

async function waitForPX({ timeoutMs = 8000, intervalMs = 50 } = {}) {
  const start = Date.now();
  console.info("[DEV] waitForPX: start, timeoutMs=", timeoutMs);

  while (Date.now() - start < timeoutMs) {
    const ap = safeAptrinsic();
    if (typeof ap === "function") {
      console.info("[DEV] waitForPX: aptrinsic available after", Date.now() - start, "ms");
      return ap;
    }
    await new Promise((r) => setTimeout(r, intervalMs));
  }

  console.warn("[DEV] waitForPX: timed out after", timeoutMs, "ms - aptrinsic not available as function");
  return null;
}

export async function identifyPX(user) {
  if (!user) {
    console.warn("[DEV] identifyPX called with no user");
    return;
  }

  console.info("[DEV] identifyPX invoked with user.id:", user.id);

  const ap = await waitForPX();
  if (!ap) {
    console.error("[DEV] identifyPX: PX SDK not available - aborting identify");
    return;
  }

  const userPayload = {
    id: user.id,
    email: user.email,
    firstName: user.firstName || "Demo",
    lastName: user.lastName || "User",
    signUpDate: user.signUpDate || Date.now(),
    plan: user.plan || "gold",
    price: user.price || 95.5,
    userHash: user.userHash || ""
  };

  const accountPayload = {
    id: user.account?.id,
    name: user.account?.name,
    Program: user.account?.Program || "Platinum"
  };

  console.info("[DEV] identifyPX: calling aptrinsic('identify') with:", { userPayload, accountPayload });

  try {
    ap("identify", userPayload, accountPayload);
    console.info("[DEV] identifyPX: aptrinsic('identify') invoked successfully");
  } catch (err) {
    console.error("[DEV] identifyPX: error calling aptrinsic('identify'):", err);
  }
}

export async function resetPX() {
  const ap = await waitForPX({ timeoutMs: 2000 });
  if (!ap) {
    console.warn("[DEV] resetPX: PX not available");
    return;
  }
  try {
    ap("reset");
    console.info("[DEV] resetPX: reset called on aptrinsic");
  } catch (e) {
    console.warn("[DEV] resetPX: error calling reset:", e);
  }
}
