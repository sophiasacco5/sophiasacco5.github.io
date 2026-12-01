document.addEventListener("DOMContentLoaded", function () {
    const recipeSearchForm = document.getElementById("recipe-search-form");
    const recipeNumber = document.getElementById("recipe-number");
    const searchMessage = document.getElementById("search-message");

    if (recipeSearchForm) {
        recipeSearchForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (recipeNumber.value === "1") {
                window.location.href = "recipe1.html";
            }

            else if (recipeNumber.value === "2") {
                window.location.href = "recipe2.html";
            }

            else {
                searchMessage.innerText =
                    "Please enter 1 for Mac and Cheese or 2 for Spaghetti and Meatballs.";
            }
        });
    }

    const checklistItems = document.querySelectorAll(
        ".checklist input[type='checkbox']"
    );

    checklistItems.forEach(function (checkbox, index) {
        const savedStatus = localStorage.getItem(
            "mac-and-cheese-step-" + index
        );

        if (savedStatus === "true") {
            checkbox.checked = true;
            checkbox.parentElement.classList.add("completed-step");
        }

        checkbox.addEventListener("change", function () {
            localStorage.setItem(
                "mac-and-cheese-step-" + index,
                checkbox.checked
            );

            checkbox.parentElement.classList.toggle(
                "completed-step",
                checkbox.checked
            );
        });
    });
});