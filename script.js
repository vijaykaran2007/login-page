
(() => {
  const $ = (id) => document.getElementById(id);

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let mode = "signin";

  // LAMP ON / OFF
  const toggleLamp = () => {
    const lit = document.body.dataset.lit !== "true";

    document.body.dataset.lit = String(lit);

    $("litBtn").textContent = lit ? "Lamp: On" : "Lamp: Off";
    $("litBtn").setAttribute("aria-pressed", String(lit));
  };

  $("litBtn").addEventListener("click", toggleLamp);

  $("cordBtn").addEventListener("click", toggleLamp);

  $("cordBtn").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleLamp();
    }
  });

  // ERROR HANDLING
  const setErr = (field, error, message) => {
    $(field).classList.toggle("bad", Boolean(message));
    $(error).textContent = message;
  };

  // SIGN IN / SIGN UP MODE
  const setMode = (next) => {
    mode = next;

    const isIn = next === "signin";

    $("tabIn").classList.toggle("active", isIn);
    $("tabUp").classList.toggle("active", !isIn);

    $("tabIn").setAttribute("aria-selected", String(isIn));
    $("tabUp").setAttribute("aria-selected", String(!isIn));

    $("nameField").hidden = isIn;

    $("title").textContent = isIn
      ? "Welcome back"
      : "Create account";

    $("sub").textContent = isIn
      ? "Enter your credentials to enter the studio."
      : "Register your studio access credentials.";

    $("submitBtn").textContent = isIn
      ? "Sign In"
      : "Create Account";

    $("passIn").autocomplete = isIn
      ? "current-password"
      : "new-password";

    $("status").hidden = true;

    setErr("nameIn", "nameErr", "");
    setErr("emailIn", "emailErr", "");
    setErr("passIn", "passErr", "");

    $("authForm").reset();

    $("passIn").type = "password";
    $("eyeBtn").setAttribute("aria-pressed", "false");
    $("eyeBtn").setAttribute("aria-label", "Show password");
  };

  $("tabIn").addEventListener("click", () => {
    setMode("signin");
  });

  $("tabUp").addEventListener("click", () => {
    setMode("signup");
  });

  // SHOW / HIDE PASSWORD
  $("eyeBtn").addEventListener("click", () => {
    const show = $("passIn").type === "password";

    $("passIn").type = show ? "text" : "password";

    $("eyeBtn").setAttribute("aria-pressed", String(show));

    $("eyeBtn").setAttribute(
      "aria-label",
      show ? "Hide password" : "Show password"
    );
  });

  // CLEAR ERRORS WHILE TYPING
  [
    ["nameIn", "nameField", "nameErr"],
    ["emailIn", "emailField", "emailErr"],
    ["passIn", "passField", "passErr"]
  ].forEach(([input, field, error]) => {
    $(input).addEventListener("input", () => {
      setErr(field, error, "");
      $("status").hidden = true;
    });
  });

  // FORM SUBMISSION
  $("authForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const isIn = mode === "signin";

    const name = $("nameIn").value.trim();
    const email = $("emailIn").value.trim();
    const password = $("passIn").value;

    const okName = isIn || name.length >= 2;
    const okEmail = EMAIL_RE.test(email);
    const okPass = password.length >= 8;

    setErr(
      "nameField",
      "nameErr",
      okName ? "" : "Enter your name"
    );

    setErr(
      "emailIn",
      "emailErr",
      okEmail ? "" : "Enter a valid email"
    );

    setErr(
      "passIn",
      "passErr",
      okPass ? "" : "Minimum 8 characters"
    );

    if (!okName || !okEmail || !okPass) {
      $("status").hidden = true;
      return;
    }

    // FRONTEND DEMO ONLY
    $("status").textContent = isIn
      ? "Demo validation successful! Backend authentication is not connected."
      : "Details validated! Account creation backend is not connected.";

    $("status").classList.remove("error");
    $("status").hidden = false;
  });

  // INITIAL STATE
  document.body.dataset.lit = "true";

})();
