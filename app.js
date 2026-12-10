document.addEventListener("DOMContentLoaded", () => {
const EXTRA_HOUR_PRICE = 9200;

const state = {
    packageName: "Teljes B-kategóriás Út",
    basePrice: 389000,
    extraHours: 0,
    carName: "Még nincs kiválasztva",
    instructorName: "Még nincs kiválasztva",
};

const packagesTrack = document.getElementById("packagesTrack");
const scrollLeftBtn = document.getElementById("scrollLeftBtn");
const scrollRightBtn = document.getElementById("scrollRightBtn");
const filterButtons = document.querySelectorAll(".filter-btn");
const packageCards = document.querySelectorAll(".package-card");

const carCards = document.querySelectorAll("#autok .selectable-card");
const instructorCards = document.querySelectorAll("#oktatok .selectable-card");

const extraHoursRange = document.getElementById("extraHoursRange");
const extraHoursValue = document.getElementById("extraHoursValue");
const miniHourButtons = document.querySelectorAll(".mini-btn");

const summaryPackage = document.getElementById("summaryPackage");
const summaryCar = document.getElementById("summaryCar");
const summaryInstructor = document.getElementById("summaryInstructor");
const estimatedTotal = document.getElementById("estimatedTotal");

const toggleSupportTipBtn = document.getElementById("toggleSupportTipBtn");
const supportTipBox = document.getElementById("supportTipBox");

function formatHuf(amount) {
    return `${amount.toLocaleString("hu-HU")} Ft`;
}

function updateSummary() {
    const total = state.basePrice + state.extraHours * EXTRA_HOUR_PRICE;
    if (extraHoursValue) extraHoursValue.textContent = `${state.extraHours} óra`;
    if (summaryPackage) summaryPackage.textContent = state.packageName;
    if (summaryCar) summaryCar.textContent = state.carName;
    if (summaryInstructor) summaryInstructor.textContent = state.instructorName;
    if (estimatedTotal) estimatedTotal.textContent = formatHuf(total);

    miniHourButtons.forEach((btn) => {
    const btnHours = Number(btn.dataset.hours);
    btn.classList.toggle("active", btnHours === state.extraHours);
    });
}

if (scrollLeftBtn && packagesTrack) {
    scrollLeftBtn.addEventListener("click", () => {
    packagesTrack.scrollBy({ left: -360, behavior: "smooth" });
    });
}

if (scrollRightBtn && packagesTrack) {
    scrollRightBtn.addEventListener("click", () => {
    packagesTrack.scrollBy({ left: 360, behavior: "smooth" });
    });
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    packageCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
    });

    if (packagesTrack) {
        packagesTrack.scrollTo({ left: 0, behavior: "smooth" });
    }
    });
});

packageCards.forEach((card) => {
    const selectBtn = card.querySelector(".select-package-btn");

    const choosePackage = () => {
    packageCards.forEach((c) => {
        c.classList.remove("selected");
        const btn = c.querySelector(".select-package-btn");
        if (btn) {
        btn.textContent = "Csomag kiválasztása";
        }
    });

    card.classList.add("selected");
    if (selectBtn) {
        selectBtn.textContent = "Kiválasztva a kalkulátorban";
    }

    state.packageName = card.dataset.packageName || state.packageName;
    state.basePrice = Number(card.dataset.basePrice) || state.basePrice;
    updateSummary();
    };

    card.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    choosePackage();
    });

    if (selectBtn) {
    selectBtn.addEventListener("click", choosePackage);
    }
});

function setupSingleSelection(cards, stateKey, defaultLabel) {
    cards.forEach((card) => {
    card.addEventListener("click", () => {
        const alreadyPicked = card.classList.contains("is-picked");
        cards.forEach((c) => c.classList.remove("is-picked"));

        if (alreadyPicked) {
        state[stateKey] = defaultLabel;
        } else {
        card.classList.add("is-picked");
        state[stateKey] =
            card.dataset.carName || card.dataset.instructorName || defaultLabel;
        }
        updateSummary();
    });
    });
}

setupSingleSelection(carCards, "carName", "Még nincs kiválasztva");
setupSingleSelection(instructorCards, "instructorName", "Még nincs kiválasztva");

if (extraHoursRange) {
    extraHoursRange.addEventListener("input", () => {
    state.extraHours = Number(extraHoursRange.value);
    updateSummary();
    });
}

miniHourButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
    const hours = Number(btn.dataset.hours);
    state.extraHours = hours;
    if (extraHoursRange) extraHoursRange.value = String(hours);
    updateSummary();
    });
});

if (toggleSupportTipBtn && supportTipBox) {
    toggleSupportTipBtn.addEventListener("click", () => {
    const willShow = supportTipBox.hidden;
    supportTipBox.hidden = !willShow;
    toggleSupportTipBtn.textContent = willShow
        ? "Gyorstippek elrejtése"
        : "Vevőszolgálati gyorstippek";
    });
}

updateSummary();
});