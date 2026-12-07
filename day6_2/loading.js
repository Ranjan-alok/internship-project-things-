
export function showLoading() {

    const container =
        document.getElementById("loadingContainer");

    container.replaceChildren();

    for (let i = 0; i < 6; i++) {

        const skeleton = document.createElement("div");

        skeleton.className = "skeleton";

        container.appendChild(skeleton);
    }
}

export function hideLoading() {

    const container =
        document.getElementById("loadingContainer");

    container.replaceChildren();
}
