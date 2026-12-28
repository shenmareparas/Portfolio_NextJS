let globalIsKeyboardNav = false;

export function trackKeyboardNavigation() {
  let lastGlobalScreenX = -1;
  let lastGlobalScreenY = -1;

  const onKeyDown = (e: KeyboardEvent) => {
    if (
      e.key === "Tab" ||
      e.key.startsWith("Arrow") ||
      e.key === "Enter" ||
      ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")
    ) {
      globalIsKeyboardNav = true;
    }
  };

  const onMouseMove = (e: MouseEvent) => {
    // Only genuine physical displacement (>3px screen coords) deactivates keyboard mode
    if (
      lastGlobalScreenX !== -1 &&
      (Math.abs(e.screenX - lastGlobalScreenX) > 3 ||
        Math.abs(e.screenY - lastGlobalScreenY) > 3)
    ) {
      globalIsKeyboardNav = false;
    }
    lastGlobalScreenX = e.screenX;
    lastGlobalScreenY = e.screenY;
  };
  window.addEventListener("keydown", onKeyDown, true);
  window.addEventListener("mousemove", onMouseMove);
  return () => {
    window.removeEventListener("keydown", onKeyDown, true);
    window.removeEventListener("mousemove", onMouseMove);
  };
}

export function setGlobalKeyboardNav(value: boolean) {
  globalIsKeyboardNav = value;
}

export function getGlobalKeyboardNav() {
  return globalIsKeyboardNav;
}
