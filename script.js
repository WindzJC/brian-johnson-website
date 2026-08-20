const BOOK_TRAILER_URL = "";

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const menuButton = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-navigation]");
  let scrollPosition = 0;

  const menuLinks = navigation ? [...navigation.querySelectorAll("a")] : [];

  function setMenu(open, returnFocus = false) {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", String(open));
    navigation.dataset.open = String(open);
    body.classList.toggle("menu-open", open);

    if (open) {
      scrollPosition = window.scrollY;
      body.style.top = `-${scrollPosition}px`;
      menuLinks[0]?.focus();
    } else {
      body.style.top = "";
      window.scrollTo(0, scrollPosition);
      if (returnFocus) menuButton.focus();
    }
  }

  menuButton?.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true", true);
  });

  navigation?.addEventListener("click", (event) => {
    if (event.target.closest("a") && menuButton?.getAttribute("aria-expanded") === "true") {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
      setMenu(false, true);
    }

    if (event.key === "Tab" && menuButton?.getAttribute("aria-expanded") === "true" && navigation) {
      const focusable = [menuButton, ...menuLinks];
      const first = focusable[0];
      const firstLink = menuLinks[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (event.shiftKey && document.activeElement === firstLink) {
        event.preventDefault();
        first.focus();
      } else if (!event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        firstLink?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  document.querySelectorAll("[data-trailer]").forEach((trailer) => {
    const frame = trailer.querySelector("[data-trailer-frame]");
    if (!frame || !BOOK_TRAILER_URL) return;

    const url = BOOK_TRAILER_URL.trim();
    let media;
    if (/youtube\.com|youtu\.be|vimeo\.com/.test(url)) {
      media = document.createElement("iframe");
      media.title = "Gold Is Where It Finds You book trailer";
      media.src = url;
      media.allow = "fullscreen; picture-in-picture";
      media.setAttribute("allowfullscreen", "");
    } else {
      media = document.createElement("video");
      media.controls = true;
      media.preload = "metadata";
      media.src = url;
      media.setAttribute("aria-label", "Gold Is Where It Finds You book trailer");
    }
    frame.replaceChildren(media);
    trailer.dataset.state = "live";
  });

  document.querySelectorAll("[data-copy-email]").forEach((button) => {
    const initialLabel = button.textContent;
    button.addEventListener("click", async () => {
      const feedback = button.closest(".copy-email")?.querySelector("[data-copy-feedback]");
      try {
        await navigator.clipboard.writeText("yukon22@icloud.com");
        button.textContent = "EMAIL COPIED";
        if (feedback) feedback.textContent = "Email address copied to clipboard.";
      } catch {
        if (feedback) feedback.textContent = "Copy unavailable. Email Brian at yukon22@icloud.com.";
      }
      window.setTimeout(() => {
        button.textContent = initialLabel;
        if (feedback) feedback.textContent = "";
      }, 8000);
    });
  });

  document.querySelectorAll("[data-year]").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
});
