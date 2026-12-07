const CURRENT_YEAR = new Date().getFullYear();
const section = document.getElementById("singersSection");
const statusText = document.getElementById("statusText");

function createSingerCard(singer) {
    const article = document.createElement("article");

    const heading = document.createElement("h2");
    heading.textContent = singer.name;

    const age = CURRENT_YEAR - singer.year;
    const genderText = singer.gentar === "female" ? "זמרת" : "זמר";
    const infoLine = document.createElement("p");
    infoLine.classList.add("meta");
    infoLine.textContent = `${genderText} | שנת לידה: ${singer.year} | גיל: ${age}`;

    const bio = document.createElement("p");
    bio.textContent = singer.descripsion;

    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;

    article.appendChild(heading);
    article.appendChild(infoLine);
    article.appendChild(bio);
    article.appendChild(img);

    return article;
}

function renderSingers(singersList, titleLabel = "כל הזמרים והזמרות") {
    section.replaceChildren();

    if (statusText) {
        statusText.textContent = `${titleLabel} (${singersList.length})`;
    }

    singersList.forEach((singer) => {
        const card = createSingerCard(singer);
        section.appendChild(card);
    });
}

function setActiveFilterButton(clickedBtn) {
    const buttons = document.querySelectorAll(".filters button");
    buttons.forEach((btn) => btn.classList.remove("active"));
    if (clickedBtn) {
        clickedBtn.classList.add("active");
    }
}

const btnAll = document.getElementById("btn-all");
const btnFemale = document.getElementById("btn-female");
const btnMale = document.getElementById("btn-male");
const btnUnder30 = document.getElementById("btn-under30");
const btnMaleOver30 = document.getElementById("btn-male-over30");
const btnFemaleOver28 = document.getElementById("btn-female-over28");

if (btnAll) {
    btnAll.addEventListener("click", () => {
        setActiveFilterButton(btnAll);
        renderSingers(singers, "כל הזמרים והזמרות");
    });
}

if (btnFemale) {
    btnFemale.addEventListener("click", () => {
        setActiveFilterButton(btnFemale);
        const result = singers.filter((singer) => singer.gentar === "female");
        renderSingers(result, "זמרות");
    });
}

if (btnMale) {
    btnMale.addEventListener("click", () => {
        setActiveFilterButton(btnMale);
        const result = singers.filter((singer) => singer.gentar === "male");
        renderSingers(result, "זמרים");
    });
}

if (btnUnder30) {
    btnUnder30.addEventListener("click", () => {
        setActiveFilterButton(btnUnder30);
        const result = singers.filter((singer) => CURRENT_YEAR - singer.year < 30);
        renderSingers(result, "מתחת לגיל 30");
    });
}

if (btnMaleOver30) {
    btnMaleOver30.addEventListener("click", () => {
        setActiveFilterButton(btnMaleOver30);
        const result = singers.filter(
            (singer) => singer.gentar === "male" && CURRENT_YEAR - singer.year > 30
        );
        renderSingers(result, "זמרים מעל גיל 30");
    });
}

if (btnFemaleOver28) {
    btnFemaleOver28.addEventListener("click", () => {
        setActiveFilterButton(btnFemaleOver28);
        const result = singers.filter(
            (singer) => singer.gentar === "female" && CURRENT_YEAR - singer.year > 28
        );
        renderSingers(result, "זמרות מעל גיל 28");
    });
}

renderSingers(singers, "כל הזמרים והזמרות");
