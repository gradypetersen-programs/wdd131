// const button = document.querySelector('button');
// const userInput = document.querySelector('#favchap');
// const list = document.querySelector('#list');
// const li = document.createElement('li');
// const deleteButton = document.createElement('button');

// li.textContent = input.value;
// deleteButton.textContent = "❌";
// deleteButton.setAttribute("arial-label", "close");
// li.append(deleteButton);
const button = document.querySelector('button');
const userInput = document.querySelector('#favchap');
const list = document.querySelector('#list');
button.setAttribute("arial-label", "Submit choice to list.");

let chaptersArray = getChapterList() || [];
chaptersArray.forEach(chapter => {
    displayList(chapter);
})

button.addEventListener('click', function () {
    if (userInput.value.trim() !== '') {
        
        // const li = document.createElement('li');
        // const deleteButton = document.createElement('button');

        displayList(userInput.value);
        // li.textContent = userInput.value;
        // list.append(li);
        // deleteButton.textContent = "❌";
        // deleteButton.setAttribute("arial-label", "close");
        // deleteButton.addEventListener('click', function () {
        //     list.removeChild(li);
        //     userInput.focus();
        // });
        // li.appendChild(deleteButton);
        chaptersArray.push(userInput.value);
        setChapterList();
        userInput.value = '';
        userInput.focus();
    }    
});

function displayList(item) {
    const li = document.createElement('li');
    const deleteButton = document.createElement('button');
    li.textContent = item;
    list.append(li);
    deleteButton.textContent = "❌";
    deleteButton.setAttribute("aria-label", "close");
    deleteButton.addEventListener('click', function () {
        list.removeChild(li);
        deleteChapter(li.textContent);
        userInput.focus();
    });
    li.appendChild(deleteButton);
}

function setChapterList() {
    localStorage.setItem("chapterList", JSON.stringify(chaptersArray));
}

function getChapterList() {
    return JSON.parse(localStorage.getItem('chapterList'));
}

function deleteChapter(chapter) {
    chapter = chapter.slice(0, chapter.length - 1);
    chaptersArray = chaptersArray.filter((value) => value !== chapter);
    setChapterList();
}