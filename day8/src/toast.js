export function showToast(message, type = "info") {
  if (typeof message !== "string" || !message.trim() || message.length > 300) {
    throw new TypeError("Invalid toast message");
  }
  const container = document.getElementById("toastContainer");
  if (!container) throw new Error("Toast container not found");

  const toast = document.createElement("div");
  const safeType = ["success", "error", "info"].includes(type) ? type : "info";
  toast.className = `toast ${safeType}`;
  toast.setAttribute("role", "status");
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("removing");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
    // Fallback for reduced motion or browsers that skip animation events.
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}
