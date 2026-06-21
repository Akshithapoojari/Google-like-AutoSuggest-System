const searches = [
    "Java",
    "JavaScript",
    "Python",
    "React",
    "Node.js",
    "MongoDB",
    "Java Tutorial",
    "Java Interview Questions",
    "Java Spring Boot"
];

const input = document.getElementById("search-input");
const suggestions = document.getElementById("suggestions");

input.addEventListener("input", () => {

    const value = input.value.toLowerCase();

    suggestions.innerHTML = "";

    if (value === "") return;

    const filtered = searches.filter(item =>
        item.toLowerCase().startsWith(value)
    );

    filtered.forEach(item => {

        const li = document.createElement("li");
        li.textContent = item;

        li.addEventListener("click", () => {
            input.value = item;
            suggestions.innerHTML = "";
        });

        suggestions.appendChild(li);

    });

});