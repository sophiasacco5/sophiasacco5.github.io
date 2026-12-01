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

    const pageName = window.location.pathname.split("/").pop();

    checklistItems.forEach(function (checkbox, index) {
        const storageKey = pageName + "-step-" + index;
        const savedStatus = localStorage.getItem(storageKey);

        if (savedStatus === "true") {
            checkbox.checked = true;
            checkbox.parentElement.classList.add("completed-step");
        }

        checkbox.addEventListener("change", function () {
            localStorage.setItem(storageKey, checkbox.checked);

            checkbox.parentElement.classList.toggle(
                "completed-step",
                checkbox.checked
            );
        });
    });
});