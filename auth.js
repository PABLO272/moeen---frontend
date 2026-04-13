(function () {
  const CURRENT_USER_KEY = "moeen_current_user";

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
    } catch {
      return null;
    }
  }

  function clearSession() {
    localStorage.removeItem(CURRENT_USER_KEY);
  }

  function guard(options = {}) {
    const { role = null, redirect = "index.html" } = options;
    const user = getCurrentUser();

    if (!user) {
      window.location.replace(redirect);
      return;
    }

    if (role && user.role !== role) {
      window.location.replace(redirect);
    }
  }

  function wireLogout(selector = ".logout") {
    const links = document.querySelectorAll(selector);
    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        clearSession();
        const target = link.getAttribute("href") || "index.html";
        window.location.href = target;
      });
    });
  }

  window.MoeenAuth = {
    getCurrentUser,
    clearSession,
    guard,
    wireLogout
  };
})();
