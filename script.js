const copyButtons = document.querySelectorAll("[data-copy]");

for (const button of copyButtons) {
  const original = button.textContent.trim();

  button.addEventListener("click", async () => {
    const value = button.dataset.copy || "";

    try {
      await navigator.clipboard.writeText(value);
      button.textContent = "copied";
      window.setTimeout(() => {
        button.textContent = original;
      }, 900);
    } catch {
      button.textContent = "copy failed";
      window.setTimeout(() => {
        button.textContent = original;
      }, 900);
    }
  });
}
