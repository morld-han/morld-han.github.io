const filters = document.querySelector(".filters");
const search = filters.querySelector("input");
const category = filters.querySelector("select");
const results = document.querySelector('[role="status"]');
const entries = Array.from(document.querySelectorAll(".entry"), entry => ({
    entry,
    topic: entry.querySelector(".topic").textContent,
    text: entry.textContent.toLowerCase()
}));

for (const topic of new Set(entries.map(item => item.topic))) {
    category.add(new Option(topic, topic));
}

function filterPosts() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const {entry, topic, text} of entries) {
        entry.hidden = (category.value && category.value !== topic) || !text.includes(query);
        if (!entry.hidden) count++;
    }
    results.textContent = count ? count + (count === 1 ? " post" : " posts") : "No matching posts.";
}

filters.hidden = false;
search.addEventListener("input", filterPosts);
category.addEventListener("change", filterPosts);
filters.querySelector("button").addEventListener("click", () => {
    search.value = category.value = "";
    filterPosts();
    search.focus();
});
filterPosts();
