document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll("[data-bs-theme-value]");

  buttons.forEach(button => {
    button.addEventListener("click", function () {
      const theme = this.getAttribute("data-bs-theme-value");
      document.documentElement.setAttribute("data-bs-theme", theme);
      localStorage.setItem("theme", theme);
    });
  });

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-bs-theme", savedTheme);
  }
});