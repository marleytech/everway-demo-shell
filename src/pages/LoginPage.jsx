// src/pages/LoginPage.jsx
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { setDemoUser, clearDemoUser } from "../auth/demoAuth";
import { resetPX, identifyPX } from "../px/px";

console.log("[DEV] LoginPage module loaded"); // runs on module import

const ROLES = ["Admin", "Teacher", "Student", "Power User", "Standard User"];

export default function LoginPage() {
  console.log("[DEV] LoginPage render"); // runs on each render

  useEffect(() => {
  // If we’re on the login screen, we should NOT have any active identified user.
  clearDemoUser();
  sessionStorage.removeItem("px_last_identified");
  resetPX().catch(() => {});
}, []);


  const nav = useNavigate();
  const loc = useLocation();

  const from = useMemo(() => loc.state?.from || "/spaces", [loc.state]);

  const [email, setEmail] = useState("");
  const [accountName, setAccountName] = useState("o");
  const [accountId, setAccountId] = useState("");
  const [role, setRole] = useState("");

  function slugify(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

async function onSubmit(e) {
  e.preventDefault();
  console.log("[DEV] LoginPage onSubmit called");

  const acctId =
    accountId?.trim() ? accountId.trim() : slugify(accountName);

  const user = {
    id: email.trim().toLowerCase(),
    email: email.trim().toLowerCase(),
    firstName: "Demo",
    lastName: "User",
    signUpDate: Date.now(),
    plan: "gold",
    price: 95.5,
    userHash: "",
    role: role,
    account: {
      id: acctId || "demo-account",
      name: accountName.trim() || "Demo Account",
      Program: "Platinum",
    },
  };

  console.log("[DEV] Built user object:", user);

  try {
    // 🔥 VERY IMPORTANT: reset any previous PX session first
    await resetPX().catch(() => {});
    console.log("[DEV] PX reset complete");

    // Clear any previous guard
    sessionStorage.removeItem("px_last_identified");

    // Persist user locally
    setDemoUser(user);

    // Identify immediately
    await identifyPX(user);
    console.log("[DEV] identifyPX completed");

    // Mark this user as identified this session
    sessionStorage.setItem("px_last_identified", user.id);

  } catch (err) {
    console.error("[DEV] Error during login identify flow:", err);
  }

  // Navigate AFTER identify
  nav(from, { replace: true });
}


  /* ... rest of component (JSX) unchanged ... */


  return (
    <div className="container" style={{ maxWidth: 520, paddingTop: 60 }}>
      <div className="page-card">
        <div className="page-header">
          <span className="fw-semibold text-dark">Demo Login</span>
          <span className="ms-2 text-muted">(PX-ready)</span>
        </div>

        <div className="p-4">
          <form onSubmit={onSubmit} data-px-id="login-form">
            <div className="mb-3">
              <label className="form-label">Email (User ID)</label>
              <input
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@customer.com"
                required
                data-px-id="login-email"
              />
              <div className="form-text">
                This becomes the stable user identifier for PX.
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Account Name</label>
              <input
                className="form-control"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="Customer Account"
                required
                data-px-id="login-account-name"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Account ID (optional)</label>
              <input
                className="form-control"
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                placeholder="customer-account-id"
                data-px-id="login-account-id"
              />
              <div className="form-text">
                If blank, we’ll auto-generate one from the account name.
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label">Role</label>
              <select
                className="form-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                data-px-id="login-role"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <button className="btn btn-primary w-100" data-px-id="login-submit">
              Enter Demo App
            </button>
          </form>

          <div className="text-muted mt-3" style={{ fontSize: 13 }}>
            Tip: create multiple “personas” by changing Role + Account, then use PX
            segments to target experiences.
          </div>
        </div>
      </div>
    </div>
  );
}
