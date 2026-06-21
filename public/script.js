const input = document.getElementById("search-input");
const suggestions = document.getElementById("suggestions");

input.addEventListener("input", async () => {

    const value = input.value.trim();

    suggestions.innerHTML = "";

    if (!value) return;

    const response = await fetch(`/suggest?q=${value}`);
    const data = await response.json();

    data.forEach(item => {

        const li = document.createElement("li");
        li.textContent = item;

        li.addEventListener("click", () => {
            input.value = item;
            suggestions.innerHTML = "";
        });

        suggestions.appendChild(li);

    });

});