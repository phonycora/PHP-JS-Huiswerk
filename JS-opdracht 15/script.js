const closed = document.querySelector(".closed");
const opened = document.querySelector(".open");

function openFace() {
    if (closed.classList.contains("closed")) {
        closed.classList.add("active");
        opened.classList.remove("active");
    }
}

function closedFace() {
    if (opened.classList.contains("open")) {
        opened.classList.add("active");
        closed.classList.remove("active");
    }
}
