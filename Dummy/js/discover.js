/* ==================================
   NAJVA - DISCOVER ENGINE
================================== */


/* دریافت عناصر صفحه */

const featuredText =
    document.getElementById("featuredText");

const featuredAuthor =
    document.getElementById("featuredAuthor");

const featuredLike =
    document.getElementById("featuredLike");

const featuredCopy =
    document.getElementById("featuredCopy");

const featuredShare =
    document.getElementById("featuredShare");

const anotherButton =
    document.getElementById("anotherButton");

const suggestionsContainer =
    document.getElementById("suggestionsContainer");

const favoritesContainer =
    document.getElementById("favoritesContainer");

const favoritesEmpty =
    document.getElementById("favoritesEmpty");

const favoriteCount =
    document.getElementById("favoriteCount");

const discoverSearch =
    document.getElementById("discoverSearch");

const clearDiscoverSearch =
    document.getElementById("clearDiscoverSearch");

const searchResults =
    document.getElementById("searchResults");

const searchEmpty =
    document.getElementById("searchEmpty");

const discoverDialog =
    document.getElementById("discoverDialog");

const discoverDialogText =
    document.getElementById("discoverDialogText");

const discoverDialogAuthor =
    document.getElementById("discoverDialogAuthor");

const discoverCloseDialog =
    document.getElementById("discoverCloseDialog");

const discoverToast =
    document.getElementById("discoverToast");


/* متغیرهای اصلی */

let currentWriting = null;

let lastRandomId = null;

let discoverToastTimer;


/* تبدیل اعداد به فارسی */

function persianNumber(number) {

    return new Intl.NumberFormat("fa-IR")
        .format(number);

}


/* آماده‌سازی متن جستجو */

function normalizePersian(text) {

    return String(text || "")
        .toLowerCase()
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/[ًٌٍَُِّْ]/g, "")
        .replace(/\u200c/g, " ")
        .replace(/\s+/g, " ")
        .trim();

}


/* آیکون‌ها */

const discoverIcons = {

    heart: `
        <svg viewBox="0 0 24 24">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>
        </svg>
    `,

    copy: `
        <svg viewBox="0 0 24 24">
            <rect x="8" y="8" width="13" height="13" rx="2"/>
            <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>
        </svg>
    `,

    share: `
        <svg viewBox="0 0 24 24">
            <circle cx="18" cy="5" r="3"/>
            <circle cx="6" cy="12" r="3"/>
            <circle cx="18" cy="19" r="3"/>
            <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>
        </svg>
    `,

    open: `
        <svg viewBox="0 0 24 24">
            <path d="M7 17L17 7M7 7h10v10"/>
        </svg>
    `

};


/* پیام پایین صفحه */

function discoverNotify(message) {

    discoverToast.textContent = message;

    discoverToast.classList.add("show");

    clearTimeout(discoverToastTimer);

    discoverToastTimer = setTimeout(() => {

        discoverToast.classList.remove("show");

    }, 2500);

}


/* انتخاب تصادفی بدون تکرار پشت‌سرهم */

function getRandomWriting() {

    if (!writings.length) {

        return null;

    }

    const available = writings.filter(item =>

        item.id !== lastRandomId

    );

    const pool = available.length
        ? available
        : writings;

    const index = Math.floor(
        Math.random() * pool.length
    );

    const selected = pool[index];

    lastRandomId = selected.id;

    return selected;

}


/* تغییر نوشته اصلی */

function showFeaturedWriting(writing) {

    if (!writing) {

        currentWriting = null;

        featuredText.textContent =
            "هنوز نوشته‌ای در نجوا نیست.";

        featuredAuthor.textContent = "";

        anotherButton.disabled = true;

        featuredLike.disabled = true;

        featuredCopy.disabled = true;

        featuredShare.disabled = true;

        return;

    }

    currentWriting = writing;

    const inner =
        document.querySelector(".featured-inner");

    inner.style.animation = "none";

    void inner.offsetWidth;

    inner.style.animation = "";

    featuredText.textContent = writing.text;

    featuredAuthor.textContent =
        `— ${writing.author || "ناشناس"}`;

    updateFeaturedLike();

}


/* به‌روزرسانی قلب نوشته اصلی */

function updateFeaturedLike() {

    if (!currentWriting) return;

    const liked =
        NajvaStorage.isLiked(currentWriting.id);

    featuredLike.classList.toggle(
        "liked",
        liked
    );

    featuredLike.setAttribute(
        "aria-pressed",
        String(liked)
    );

}


/* پسندیدن نوشته */

function toggleDiscoverLike(id) {

    const liked =
        NajvaStorage.toggleLike(id);

    if (liked) {

        discoverNotify("این نجوا را پسندیدی ♡");

    } else {

        discoverNotify("از پسندیده‌ها برداشته شد");

    }

    refreshDiscover();

}


/* ساخت دکمه کارت */

function makeDiscoverButton(icon, label) {

    const button =
        document.createElement("button");

    button.type = "button";

    button.className = "discover-icon-button";

    button.title = label;

    button.setAttribute("aria-label", label);

    button.innerHTML = discoverIcons[icon];

    return button;

}


/* ساخت کارت نوشته */

function createDiscoverCard(writing) {

    const card =
        document.createElement("article");

    card.className = "discovery-card";


    /* متن */

    const text =
        document.createElement("p");

    text.className = "discovery-card-text";

    text.textContent = writing.text;


    /* نویسنده */

    const author =
        document.createElement("span");

    author.className = "discovery-card-author";

    author.textContent =
        `— ${writing.author || "ناشناس"}`;


    /* دکمه‌ها */

    const actions =
        document.createElement("div");

    actions.className = "discovery-card-actions";


    /* قلب */

    const like = makeDiscoverButton(
        "heart",
        "پسندیدن"
    );

    const isLiked =
        NajvaStorage.isLiked(writing.id);

    like.classList.toggle("liked", isLiked);

    like.setAttribute(
        "aria-pressed",
        String(isLiked)
    );

    like.addEventListener("click", () => {

        toggleDiscoverLike(writing.id);

    });


    /* کپی */

    const copy = makeDiscoverButton(
        "copy",
        "کپی متن"
    );

    copy.addEventListener("click", () => {

        copyDiscoverWriting(writing);

    });


    /* اشتراک */

    const share = makeDiscoverButton(
        "share",
        "اشتراک‌گذاری"
    );

    share.addEventListener("click", () => {

        shareDiscoverWriting(writing);

    });


    /* مطالعه */

    const read = makeDiscoverButton(
        "open",
        "خواندن کامل"
    );

    read.classList.add("discovery-read-button");

    read.addEventListener("click", () => {

        openDiscoverWriting(writing);

    });


    actions.append(
        like,
        copy,
        share,
        read
    );

    card.append(
        text,
        author,
        actions
    );

    return card;

}


/* نمایش مجموعه‌ای از نوشته‌ها */

function renderDiscoverList(container, list) {

    const fragment =
        document.createDocumentFragment();

    list.forEach(writing => {

        fragment.appendChild(
            createDiscoverCard(writing)
        );

    });

    container.replaceChildren(fragment);

}


/* نمایش نوشته‌های پیشنهادی */

function renderSuggestions() {

    const selected = writings.filter(item =>
        item.featured
    );

    const other = writings.filter(item =>
        !item.featured
    );

    const suggestions = [
        ...selected,
        ...other
    ].slice(0, 3);

    renderDiscoverList(
        suggestionsContainer,
        suggestions
    );

}


/* نمایش پسندیده‌ها */

function renderFavorites() {

    const favorites =
        NajvaStorage.getFavorites();

    renderDiscoverList(
        favoritesContainer,
        favorites
    );

    favoritesEmpty.hidden =
        favorites.length !== 0;

    favoriteCount.textContent =
        `${persianNumber(favorites.length)} نوشته`;

}


/* جستجو */

function searchDiscoverWritings() {

    const query =
        normalizePersian(discoverSearch.value);

    if (!query) {

        searchResults.replaceChildren();

        searchEmpty.hidden = true;

        return;

    }

    const results = writings.filter(item => {

        const content = normalizePersian(
            `${item.text} ${item.author || ""}`
        );

        return content.includes(query);

    });

    renderDiscoverList(
        searchResults,
        results
    );

    searchEmpty.hidden =
        results.length !== 0;

}


/* کپی متن */

async function copyDiscoverWriting(writing) {

    const content =
        `${writing.text}\n\n— ${writing.author || "ناشناس"}\nنجوا`;

    try {

        await navigator.clipboard.writeText(
            content
        );

        discoverNotify("نوشته کپی شد ✓");

        return true;

    } catch {

        const textarea =
            document.createElement("textarea");

        textarea.value = content;

        textarea.style.position = "fixed";

        textarea.style.opacity = "0";

        document.body.appendChild(textarea);

        textarea.select();

        let success = false;

        try {

            success =
                document.execCommand("copy");

        } catch {

            success = false;

        }

        textarea.remove();

        discoverNotify(
            success
                ? "نوشته کپی شد ✓"
                : "امکان کپی وجود ندارد"
        );

        return success;

    }

}


/* اشتراک‌گذاری */

async function shareDiscoverWriting(writing) {

    const content =
        `${writing.text}\n\n— ${writing.author || "ناشناس"}\nنجوا`;

    if (navigator.share) {

        try {

            await navigator.share({

                title: "نجوا",

                text: content

            });

        } catch (error) {

            if (error.name !== "AbortError") {

                discoverNotify(
                    "اشتراک‌گذاری انجام نشد"
                );

            }

        }

        return;

    }

    const copied =
        await copyDiscoverWriting(writing);

    if (copied) {

        discoverNotify(
            "متن برای اشتراک‌گذاری کپی شد"
        );

    }

}


/* مطالعه کامل نوشته */

function openDiscoverWriting(writing) {

    discoverDialogText.textContent =
        writing.text;

    discoverDialogAuthor.textContent =
        `— ${writing.author || "ناشناس"}`;

    if (discoverDialog.open) {

        discoverDialog.close();

    }

    discoverDialog.showModal();

}


/* هماهنگ‌سازی همه قسمت‌ها */

function refreshDiscover() {

    updateFeaturedLike();

    renderFavorites();

    renderSuggestions();

    searchDiscoverWritings();

}


/* دکمه نوشته بعدی */

anotherButton.addEventListener("click", () => {

    showFeaturedWriting(
        getRandomWriting()
    );

});


/* پسند نوشته اصلی */

featuredLike.addEventListener("click", () => {

    if (!currentWriting) return;

    toggleDiscoverLike(currentWriting.id);

});


/* کپی نوشته اصلی */

featuredCopy.addEventListener("click", () => {

    if (!currentWriting) return;

    copyDiscoverWriting(currentWriting);

});


/* اشتراک نوشته اصلی */

featuredShare.addEventListener("click", () => {

    if (!currentWriting) return;

    shareDiscoverWriting(currentWriting);

});


/* جستجوی زنده */

discoverSearch.addEventListener(
    "input",
    searchDiscoverWritings
);


/* پاک کردن جستجو */

clearDiscoverSearch.addEventListener("click", () => {

    discoverSearch.value = "";

    searchDiscoverWritings();

    discoverSearch.focus();

});


/* بستن پنجره مطالعه */

discoverCloseDialog.addEventListener("click", () => {

    discoverDialog.close();

});


/* کلیک بیرون پنجره */

discoverDialog.addEventListener("click", event => {

    if (event.target === discoverDialog) {

        discoverDialog.close();

    }

});


/* هماهنگی بین تب‌های مرورگر */

window.addEventListener("storage", event => {

    if (event.key === "najva_likes") {

        refreshDiscover();

    }

});


/* سال جاری */

document.getElementById(
    "discoverYear"
).textContent = persianNumber(
    new Date().getFullYear()
);


/* شروع صفحه */

showFeaturedWriting(
    getRandomWriting()
);

refreshDiscover();