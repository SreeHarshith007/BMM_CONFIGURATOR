// BMM Configurator

document.addEventListener("DOMContentLoaded", () => {

    // Sidebar buttons hover active effect

    const filterButtons = document.querySelectorAll(
        ".grid-buttons button, .m-button"
    );

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active-filter");
            });

            button.classList.add("active-filter");

        });

    });

    // Reset Button

    const resetBtn = document.querySelector(".reset");

    if (resetBtn) {

        resetBtn.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active-filter");
            });

            alert("Filters reset");

        });

    }

    // Sort Dropdown Placeholder

    const sortBox = document.querySelector(".sort-box");

    if (sortBox) {

        sortBox.addEventListener("change", () => {

            console.log(
                "Selected Sort:",
                sortBox.value
            );

        });

    }

    console.log("BMM Configurator Loaded");

});