const resumeBtn = document.getElementById("resumeBtn")
resumeBtn.addEventListener("click", () => {
    const link = document.createElement("a")

    link.href = "files/RESUME.pdf"
    link.download = "RESUME.pdf"

    link.click()
});