
/* CONTACT FORM */

/*Selects the necessary HTML elements from the contact form*/
const form = document.querySelector("#contact-form");
const firstName = document.querySelector("#first-name");
const lastName = document.querySelector("#last-name");
const confirmBox = document.querySelector("#confirmation-message");
const message = document.querySelector("#message");
const characterCount = document.querySelector("#character-count");

function showError(input, message) {
    /*Add an "inval" class to the input so that it can be styled with CSS correctly as an error */
    input.classList.add("inval");
    /*Adds an error suffix to the input's id to find the corresponding error message element */
    document.querySelector(`#${input.id}-error`).textContent = message;
    /*Unhides the error message element so that it is visible to the user */
    document.querySelector(`#${input.id}-error`).hidden = false;
}

function clearError(input) {
    /*Removes the "inval" class so that it can be styled with CSS correctly as not an error anymore*/
    input.classList.remove("inval");
    /*Clears the error message text content so that it is not visible to the user anymore*/
    document.querySelector(`#${input.id}-error`).textContent = "";
    /*Hides the error message element so that it is not visible to the user anymore*/
    document.querySelector(`#${input.id}-error`).hidden = true;
}

/*Checks whether the information entered into an input is valid*/
function checkField(input) {
    clearError(input);

    if (input.validity.valueMissing) {
        showError(input, "Please fill out this field.");
        return false;
    }

    if (input.validity.typeMismatch) {
        showError(input, "Enter a valid email address.");
        return false;
    }

    if (input.validity.tooShort) {
        showError(input, "Please write at least 1 character.");
        return false;
    }

    /*Returns true if the input passes all the validity checks*/
    return true;
}


function updateCharacterCount() {
    /*Updates the character count display */
    characterCount.textContent = `${message.value.length} / 500 characters`;
}

/*Checks if the contact form exists on the current page before running the following code*/
if (form) {

    form.addEventListener("submit", event => {
        /*Prevents the default form submission so that the page does not reload*/
        event.preventDefault();

        /*Assumes that all the fields are valid until an invalid field is found*/
        let good = true;

        /*Hides any previous confirmation message before validating the form*/
        confirmBox.hidden = true;

        /*Selects all required fields and checks each field individually*/
        form.querySelectorAll("[required]").forEach(field => {
            /*Changes good to false if any of the required fields are invalid*/
            if (!checkField(field)) good = false;
        });

        /*Checks if any of the fields are invalid*/
        if (!good) {
            /*Moves the user's focus to the first invalid field*/
            form.querySelector(".inval").focus();
            /*Stops the function so that the confirmation message is not displayed*/
            return;
        }

        /*Creates a personalized confirmation message using the first and last name entered by the user*/
        confirmBox.textContent = `Thanks, ${firstName.value} ${lastName.value}! Your form has been submitted successfully. No email has been sent.`;

        /*Unhides the confirmation message so that it is visible to the user*/
        confirmBox.hidden = false;

        /*Resets all the fields in the contact form*/
        form.reset();

        /*Updates the character counter back to zero after the form has been reset*/
        updateCharacterCount();

        /*Moves the user's focus to the confirmation message*/
        confirmBox.focus();
    });

    /*Runs the following function whenever the user changes an input in the contact form*/
    form.addEventListener("input", event => {
        /*Hides the previous confirmation message when the user begins entering new information*/
        confirmBox.hidden = true;

        /*Checks if the input being changed currently contains the inval class*/
        if (event.target.classList.contains("inval")) {
            /*Checks the field again to see if the user has corrected the error*/
            checkField(event.target);
        }
    });

    /*Updates the character counter every time the user types or removes a character from the message field*/
    message.addEventListener("input", updateCharacterCount);
}


/* DARK MODE */

const themeBtn = document.querySelector("#theme-toggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("theme");

if (themeBtn) {

    if (savedTheme === "dark") {
        root.setAttribute("data-bs-theme", "dark");
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed", true);
    }

    themeBtn.addEventListener("click", () => {

        const goDark = root.getAttribute("data-bs-theme") !== "dark";

        root.setAttribute("data-bs-theme", goDark ? "dark" : "light");

        themeBtn.textContent = goDark ? "Light mode" : "Dark mode";

        themeBtn.setAttribute("aria-pressed", goDark);

        localStorage.setItem("theme", goDark ? "dark" : "light");
    });
}


/* SAVED PROJECTS */

const savedCounter = document.querySelector("#saved-counter");

/*Retrieves previously saved projects or creates an empty array*/
let savedProjects = JSON.parse(localStorage.getItem("savedProjects") || "[]");

function updateSavedCounter() {
    if (savedCounter) {
        savedCounter.textContent = `Saved: ${savedProjects.length}`;
    }
}

function isSaved(projectId) {
    return savedProjects.includes(projectId);
}

function toggleSaved(projectId) {
    if (isSaved(projectId)) {

        /*Removes the selected project from the saved projects array*/
        savedProjects = savedProjects.filter(id => id !== projectId);

    } else {

        /*Adds the selected project to the saved projects array*/
        savedProjects.push(projectId);
    }

    /*Stores the updated array in localStorage*/
    localStorage.setItem("savedProjects", JSON.stringify(savedProjects));

    /*Updates the saved project counter*/
    updateSavedCounter();
}

function updateSaveButton(button, projectId) {
    if (isSaved(projectId)) {
        button.textContent = "Saved";
        button.classList.remove("btn-outline");
        button.classList.add("btn-solid");
        button.setAttribute("aria-pressed", "true");
    } else {
        button.textContent = "Save";
        button.classList.remove("btn-solid");
        button.classList.add("btn-outline");
        button.setAttribute("aria-pressed", "false");
    }
}

updateSavedCounter();


/* Project Cards */

const projectCards = document.querySelector("#project-cards");
const search = document.querySelector("#search");
const filters = document.querySelectorAll("#filters button");
const resultCount = document.querySelector("#result-count");
const noResults = document.querySelector("#no-results");

let selectedCategory = "All";

function createProjectCard(project) {

    /*Creates the list of skills associated with the project*/
    const skills = project.skills.map(skill => `<li>${skill}</li>`).join("");

    /*Creates a column for the project card*/
    const column = document.createElement("div");
    column.className = "col-12 md:col-6 lg:col-4";

    /*Adds the project information to the card*/
    column.innerHTML = `
        <article class="card h-100">
            <img src="${project.image}" alt="${project.title} project preview" class="project-image card-image" loading="lazy">

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <ul>
                ${skills}
            </ul>

            <div class="d-flex flex-wrap gap-2 card-buttons">
                <a class="btn-outline theme-primary" href="detail.html?id=${project.id}">
                    View Project
                </a>

                <button class="btn-outline theme-primary save-button" type="button" aria-pressed="false">
                    Save
                </button>
            </div>
        </article>
    `;

    /*Selects the save button that belongs to the newly created card*/
    const saveButton = column.querySelector(".save-button");

    /*Updates the button based on whether the project was previously saved*/
    updateSaveButton(saveButton, project.id);

    /*Saves or unsaves the project when the button is clicked*/
    saveButton.addEventListener("click", () => {
        toggleSaved(project.id);
        updateSaveButton(saveButton, project.id);
    });

    return column;
}

function displayProjects() {

    /*Retrieves the search value and converts it to lowercase*/
    const searchValue = search.value.trim().toLowerCase();

    /*Filters the projects based on their category and search terms*/
    const filteredProjects = projects.filter(project => {

        const matchesCategory =
            selectedCategory === "All" ||
            project.category === selectedCategory;

        const matchesSearch =
            project.title.toLowerCase().includes(searchValue) ||
            project.description.toLowerCase().includes(searchValue) ||
            project.category.toLowerCase().includes(searchValue) ||
            project.skills.join(" ").toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;
    });

    /*Clears the existing project cards before displaying the filtered projects*/
    projectCards.innerHTML = "";

    /*Creates and adds a card for every project that matches the filters*/
    filteredProjects.forEach(project => {
        projectCards.appendChild(createProjectCard(project));
    });

    /*Updates the number of projects currently being displayed*/
    resultCount.textContent = `Showing ${filteredProjects.length} of ${projects.length} projects`;

    /*Displays the no results message if no projects match the filters*/
    noResults.hidden = filteredProjects.length !== 0;
}

function updateFilters() {

    filters.forEach(button => {

        /*Checks whether the button belongs to the currently selected category*/
        if (button.dataset.category === selectedCategory) {

            button.classList.remove("btn-outline");
            button.classList.add("btn-solid");
            button.setAttribute("aria-pressed", "true");

        } else {

            button.classList.remove("btn-solid");
            button.classList.add("btn-outline");
            button.setAttribute("aria-pressed", "false");
        }
    });
}

if (projectCards) {

    /*Updates the displayed projects whenever the user types into the search bar*/
    search.addEventListener("input", displayProjects);

    /*Adds a click event listener to every category button*/
    filters.forEach(button => {

        button.addEventListener("click", () => {

            /*Retrieves the category associated with the selected button*/
            selectedCategory = button.dataset.category;

            /*Updates the filter buttons and displayed projects*/
            updateFilters();
            displayProjects();
        });
    });

    /*Displays all projects when the homepage first loads*/
    displayProjects();
}


/* Dynamic Case Study */

const projectTitle = document.querySelector("#project-title");

function getProject() {

    /*Retrieves the parameters included in the current URL*/
    const params = new URLSearchParams(window.location.search);

    /*Retrieves the project ID or defaults to project 1*/
    const projectId = Number(params.get("id") || 1);

    /*Returns the matching project or Sensible if the ID does not exist*/
    return projects.find(project => project.id === projectId) || projects[0];
}

function displayChallenges(project) {

    const section = document.querySelector("#challenges-section");
    const challenges = document.querySelector("#project-challenges");

    /*Only displays this section if the project contains challenges*/
    if (project.pchallenges && project.pchallenges.length > 0) {

        section.hidden = false;

        challenges.innerHTML = project.pchallenges.map(item => `
            <p>
                <strong>${item.challenge}</strong>
                ${item.solution}
            </p>
        `).join("");
    }
}

function displayMedia(project) {

    const media = document.querySelector("#project-media");

    /*Checks if the project contains additional visual media*/
    if (project.visualmedia && project.visualmedia.length > 0) {

        media.innerHTML = project.visualmedia.map(item => `
            <img src="${item.src}" alt="${item.alt}" class="img-fluid project-image" loading="lazy">
        `).join("");

    } else {

        /*Displays the main project image if no additional media exists*/
        media.innerHTML = `
            <img src="${project.image}" alt="${project.title} project preview" class="img-fluid project-image">
        `;
    }
}

function displayResults(project) {

    const section = document.querySelector("#results-section");
    const results = document.querySelector("#project-results");

    /*Only displays this section if the project contains results*/
    if (project.results) {
        section.hidden = false;
        results.textContent = project.results;
    }
}

function displayFAQ(project) {

    const section = document.querySelector("#faq-section");
    const faq = document.querySelector("#project-faq");

    /*Only displays the FAQ section if questions and answers exist*/
    if (project.faq && project.faq.length > 0) {

        section.hidden = false;

        faq.innerHTML = project.faq.map(item => `
            <details class="accordion-item" name="project-faq">
                <summary class="accordion-header">
                    ${item.question}
                </summary>

                <div class="accordion-body">
                    <p>${item.answer}</p>
                </div>
            </details>
        `).join("");
    }
}

function displayProjectDetails(project) {

    const details = document.querySelector("#project-details");
    const highlights = document.querySelector("#project-highlights");

    /*Retrieves the year from the project's date*/
    const year = project.date.split("-")[0];

    /*Displays information available for every project*/
    details.innerHTML = `
        <li><strong>Category:</strong> ${project.category}</li>
        <li><strong>Skills:</strong> ${project.skills.join(", ")}</li>
        <li><strong>Year:</strong> ${year}</li>
    `;

    /*Checks if the project contains additional sidebar information*/
    if (project.sidebar && project.sidebar.length > 0) {

        const sidebar = project.sidebar[0];

        details.innerHTML += `
            <li><strong>Role:</strong> ${sidebar.role}</li>
            <li><strong>Tools Used:</strong> ${sidebar.toolsused}</li>
            <li><strong>Duration:</strong> ${sidebar.duration}</li>
            <li><strong>Team Size:</strong> ${sidebar.teamsize}</li>
        `;

        /*Displays the duration and number of designers if available*/
        highlights.innerHTML = `
            <div class="highlight-card">
                <h3>${sidebar.duration.split(" ")[0]}</h3>
                <p>Days</p>
            </div>

            <div class="highlight-card">
                <h3>${sidebar.numberdesigner}</h3>
                <p>Designer</p>
            </div>
        `;
    }

    /*Displays the year and category for every project*/
    highlights.innerHTML += `
        <div class="highlight-card">
            <h3>${year}</h3>
            <p>Year</p>
        </div>

        <div class="highlight-card">
            <h3>${project.category}</h3>
            <p>Category</p>
        </div>
    `;
}

/*Displays all the available information for the selected project*/
function displayCaseStudy() {

    const project = getProject();

    /*Updates the browser tab title and the main project heading*/
    document.title = `CCT360: ${project.title}`;
    projectTitle.textContent = project.title;

    /*Displays the project description*/
    document.querySelector("#project-description").textContent = project.description;

    /*Checks if the project contains case study information*/
    if (!project.pchallenges) {
        document.querySelector(".main-content").textContent = "No information for this project";
        document.querySelector(".detail-sidebar").hidden = true;
        return;
    }

    /*Calls the functions responsible for displaying each section*/
    displayChallenges(project);
    displayMedia(project);
    displayResults(project);
    displayFAQ(project);
    displayProjectDetails(project);
}

/*Checks if the case study page exists before displaying the project*/
if (projectTitle) {
    displayCaseStudy();
}


/* RATING */

const decreaseRating = document.querySelector("#decrease-rating");
const increaseRating = document.querySelector("#increase-rating");
const ratingValue = document.querySelector("#rating-value");

let rating = 3;

/*Updates the current rating and disables buttons at the minimum and maximum values*/
function updateRating() {

    /*Displays the current rating out of 5*/
    ratingValue.textContent = `${rating} / 5`;

    /*Prevents the user from selecting a rating lower than 1 or higher than 5*/
    decreaseRating.disabled = rating === 1;
    increaseRating.disabled = rating === 5;
}

/*Checks if the rating stepper exists on the current page*/
if (ratingValue) {

    /*Decreases the rating by one when the minus button is clicked*/
    decreaseRating.addEventListener("click", () => {

        if (rating > 1) {
            rating--;
            updateRating();
        }
    });

    /*Increases the rating by one when the plus button is clicked*/
    increaseRating.addEventListener("click", () => {

        if (rating < 5) {
            rating++;
            updateRating();
        }
    });

    /*Displays the initial rating when the page loads*/
    updateRating();
}

