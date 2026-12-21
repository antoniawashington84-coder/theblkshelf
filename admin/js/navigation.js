async function loadMateMasieShell(activePage = "") {
  const sidebarTarget = document.getElementById("mateMasieSidebar");
  const topbarTarget = document.getElementById("mateMasieTopbar");

  if (sidebarTarget) {
    const sidebar = await fetch("includes/sidebar.html");
    sidebarTarget.innerHTML = await sidebar.text();
  }

  const books = sidebarTarget?.querySelector('a[href$="review-book.html"]');
  if (books && !sidebarTarget.querySelector('a[href$="review-reports.html"]')) {
    const link = document.createElement("a");
    link.href = "review-reports.html";
    link.className = books.className;
    link.dataset.page = "review-reports";
    link.textContent = "Reported Reviews";
    if (books.parentElement.matches("li")) {
      const item = document.createElement("li");
      item.append(link);
      books.parentElement.after(item);
    } else books.after(link);
  }

  if (topbarTarget) {
    const topbar = await fetch("includes/topbar.html");
    topbarTarget.innerHTML = await topbar.text();
  }

  document.querySelectorAll("[data-page]").forEach(link => {
    if (link.dataset.page === activePage) {
      link.classList.add("active");
    }
  });

  const signOutButton = document.getElementById("signOutButton");
  if (signOutButton) {
    signOutButton.addEventListener("click", signOutAdmin);
  }
}

function setTopbarUser(user, profile) {
  const greeting = document.getElementById("topbarGreeting");
  const email = document.getElementById("topbarEmail");

  const displayName = profile?.full_name || user?.email || "Steward";

  if (greeting) {
    greeting.textContent = `Welcome back, ${displayName}.`;
  }

  if (email) {
    email.textContent = user?.email || "";
  }
}