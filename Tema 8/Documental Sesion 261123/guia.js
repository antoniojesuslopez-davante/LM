document.querySelectorAll("[data-copy]").forEach(button => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.closest("details").querySelector("code").textContent);
      button.textContent = "Copiado";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(button.closest("details").querySelector("code"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Seleccionado. Pulsa Ctrl+C";
    }
  });
});