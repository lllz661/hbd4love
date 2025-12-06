
function showScreen(id) {
    const screens = document.querySelectorAll(".screen");
    screens.forEach((s) => s.classList.remove("active"));
  
    const target = document.getElementById(id);
    if (target) {
      target.classList.add("active");
    }
  }
  