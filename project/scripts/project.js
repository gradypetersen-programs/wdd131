const navButton = document.querySelector('#hamburger');
const navList = document.querySelector('ul');

const ratingFieldset = document.getElementById("radio");
const form = document.querySelector("form") || "";
const ideaDisplay = document.getElementById("user-ideas") || ""

if (form) {
    form.addEventListener("submit", (event) => {
        if (!document.getElementById("follow-up")) {
            checkRating();
            if (document.getElementById("follow-up")){
                event.preventDefault();
                return;
            }
        }
        saveResponse();
        event.preventDefault();
        setTimeout(() => {
            form.submit();
        }, 3000);
        confirmSubmission();
    });
}

navButton.addEventListener('click', () => {
    navList.classList.toggle('show');
    navButton.classList.toggle('open');
    navButton.setAttribute("aria-expanded", navList.classList.contains("show"));
});

if (ideaDisplay) {
    const savedInfo = JSON.parse(localStorage.getItem("userInfo")) || [];
    displayIdeas(savedInfo);
}

const yearContainer = document.getElementById('currentyear');
document.getElementById('lastModified').textContent = `Last Modified: ${document.lastModified}`

const today = new Date();
let year = today.getFullYear();
yearContainer.innerText = `\u00A9 ${year}`;

function checkRating() {
    const rating = document.querySelector("input[name=\"page-experience\"]:checked")
    if (rating && rating.value < 4) {
        revealFollowUp();
    }
}

function saveResponse() {
    const rating = document.querySelector("input[name=\"page-experience\"]:checked")
    const response = {
        name: document.querySelector("input[name=\"name\"]").value,
        email: document.querySelector("input[name=\"email\"]").value,
        idea: document.querySelector("textarea[name=\"idea-proposal\"]").value,
        rating: rating.value,
        feedback: document.querySelector("textarea[name=\"improvement\"]")?.value || ""
    };
    const savedInfo = JSON.parse(localStorage.getItem("userInfo")) || [];
    savedInfo.push(response)
    localStorage.setItem("userInfo", JSON.stringify(savedInfo))
}

function revealFollowUp() {
    const rating = document.querySelector("input[name=\"page-experience\"]:checked")
    const label = document.createElement("label");
    label.id = "follow-up";
    label.innerHTML = `Please provide some more information about how we can improve and make your ${rating.value}-star rating into 5 stars: <textarea name=\"improvement\"></textarea>`;
    ratingFieldset.appendChild(label);
}

function displayIdeas(array) {
    array.forEach(element => {
        const name = document.createElement("p");
        const idea = document.createElement("p");
        name.textContent = `Name: ${element.name}`;
        idea.textContent = `Idea: ${element.idea}`;
        
        ideaDisplay.appendChild(name);
        ideaDisplay.appendChild(idea);
    });
}

function confirmSubmission() {
    const confirmationMessage = document.createElement("p");
    confirmationMessage.textContent = "Idea shared successfully";
    form.appendChild(confirmationMessage);
}