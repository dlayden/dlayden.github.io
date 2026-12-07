<script>
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".callout-collapse .callout-title-container").forEach((title) => {
    title.setAttribute("aria-label", `${title.textContent.trim()}. Click to expand or collapse.`);
  });
});
</script>

