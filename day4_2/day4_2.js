
const tabs = Array.from(
  document.querySelectorAll('[role="tab"]')
);

const panels = Array.from(
  document.querySelectorAll('[role="tabpanel"]')
);

function activateTab(selectedTab, moveFocus = true) {
  tabs.forEach((tab) => {
    const isSelected = tab === selectedTab;

    tab.setAttribute(
      "aria-selected",
      String(isSelected)
    );

    tab.tabIndex = isSelected ? 0 : -1;

    const panel = document.getElementById(
      tab.getAttribute("aria-controls")
    );

    panel.hidden = !isSelected;
  });

  if (moveFocus) {
    selectedTab.focus();
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    activateTab(tab, false);
  });

  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;

      case "ArrowLeft":
        nextIndex =
          (index - 1 + tabs.length) % tabs.length;
        break;

      case "Home":
        nextIndex = 0;
        break;

      case "End":
        nextIndex = tabs.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();
    activateTab(tabs[nextIndex]);
  });
});
