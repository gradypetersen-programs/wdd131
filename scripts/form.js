const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

const selection = document.getElementById("product")

for (const item of products){
    selection.innerHTML += `<option value=${item.id}>${TitleCase(item.name)}</option>`;
}
    
function TitleCase(string) {
    let counter = 0;
    let word = '';
    for (let char of string) {
        if (char == ' ') {
            counter = -1
        }
        if (counter == 0) {
            char = char.toUpperCase();
        }
        counter++;
        word += char;
    }
    return word;
}

const form = document.querySelector("form");
form.addEventListener("submit", () => {
    let count = Number(localStorage.getItem("reviewsCompleted")) || 0;
    localStorage.setItem("reviewsCompleted", count + 1);
});
