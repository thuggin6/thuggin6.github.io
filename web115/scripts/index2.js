document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".page-section");
  const baseTitle = "Teresa Huggins's Theoretical Hummingbird ★ WEB115";

  // Updates document.title to match whichever .page-section currently has .active
  function updateTitleFromActive() {
    const activeSection = document.querySelector(".page-section.active");
    if (!activeSection) return;

    const heading = activeSection.querySelector("h2");
    const pageName = heading ? heading.textContent.trim() : "";
    document.title = pageName ? `${baseTitle} ★ ${pageName}` : baseTitle;
  }

  function showSection(targetId) {
    const cleanId = targetId.replace("#", "");
    const targetSection = document.getElementById(cleanId);

    if (targetSection && targetSection.classList.contains("page-section")) {
      sections.forEach((sec) => sec.classList.remove("active"));
      targetSection.classList.add("active");

      // Save the active section ID so Reload stays on this section
      sessionStorage.setItem("activeSectionId", cleanId);
      updateTitleFromActive();
    }
  }

  // Listen for clicks inside the dynamically included header and page links
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href") || "";
    const dataTarget = link.getAttribute("data-target");

    // 1. Clicking "Home2" or the header logo resets back to #home-section
    if (href === "index2.html") {
      sessionStorage.removeItem("activeSectionId");
      return; // Let the browser reload index2.html cleanly on Home2
    }

    // 2. Ignore dropdown parent toggles (#home and #fizzbuzz)
    if (href === "#home" || href === "#fizzbuzz") {
      event.preventDefault();
      return;
    }

    // 3. Switch section using data-target or internal #section hash
    const targetId = dataTarget || (href.startsWith("#") && href.length > 1 ? href.slice(1) : null);
    if (targetId && document.getElementById(targetId)) {
      event.preventDefault();
      showSection(targetId);
      history.pushState(null, "", `#${targetId}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // Handle browser Back/Forward buttons
  window.addEventListener("hashchange", () => {
    const hashId = window.location.hash.replace("#", "");
    if (hashId) {
      showSection(hashId);
    }
  });

  // On page load / reload: check URL hash first, then sessionStorage, otherwise default active
  const initialId =
    window.location.hash.replace("#", "") ||
    sessionStorage.getItem("activeSectionId");

  if (initialId && document.getElementById(initialId)) {
    showSection(initialId);
  } else {
    updateTitleFromActive();
  }
});



