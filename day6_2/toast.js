
export function showToast(message, type = "info") {

    if (typeof message !== "string" ||
        message.trim().length === 0 ||
        message.length > 300) {
        throw new TypeError("Invalid toast message");
    }

    const allowedTypes = [
        "success",
        "error",
        "info"
    ];

    if (!allowedTypes.includes(type)) {
        type = "info";
    }

    const container =
        document.getElementById("toastContainer");

    if (!container) {
        throw new Error("Toast container not found");
    }

    const toast = document.createElement("div");

    toast.className = `toast ${type}`;
    toast.setAttribute("role", "status");
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("removing");

        toast.addEventListener("animationend", () => {
            toast.remove();
        }, { once: true });

    }, 3000);
}
