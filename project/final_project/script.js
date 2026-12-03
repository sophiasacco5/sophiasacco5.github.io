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
        }

        checkbox.addEventListener("change", function () {
            localStorage.setItem(storageKey, checkbox.checked);

            if (!checkbox.checked) {
                checklistItems.forEach(function (laterCheckbox, laterIndex) {
                    if (laterIndex > index) {
                        laterCheckbox.checked = false;

                        localStorage.setItem(
                            pageName + "-step-" + laterIndex,
                            false
                        );
                    }
                });
            }

            updateChecklist();
        });
    });

    function updateChecklist() {
        let previousStepCompleted = true;

        checklistItems.forEach(function (checkbox, index) {
            const label = checkbox.parentElement;

            checkbox.disabled = !previousStepCompleted;

            if (checkbox.disabled && checkbox.checked) {
                checkbox.checked = false;

                localStorage.setItem(
                    pageName + "-step-" + index,
                    false
                );
            }

            label.classList.toggle("completed-step", checkbox.checked);
            label.classList.toggle("locked-step", checkbox.disabled);

            previousStepCompleted = checkbox.checked;
        });
    }

    updateChecklist();
});