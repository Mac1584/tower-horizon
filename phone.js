(() => {
  "use strict";

  const phone = matchMedia("(max-width: 680px), (display-mode: standalone) and (max-width: 1024px)");
  const standalone = matchMedia("(display-mode: standalone)");
  const root = document.documentElement;
  const links = document.querySelectorAll(".phone-nav a");
  const views = {
    "#calculator": ["horizon", "inputsTitle"],
    "#terrain": ["terrain", "terrainTitle"],
    "#rf": ["rf", "rfTitle"],
    "#method": ["reference", "methodTitle"],
    "#sources": ["reference", "sourcesTitle"]
  };

  function updateView(focusHeading = false) {
    if (!phone.matches) {
      delete root.dataset.phoneView;
      return;
    }
    const defaultView = standalone.matches || navigator.standalone ? views["#rf"] : views["#calculator"];
    const [view, heading] = Object.hasOwn(views, location.hash) ? views[location.hash] : defaultView;
    root.dataset.phoneView = view;
    for (const link of links) {
      if (views[link.hash][0] === view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    if (view === "terrain") {
      window.TowerHorizonData?.getMap()?.invalidateSize({ pan: false });
    }
    if (focusHeading) {
      document.getElementById(heading).focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  window.addEventListener("hashchange", () => updateView(true));
  phone.addEventListener("change", () => updateView());
  updateView();


  const mode = document.getElementById("rfDistanceMode");
  const rf = document.getElementById("rf");
  const buttons = document.querySelectorAll("[data-rf-mode]");
  function updateMode() {
    rf.dataset.distanceSource = mode.value;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.rfMode === mode.value));
    }
  }
  for (const button of buttons) {
    button.addEventListener("click", () => {
      mode.value = button.dataset.rfMode;
      mode.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }
  window.addEventListener("towerRFUpdated", updateMode);
  updateMode();
})();
