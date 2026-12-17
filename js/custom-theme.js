(function () {
  function initFilters() {
    const tabs = document.querySelector(".lab .tabs");
    if (!tabs || tabs.dataset.bound) return;
    const posts = document.querySelectorAll(".lab .feed article");
    tabs.dataset.bound = "true";
    tabs.hidden = false;
    tabs.addEventListener("click", event => {
      const chosen = event.target.closest("button[data-filter]");
      if (!chosen) return;
      const filter = chosen.dataset.filter;
      tabs.querySelectorAll("button").forEach(button => {
        button.setAttribute("aria-pressed", String(button === chosen));
      });
      let count = 0;
      for (const post of posts) {
        post.hidden = filter !== "all" && post.dataset.type !== filter;
        if (!post.hidden) count++;
      }
      document.querySelector(".lab .empty").hidden = count > 0;
    });
  }

  document.addEventListener("pjax:complete", initFilters);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFilters, { once: true });
  } else {
    initFilters();
  }
})();
