/* ===================================
   NAJVA - WRITINGS FUNCTIONALITY
=================================== */


/* گرفتن عناصر صفحه */

const writingsContainer =
    document.getElementById("writingsContainer");

const searchInput =
    document.getElementById("searchInput");

const writingsCount =
    document.getElementById("writingsCount");

const emptyState =
    document.getElementById("emptyState");

const randomButton =
    document.getElementById("randomButton");

const clearSearchButton =
    document.getElementById("clearSearchButton");

const writingDialog =
    document.getElementById("writingDialog");

const dialogText =
    document.getElementById("dialogText");

const dialogAuthor =
    document.getElementById("dialogAuthor");

const closeDialogButton =
    document.getElementById("closeDialogButton");

const toast =
    document.getElementById("toast");


/* خواندن اطلاعات ذخیره‌شده */

function readStorage(key, defaultValue) {

    try {

        const saved = localStorage.getItem(key);

        return saved
            ? JSON.parse(saved)
            : defaultValue;

    } catch {

        return defaultValue;

    }

}


/* ذخیره پسندها */

let likedWritings =
    readStorage("najva_likes", []);


/* تبدیل اعداد به فارسی */

function toPersianNumber(number) {

    return new Intl.NumberFormat("fa-IR")
        .format(number);

}


/* آیکون‌های SVG */

const icons = {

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


/* ساخت یک دکمه */

function createActionButton(
    icon,
    label,
    className
) {

    const button =
        document.createElement("button");

    button.type = "button";

    button.className =
        `action-button ${className}`;

    button.title = label;

    button.setAttribute("aria-label", label);

    button.innerHTML = icons[icon];

    return button;

}


/* ساخت یک کارت نوشته */

function createWritingCard(writing, index) {

    const card =
        document.createElement("article");

    card.className = "writing-card";

    card.style.animationDelay =
        `${Math.min(index * 60, 300)}ms`;


    /* نوشته ویژه */

    if (writing.featured) {

        const featured =
            document.createElement("span");

        featured.className = "featured-label";

        featured.textContent = "منتخب نجوا";

        card.appendChild(featured);

    }


    /* متن اصلی */

    const text =
        document.createElement("p");

    text.className = "writing-text";

    text.textContent = writing.text;


    /* نام نویسنده */

    const author =
        document.createElement("span");

    author.className = "writing-author";

    author.textContent =
        `— ${writing.author || "ناشناس"}`;


    /* بخش دکمه‌ها */

    const actions =
        document.createElement("div");

    actions.className = "card-actions";


    /* دکمه پسندیدن */

    const likeButton = createActionButton(
        "heart",
        "پسندیدن",
        "like-button"
    );

    const likeCount =
        document.createElement("span");

    const isLiked =
        likedWritings.includes(writing.id);

    likeButton.classList.toggle(
        "liked",
        isLiked
    );

    likeButton.setAttribute(
        "aria-pressed",
        String(isLiked)
    );

    likeCount.textContent =
        isLiked ? "۱" : "۰";

    likeButton.appendChild(likeCount);

    likeButton.addEventListener("click", () => {

        toggleLike(
            writing.id,
            likeButton,
            likeCount
        );

    });


    /* دکمه کپی */

    const copyButton = createActionButton(
        "copy",
        "کپی متن",
        "copy-button"
    );

    copyButton.addEventListener("click", () => {

        copyWriting(writing);

    });


    /* دکمه اشتراک‌گذاری */

    const shareButton = createActionButton(
        "share",
        "اشتراک‌گذاری",
        "share-button"
    );

    shareButton.addEventListener("click", () => {

        shareWriting(writing);

    });


    /* دکمه باز کردن نوشته */

    const readButton = createActionButton(
        "open",
        "خواندن کامل",
        "read-button"
    );

    readButton.addEventListener("click", () => {

        openWriting(writing);

    });


    /* اضافه کردن دکمه‌ها */

    actions.append(
        likeButton,
        copyButton,
        shareButton,
        readButton
    );


    /* اضافه کردن بخش‌ها به کارت */

    card.append(
        text,
        author,
        actions
    );

    return card;

}


/* نمایش همه نوشته‌ها */

function renderWritings(list = writings) {

    writingsContainer.replaceChildren();

    list.forEach((writing, index) => {

        const card =
            createWritingCard(writing, index);

        writingsContainer.appendChild(card);

    });


    /* تعداد */

    writingsCount.textContent =
        `${toPersianNumber(list.length)} نوشته`;


    /* بررسی خالی بودن نتایج */

    emptyState.hidden = list.length !== 0;

}


/* جستجو */

function searchWritings() {

    const searchText =
        searchInput.value.trim().toLowerCase();

    const filtered = writings.filter((writing) => {

        const fullText =
            `${writing.text} ${writing.author}`;

        return fullText
            .toLowerCase()
            .includes(searchText);

    });

    renderWritings(filtered);

}


/* پسندیدن نوشته */

function toggleLike(id, button, count) {

    const isLiked =
        likedWritings.includes(id);

    if (isLiked) {

        likedWritings =
            likedWritings.filter(
                (item) => item !== id
            );

        showToast("پسندت برداشته شد");

    } else {

        likedWritings.push(id);

        showToast("این نوشته را پسندیدی ♡");

    }

    try {

        localStorage.setItem(
            "najva_likes",
            JSON.stringify(likedWritings)
        );

    } catch {

        showToast(
            "امکان ذخیره پسند وجود ندارد"
        );

    }

    const active = !isLiked;

    button.classList.toggle("liked", active);

    button.setAttribute(
        "aria-pressed",
        String(active)
    );

    count.textContent =
        active ? "۱" : "۰";

}


/* کپی کردن متن */

async function copyWriting(writing) {

    const content =
        `${writing.text}\n\n— ${writing.author || "ناشناس"}\nنجوا`;

    try {

        await navigator.clipboard.writeText(
            content
        );

        showToast("متن کپی شد ✓");

    } catch {

        /* روش جایگزین برای مرورگرهای قدیمی */

        const temporary =
            document.createElement("textarea");

        temporary.value = content;

        temporary.style.position = "fixed";

        temporary.style.opacity = "0";

        document.body.appendChild(temporary);

        temporary.select();

        const success =
            document.execCommand("copy");

        temporary.remove();

        if (success) {

            showToast("متن کپی شد ✓");

        } else {

            showToast("امکان کپی وجود ندارد");

        }

    }

}


/* اشتراک‌گذاری */

async function shareWriting(writing) {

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

                showToast(
                    "اشتراک‌گذاری انجام نشد"
                );

            }

        }

    } else {

        await copyWriting(writing);

        showToast(
            "متن برای اشتراک‌گذاری کپی شد"
        );

    }

}


/* باز کردن یک نوشته */

function openWriting(writing) {

    dialogText.textContent = writing.text;

    dialogAuthor.textContent =
        `— ${writing.author || "ناشناس"}`;

    if (writingDialog.open) {

        writingDialog.close();

    }

    writingDialog.showModal();

}


/* انتخاب یک نوشته تصادفی */

function showRandomWriting() {

    if (writings.length === 0) {

        showToast("هنوز نوشته‌ای وجود ندارد");

        return;

    }

    const randomIndex =
        Math.floor(
            Math.random() * writings.length
        );

    const randomWriting =
        writings[randomIndex];

    openWriting(randomWriting);

}


/* پیام پایین صفحه */

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* اتصال رویدادها */

searchInput.addEventListener(
    "input",
    searchWritings
);

randomButton.addEventListener(
    "click",
    showRandomWriting
);

clearSearchButton.addEventListener(
    "click",
    () => {

        searchInput.value = "";

        renderWritings();

        searchInput.focus();

    }
);

closeDialogButton.addEventListener(
    "click",
    () => {

        writingDialog.close();

    }
);


/* بستن پنجره با کلیک بیرون آن */

writingDialog.addEventListener(
    "click",
    (event) => {

        if (event.target === writingDialog) {

            writingDialog.close();

        }

    }
);


/* ثبت سال جاری */

const currentYear =
    document.getElementById("currentYear");

currentYear.textContent =
    toPersianNumber(
        new Date().getFullYear()
    );


/* شروع صفحه */

renderWritings();