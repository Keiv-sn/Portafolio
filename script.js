
const previewBtns = document.querySelectorAll(".preview-btn");

const videoModal = document.getElementById("videoModal");
const closeVideo = document.getElementById("closeVideo");
const projectVideo = document.getElementById("projectVideo");

previewBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
        event.preventDefault();

        const videoSrc = btn.dataset.video;

        projectVideo.src = videoSrc;

        videoModal.classList.add("active");
        projectVideo.play();
    });
});

closeVideo.addEventListener("click", () => {
    videoModal.classList.remove("active");

    projectVideo.pause();
    projectVideo.currentTime = 0;
    projectVideo.src = "";
});