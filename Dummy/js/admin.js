document.addEventListener("DOMContentLoaded", function () {

    /* =================================
       بخش اول: جابه‌جایی صفحات پنل
    ================================= */

    const menuItems = document.querySelectorAll(".menu-item");
    const pages = document.querySelectorAll(".admin-page");
    const quickButtons = document.querySelectorAll("[data-go]");

    const pageTitle = document.getElementById("pageTitle");
    const pageDescription = document.getElementById("pageDescription");

    const pageInformation = {

        dashboard: {
            title: "داشبورد",
            description: "خوش آمدید به پنل مدیریت نجوا"
        },

        writings: {
            title: "مدیریت دلنوشته‌ها",
            description: "افزودن، ویرایش و مدیریت دلنوشته‌ها"
        },

        music: {
            title: "مدیریت رادیو نجوا",
            description: "مدیریت موزیک‌ها و محتوای صوتی"
        },

        discover: {
            title: "مدیریت کشف کن",
            description: "مدیریت جمله‌ها و متن‌های کوتاه"
        },

        messages: {
            title: "پیام‌های کاربران",
            description: "مشاهده و بررسی پیام‌های دریافتی"
        },

        settings: {
            title: "تنظیمات",
            description: "مدیریت تنظیمات عمومی سایت"
        }

    };


    function changePage(pageName) {

        const targetPage = document.getElementById(pageName);
        const information = pageInformation[pageName];

        if (!targetPage || !information) {
            return;
        }

        pages.forEach(function (page) {
            page.classList.remove("active");
        });

        menuItems.forEach(function (item) {
            item.classList.remove("active");
        });

        targetPage.classList.add("active");

        const activeMenu = document.querySelector(
            '.menu-item[data-page="' + pageName + '"]'
        );

        if (activeMenu) {
            activeMenu.classList.add("active");
        }

        pageTitle.textContent = information.title;
        pageDescription.textContent = information.description;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    menuItems.forEach(function (item) {

        item.addEventListener("click", function () {
            changePage(item.dataset.page);
        });

    });


    quickButtons.forEach(function (button) {

        button.addEventListener("click", function () {
            changePage(button.dataset.go);
        });

    });


    /* =================================
       بخش دوم: مدیریت دلنوشته‌ها
    ================================= */

    const STORAGE_KEY = "najva_admin_writings";

    const writingForm = document.getElementById(
        "adminWritingForm"
    );

    const writingTitle = document.getElementById(
        "adminWritingTitle"
    );

    const writingAuthor = document.getElementById(
        "adminWritingAuthor"
    );

    const writingCategory = document.getElementById(
        "adminWritingCategory"
    );

    const writingContent = document.getElementById(
        "adminWritingContent"
    );

    const charCount = document.getElementById(
        "adminWritingCharCount"
    );

    const previewButton = document.getElementById(
        "adminPreviewWriting"
    );

    const previewTitle = document.getElementById(
        "adminPreviewTitle"
    );

    const previewAuthor = document.getElementById(
        "adminPreviewAuthor"
    );

    const previewCategory = document.getElementById(
        "adminPreviewCategory"
    );

    const previewContent = document.getElementById(
        "adminPreviewContent"
    );

    const previewDate = document.getElementById(
        "adminPreviewDate"
    );

    const writingList = document.getElementById(
        "adminWritingList"
    );

    const writingEmpty = document.getElementById(
        "adminWritingEmpty"
    );

    const writingNoResult = document.getElementById(
        "adminWritingNoResult"
    );

    const writingTotal = document.getElementById(
        "adminWritingTotal"
    );

    const dashboardWritingCount = document.getElementById(
        "writingCount"
    );

    const writingSearch = document.getElementById(
        "adminWritingSearch"
    );

    const writingFilter = document.getElementById(
        "adminWritingFilter"
    );

    const writingSection = document.getElementById("writings");
/* متغیرهای ویرایش */

const formTitle = document.getElementById(
    "adminWritingFormTitle"
);

const formDescription = document.getElementById(
    "adminWritingFormDescription"
);

const submitButton = document.getElementById(
    "adminWritingSubmit"
);

const cancelEditButton = document.getElementById(
    "adminCancelEdit"
);

const writingFormCard = document.querySelector(
    ".writing-form-card"
);

let editingId = null;


/* متغیرهای حذف */

const deleteModal = document.getElementById(
    "adminDeleteModal"
);

const deleteWritingName = document.getElementById(
    "adminDeleteWritingName"
);

const cancelDeleteButton = document.getElementById(
    "adminCancelDelete"
);

const confirmDeleteButton = document.getElementById(
    "adminConfirmDelete"
);

let deletingId = null;

let lastFocusedDeleteButton = null;

    /* خواندن دلنوشته‌های ذخیره‌شده */

    function loadWritings() {

        try {

            const data = localStorage.getItem(STORAGE_KEY);

            const parsed = data ? JSON.parse(data) : [];

            return Array.isArray(parsed) ? parsed : [];

        } catch (error) {

            console.error(
                "خطا در خواندن دلنوشته‌ها:",
                error
            );

            return [];

        }

    }


    let writings = loadWritings();


    /* تبدیل اعداد به فارسی */

    function toPersianNumber(number) {

        return new Intl.NumberFormat("fa-IR")
            .format(number);

    }


    /* تاریخ شمسی */

    function formatDate(dateValue) {

        try {

            return new Intl.DateTimeFormat("fa-IR", {
                year: "numeric",
                month: "long",
                day: "numeric"
            }).format(new Date(dateValue));

        } catch (error) {

            return "";

        }

    }


    /* ساخت پیش‌نمایش */

    function updatePreview() {

        const title = writingTitle.value.trim();

        const author = writingAuthor.value.trim();

        const category = writingCategory.value;

        const content = writingContent.value.trim();

        previewTitle.textContent =
            title || "عنوان دلنوشته";

        previewAuthor.textContent =
            author || "نویسنده نجوا";

        previewCategory.textContent = category;

        previewContent.textContent =
            content ||
            "متن دلنوشته در این قسمت نمایش داده خواهد شد.";

        previewDate.textContent = "پیش‌نمایش";

        charCount.textContent =
            toPersianNumber(writingContent.value.length);

    }


    /* به‌روزرسانی زنده پیش‌نمایش */

    writingTitle.addEventListener("input", updatePreview);

    writingAuthor.addEventListener("input", updatePreview);

    writingCategory.addEventListener("change", updatePreview);

    writingContent.addEventListener("input", updatePreview);

    previewButton.addEventListener("click", function () {

        updatePreview();

        document.querySelector(".admin-writing-preview")
            .scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

    });


    /* نمایش پیام داخل پنل */

    function showNotice(message) {

        const oldNotice = writingSection.querySelector(
            ".admin-writing-notice"
        );

        if (oldNotice) {
            oldNotice.remove();
        }

        const notice = document.createElement("div");

        notice.className = "admin-writing-notice";

        notice.setAttribute("role", "status");

        notice.textContent = message;

        writingForm.insertAdjacentElement(
            "beforebegin",
            notice
        );

    }


    /* ساخت عناصر متنی به‌صورت امن */

    function createTextElement(tag, className, value) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        element.textContent = value;

        return element;

    }


    /* کوتاه کردن متن برای فهرست */

    function shortenText(value, maxLength) {

        const characters = Array.from(value);

        if (characters.length <= maxLength) {
            return value;
        }

        return characters.slice(0, maxLength).join("") + "…";

    }


    /* نمایش فهرست دلنوشته‌ها */

    function renderWritings() {

        writingList.replaceChildren();

        const searchValue = writingSearch.value
            .trim()
            .toLowerCase();

        const selectedCategory = writingFilter.value;

        const filteredWritings = writings.filter(
            function (writing) {

                const searchableText = [
                    writing.title,
                    writing.author,
                    writing.content,
                    writing.category
                ].join(" ").toLowerCase();

                const matchesSearch =
                    searchableText.includes(searchValue);

                const matchesCategory =
                    selectedCategory === "all" ||
                    writing.category === selectedCategory;

                return matchesSearch && matchesCategory;

            }
        );


        /* به‌روزرسانی تعدادها */

        writingTotal.textContent =
            toPersianNumber(writings.length);

        if (dashboardWritingCount) {

            dashboardWritingCount.textContent =
                toPersianNumber(writings.length);

        }


        /* وضعیت فهرست خالی */

        writingEmpty.hidden = writings.length !== 0;

        writingNoResult.hidden =
            writings.length === 0 ||
            filteredWritings.length !== 0;


        /* ساخت کارت دلنوشته‌ها */

        filteredWritings.forEach(function (writing) {

            const card = document.createElement("article");

            card.className = "admin-writing-item";

            const header = document.createElement("div");

            header.className = "admin-writing-item-header";

            const title = createTextElement(
                "h3",
                "",
                writing.title
            );

            const category = createTextElement(
                "span",
                "admin-category-tag",
                writing.category
            );

            const content = createTextElement(
                "p",
                "admin-writing-item-content",
                shortenText(writing.content, 250)
            );

            const footer = document.createElement("div");

            footer.className = "admin-writing-item-footer";

            const author = createTextElement(
                "span",
                "",
                "نویسنده: " + writing.author
            );

            const date = createTextElement(
                "span",
                "",
                formatDate(writing.createdAt)
            );

            const length = createTextElement(
                "span",
                "",
                toPersianNumber(writing.content.length) +
                " کاراکتر"
            );

            /* دکمه‌های مدیریت */

const actions = document.createElement("div");

actions.className = "admin-writing-item-actions";


/* دکمه ویرایش */

const editButton = createTextElement(
    "button",
    "admin-edit-btn",
    "ویرایش"
);

editButton.type = "button";

editButton.setAttribute(
    "aria-label",
    "ویرایش " + writing.title
);

editButton.addEventListener("click", function () {
    startEditing(writing.id);
});


/* دکمه حذف */

const deleteButton = createTextElement(
    "button",
    "admin-delete-btn",
    "حذف"
);

deleteButton.type = "button";

deleteButton.setAttribute(
    "aria-label",
    "حذف " + writing.title
);

deleteButton.addEventListener("click", function () {
    openDeleteModal(writing.id, deleteButton);
});


/* قرار دادن دکمه‌ها در کارت */

actions.append(editButton, deleteButton);

header.append(title, category);

footer.append(author, date, length);

card.append(header, content, footer, actions);

writingList.appendChild(card);
        });

    }

/* =================================
   شروع ویرایش دلنوشته
================================= */

function startEditing(id) {

    const writing = writings.find(function (item) {
        return item.id === id;
    });

    if (!writing) {
        showNotice("دلنوشته موردنظر پیدا نشد.");
        return;
    }

    editingId = id;

    writingTitle.value = writing.title;

    writingAuthor.value = writing.author;

    writingCategory.value = writing.category;

    writingContent.value = writing.content;


    /* تغییر ظاهر فرم */

    formTitle.textContent = "ویرایش دلنوشته";

    formDescription.textContent =
        "تغییرات دلنوشته را در این قسمت انجام بده.";

    submitButton.textContent = "ذخیره تغییرات";

    cancelEditButton.hidden = false;

    writingFormCard.classList.add("editing");


    /* به‌روزرسانی پیش‌نمایش */

    updatePreview();


    /* انتقال به فرم */

    writingFormCard.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    writingTitle.focus({ preventScroll: true });

}


/* =================================
   خروج از حالت ویرایش
================================= */

function resetEditingForm() {

    editingId = null;

    writingForm.reset();

    formTitle.textContent = "دلنوشته جدید";

    formDescription.textContent =
        "یک متن تازه به دنیای نجوا اضافه کن.";

    submitButton.textContent = "ذخیره دلنوشته";

    cancelEditButton.hidden = true;

    writingFormCard.classList.remove("editing");

    updatePreview();

}


/* انصراف از ویرایش */

cancelEditButton.addEventListener("click", function () {

    resetEditingForm();

    showNotice("ویرایش لغو شد. اطلاعات ذخیره‌شده تغییری نکرد.");

});
    /* ثبت دلنوشته جدید */
/* =================================
   ثبت یا ویرایش دلنوشته
================================= */

writingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = writingTitle.value.trim();

    const author = writingAuthor.value.trim();

    const category = writingCategory.value;

    const content = writingContent.value.trim();


    /* جلوگیری از ثبت اطلاعات خالی */

    if (!title || !content) {

        showNotice(
            "لطفاً عنوان و متن دلنوشته را وارد کن."
        );

        return;

    }


    const wasEditing = editingId !== null;

    let updatedWritings;


    /* حالت ویرایش */

    if (wasEditing) {

        const exists = writings.some(function (item) {
            return item.id === editingId;
        });

        if (!exists) {

            showNotice("دلنوشته موردنظر پیدا نشد.");

            return;

        }

        updatedWritings = writings.map(function (item) {

            if (item.id !== editingId) {
                return item;
            }

            return {

                ...item,

                title: title,

                author: author || "نویسنده نجوا",

                category: category,

                content: content,

                updatedAt: new Date().toISOString()

            };

        });

    }


    /* حالت افزودن دلنوشته جدید */

    else {

        const newWriting = {

            id: Date.now().toString(),

            title: title,

            author: author || "نویسنده نجوا",

            category: category,

            content: content,

            createdAt: new Date().toISOString()

        };

        updatedWritings = [
            newWriting,
            ...writings
        ];

    }


    /* ذخیره اطلاعات */

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updatedWritings)
        );

    } catch (error) {

        console.error(
            "خطا در ذخیره دلنوشته:",
            error
        );

        showNotice(
            "ذخیره انجام نشد. فضای ذخیره‌سازی مرورگر را بررسی کن."
        );

        return;

    }


    /* تغییر اطلاعات فقط پس از ذخیره موفق */

    writings = updatedWritings;

    resetEditingForm();

    renderWritings();

    if (wasEditing) {

        showNotice("تغییرات دلنوشته با موفقیت ذخیره شد.");

    } else {

        showNotice("دلنوشته با موفقیت ذخیره شد.");

    }

});
/* =================================
   باز کردن پنجره حذف
================================= */

function openDeleteModal(id, triggerButton) {

    const writing = writings.find(function (item) {
        return item.id === id;
    });

    if (!writing) {

        showNotice("دلنوشته موردنظر پیدا نشد.");

        return;

    }

    deletingId = id;

    lastFocusedDeleteButton = triggerButton;

    deleteWritingName.textContent = writing.title;

    deleteModal.hidden = false;

    document.body.style.overflow = "hidden";

    cancelDeleteButton.focus();

}


/* =================================
   بستن پنجره حذف
================================= */

function closeDeleteModal(restoreFocus = true) {

    deletingId = null;

    deleteModal.hidden = true;

    document.body.style.overflow = "";

    if (
        restoreFocus &&
        lastFocusedDeleteButton &&
        lastFocusedDeleteButton.isConnected
    ) {

        lastFocusedDeleteButton.focus();

    }

    lastFocusedDeleteButton = null;

}


/* دکمه انصراف */

cancelDeleteButton.addEventListener("click", function () {

    closeDeleteModal();

});


/* کلیک بیرون پنجره */

deleteModal
    .querySelector("[data-close-delete]")
    .addEventListener("click", function () {

        closeDeleteModal();

    });


/* بستن پنجره با دکمه Escape */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && !deleteModal.hidden) {

        closeDeleteModal();

    }

});


/* =================================
   حذف دائمی دلنوشته
================================= */

confirmDeleteButton.addEventListener("click", function () {

    if (deletingId === null) {
        return;
    }

    const idToDelete = deletingId;

    const updatedWritings = writings.filter(
        function (item) {

            return item.id !== idToDelete;

        }
    );


    /* اگر دلنوشته وجود نداشت */

    if (updatedWritings.length === writings.length) {

        closeDeleteModal();

        showNotice("دلنوشته موردنظر پیدا نشد.");

        return;

    }


    /* جلوگیری از کلیک چندباره */

    confirmDeleteButton.disabled = true;


    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updatedWritings)
        );

    } catch (error) {

        console.error("خطا در حذف دلنوشته:", error);

        confirmDeleteButton.disabled = false;

        closeDeleteModal();

        showNotice("حذف انجام نشد. دوباره امتحان کن.");

        return;

    }


    /* به‌روزرسانی اطلاعات */

    writings = updatedWritings;


    /* اگر همان دلنوشته در حال ویرایش بود */

    if (editingId === idToDelete) {

        resetEditingForm();

    }


    /* بستن پنجره و بازسازی فهرست */

    closeDeleteModal(false);

    renderWritings();

    confirmDeleteButton.disabled = false;

    showNotice("دلنوشته با موفقیت حذف شد.");

});
    /* جست‌وجو و فیلتر */

    writingSearch.addEventListener(
        "input",
        renderWritings
    );

    writingFilter.addEventListener(
        "change",
        renderWritings
    );


    /* اجرای اولیه */

    updatePreview();

    renderWritings();

});


/* =========================================
   بخش سوم: مدیریت رادیو نجوا
   پشتیبانی از IndexedDB و انتخاب فایل
========================================= */

const MUSIC_STORAGE_KEY = "najvaMusicTracks";
const MUSIC_DB_NAME = "najvaMusicDB";
const MUSIC_DB_VERSION = 1;
const MUSIC_STORE_NAME = "media";

const defaultAdminTracks = [
    {
        id: "najva_track_1",
        title: "سایه‌ی عشق",
        artist: "هایده",
        src: "assets/music/track1.mp3",
        cover: "assets/music/covers/cover1.jpg"
    },
    {
        id: "najva_track_2",
        title: "بهانه",
        artist: "انو شیروان روحانی",
        src: "assets/music/track2.mp3",
        cover: "assets/music/covers/cover2.jpg"
    },
    {
        id: "najva_track_3",
        title: "کاش",
        artist: "مهستی",
        src: "assets/music/track3.mp3",
        cover: "assets/music/covers/cover3.jpg"
    }
];


/* =========================================
   1. پایگاه داده فایل‌ها
========================================= */

function openMusicDatabase() {
    return new Promise((resolve, reject) => {

        if (!window.indexedDB) {
            reject(new Error("مرورگر از پایگاه داده پشتیبانی نمی‌کند."));
            return;
        }

        const request = indexedDB.open(
            MUSIC_DB_NAME,
            MUSIC_DB_VERSION
        );

        request.onupgradeneeded = function () {
            const db = request.result;

            if (!db.objectStoreNames.contains(MUSIC_STORE_NAME)) {
                db.createObjectStore(
                    MUSIC_STORE_NAME,
                    { keyPath: "id" }
                );
            }
        };

        request.onsuccess = function () {
            resolve(request.result);
        };

        request.onerror = function () {
            reject(request.error);
        };

        request.onblocked = function () {
            reject(
                new Error("اتصال پایگاه داده مسدود شده است.")
            );
        };
    });
}


async function saveMusicMedia(id, file) {
    const db = await openMusicDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            MUSIC_STORE_NAME,
            "readwrite"
        );

        transaction.objectStore(MUSIC_STORE_NAME).put({
            id: id,
            file: file
        });

        transaction.oncomplete = function () {
            db.close();
            resolve();
        };

        transaction.onerror = function () {
            db.close();
            reject(transaction.error);
        };

        transaction.onabort = function () {
            db.close();
            reject(transaction.error);
        };
    });
}


async function getMusicMedia(id) {
    const db = await openMusicDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            MUSIC_STORE_NAME,
            "readonly"
        );

        const request = transaction
            .objectStore(MUSIC_STORE_NAME)
            .get(id);

        request.onsuccess = function () {
            resolve(request.result?.file || null);
        };

        request.onerror = function () {
            reject(request.error);
        };

        transaction.oncomplete = function () {
            db.close();
        };
    });
}


async function deleteMusicMedia(id) {
    if (!id) return;

    const db = await openMusicDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            MUSIC_STORE_NAME,
            "readwrite"
        );

        transaction.objectStore(MUSIC_STORE_NAME).delete(id);

        transaction.oncomplete = function () {
            db.close();
            resolve();
        };

        transaction.onerror = function () {
            db.close();
            reject(transaction.error);
        };

        transaction.onabort = function () {
            db.close();
            reject(transaction.error);
        };
    });
}


/* =========================================
   2. مدیریت اطلاعات آهنگ‌ها
========================================= */

function loadAdminMusicTracks() {
    try {
        const saved = localStorage.getItem(MUSIC_STORAGE_KEY);

        if (saved === null) {
            return defaultAdminTracks.map(track => ({ ...track }));
        }

        const parsed = JSON.parse(saved);

        if (!Array.isArray(parsed)) {
            return defaultAdminTracks.map(track => ({ ...track }));
        }

        return parsed;

    } catch (error) {
        console.error("خطا در خواندن آهنگ‌ها:", error);
        return defaultAdminTracks.map(track => ({ ...track }));
    }
}


function saveAdminMusicTracks(tracks) {
    localStorage.setItem(
        MUSIC_STORAGE_KEY,
        JSON.stringify(tracks)
    );
}


function createMusicId() {
    if (window.crypto?.randomUUID) {
        return crypto.randomUUID();
    }

    return (
        Date.now().toString(36) +
        Math.random().toString(36).slice(2)
    );
}


function isLocalMusicPath(path) {
    return typeof path === "string" &&
        path.startsWith("najva-media:");
}


function getMediaIdFromPath(path) {
    if (!isLocalMusicPath(path)) return null;

    return path.replace("najva-media:", "");
}


/* =========================================
   3. اتصال به عناصر پنل
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const get = id => document.getElementById(id);

    const musicForm = get("adminMusicForm");

    const musicTitle =
        get("adminMusicTitle");

    const musicArtist =
        get("adminMusicArtist");

    const musicSrc =
        get("adminMusicSrc");

    const musicCover =
        get("adminMusicCover");

    const musicFile =
        get("adminMusicFile");

    const musicCoverFile =
        get("adminMusicCoverFile");

    const musicFileName =
        get("adminMusicFileName");

    const musicCoverFileName =
        get("adminMusicCoverFileName");

    const musicNotice =
        get("adminMusicNotice");

    const musicSearch =
        get("adminMusicSearch");

    const musicTotal =
        get("musicTotal") ||
        get("adminMusicTotal");

    const musicList =
        get("adminMusicList") ||
        get("adminMusicTableBody");

    const musicNoResult =
        get("adminMusicNoResult");

    const musicSubmit =
        get("adminMusicSubmit") ||
        get("adminMusicSaveBtn");

    const musicCancel =
        get("adminMusicCancel") ||
        get("adminMusicCancelEdit");

    const previewTitle =
        get("adminMusicPreviewTitle");

    const previewArtist =
        get("adminMusicPreviewArtist");

    const previewSrc =
        get("adminMusicPreviewSrc");

    const previewCover =
        get("adminMusicPreviewCover");

    const previewImage =
        get("adminMusicPreviewImage");

    const noPreviewImage =
        get("adminMusicNoPreviewImage");

    const previewAudio =
        get("adminMusicPreviewAudio");

    const audioStatus =
        get("adminMusicAudioStatus");


    const requiredMusicElements = [
        musicForm,
        musicTitle,
        musicArtist,
        musicSrc,
        musicCover,
        musicFile,
        musicCoverFile,
        musicList,
        previewAudio,
        previewImage
    ];

    if (requiredMusicElements.some(element => !element)) {
        console.warn(
            "رادیو نجوا: بعضی از عناصر پنل پیدا نشدند."
        );
        return;
    }


    let adminTracks = loadAdminMusicTracks();

    let editingTrackId = null;

    let audioObjectURL = null;
    let coverObjectURL = null;

    let audioPreviewToken = 0;
    let coverPreviewToken = 0;

    let currentPreviewAudio = "";
    let currentPreviewCover = "";


    /* =====================================
       4. توابع کمکی
    ===================================== */

    function setText(element, value) {
        if (element) {
            element.textContent = value;
        }
    }


    function persianNumber(number) {
        return String(number).replace(
            /\d/g,
            digit => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]
        );
    }


    function showMusicNotice(message, type = "success") {
        if (!musicNotice) {
            console.log(message);
            return;
        }

        musicNotice.textContent = message;

        musicNotice.style.display = "block";

        musicNotice.style.color =
            type === "error" ? "#ff7777" : "#65d9a1";
    }


    function clearMusicNotice() {
        if (!musicNotice) return;

        musicNotice.textContent = "";
        musicNotice.style.display = "none";
    }


    function createElement(tag, className, text) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;
    }


    function normalizeText(value) {
        return String(value || "")
            .replace(/ي/g, "ی")
            .replace(/ك/g, "ک")
            .trim()
            .toLowerCase();
    }


    /* =====================================
       5. مدیریت حافظه پیش‌نمایش
    ===================================== */

    function revokeAudioURL() {
        if (audioObjectURL) {
            URL.revokeObjectURL(audioObjectURL);
            audioObjectURL = null;
        }
    }


    function revokeCoverURL() {
        if (coverObjectURL) {
            URL.revokeObjectURL(coverObjectURL);
            coverObjectURL = null;
        }
    }


    function clearAudioPreview() {
        audioPreviewToken++;

        previewAudio.pause();
        previewAudio.removeAttribute("src");
        previewAudio.load();

        revokeAudioURL();

        currentPreviewAudio = "";

        setText(audioStatus, "آهنگی انتخاب نشده است");
    }


    function clearCoverPreview() {
        coverPreviewToken++;

        previewImage.hidden = true;
        previewImage.removeAttribute("src");

        revokeCoverURL();

        currentPreviewCover = "";

        if (noPreviewImage) {
            noPreviewImage.hidden = false;
        }
    }


    function displayAudioBlob(file) {
        clearAudioPreview();

        audioObjectURL = URL.createObjectURL(file);

        previewAudio.src = audioObjectURL;
        previewAudio.load();

        setText(audioStatus, "فایل موسیقی آماده پخش است");
    }


    function displayCoverBlob(file) {
        clearCoverPreview();

        coverObjectURL = URL.createObjectURL(file);

        previewImage.src = coverObjectURL;
        previewImage.hidden = false;

        if (noPreviewImage) {
            noPreviewImage.hidden = true;
        }
    }


    /* =====================================
       6. پیش‌نمایش فایل موسیقی
    ===================================== */

    async function updateAudioPreview(path) {

        const selectedFile = musicFile.files[0];

        const key = selectedFile
            ? "file:" + selectedFile.name + ":" + selectedFile.lastModified
            : path;

        if (key === currentPreviewAudio) return;

        clearAudioPreview();

        currentPreviewAudio = key;

        const token = audioPreviewToken;

        if (selectedFile) {
            displayAudioBlob(selectedFile);
            currentPreviewAudio = key;
            return;
        }

        if (!path) return;

        if (isLocalMusicPath(path)) {
            setText(audioStatus, "در حال خواندن فایل ذخیره‌شده...");

            try {
                const file = await getMusicMedia(
                    getMediaIdFromPath(path)
                );

                if (token !== audioPreviewToken) return;

                if (!file) {
                    setText(
                        audioStatus,
                        "فایل ذخیره‌شده پیدا نشد"
                    );
                    return;
                }

                displayAudioBlob(file);
                currentPreviewAudio = key;

            } catch (error) {
                console.error(error);

                if (token === audioPreviewToken) {
                    setText(audioStatus, "خطا در خواندن فایل");
                }
            }

            return;
        }

        previewAudio.src = path;
        previewAudio.load();

        setText(audioStatus, "مسیر دستی برای پخش آماده است");
    }


    /* =====================================
       7. پیش‌نمایش تصویر کاور
    ===================================== */

    async function updateCoverPreview(path) {

        const selectedFile = musicCoverFile.files[0];

        const key = selectedFile
            ? "file:" + selectedFile.name + ":" + selectedFile.lastModified
            : path;

        if (key === currentPreviewCover) return;

        clearCoverPreview();

        currentPreviewCover = key;

        const token = coverPreviewToken;

        if (selectedFile) {
            displayCoverBlob(selectedFile);
            currentPreviewCover = key;
            return;
        }

        if (!path) return;

        if (isLocalMusicPath(path)) {
            try {
                const file = await getMusicMedia(
                    getMediaIdFromPath(path)
                );

                if (token !== coverPreviewToken) return;

                if (file) {
                    displayCoverBlob(file);
                    currentPreviewCover = key;
                }

            } catch (error) {
                console.error("خطا در خواندن کاور:", error);
            }

            return;
        }

        previewImage.src = path;
        previewImage.hidden = false;

        if (noPreviewImage) {
            noPreviewImage.hidden = true;
        }
    }


    previewImage.addEventListener("error", function () {
        previewImage.hidden = true;

        if (noPreviewImage) {
            noPreviewImage.hidden = false;
        }
    });


    previewAudio.addEventListener("error", function () {
        if (previewAudio.getAttribute("src")) {
            setText(
                audioStatus,
                "فایل قابل پخش نیست یا مسیر آن اشتباه است"
            );
        }
    });


    /* =====================================
       8. به‌روزرسانی پیش‌نمایش
    ===================================== */

    function updateMusicPreview() {

        const title = musicTitle.value.trim();
        const artist = musicArtist.value.trim();
        const src = musicSrc.value.trim();
        const cover = musicCover.value.trim();

        setText(
            previewTitle,
            title || "نام آهنگ"
        );

        setText(
            previewArtist,
            artist || "نام خواننده"
        );

        setText(
            previewSrc,
            musicFile.files[0]
                ? musicFile.files[0].name
                : src || "مسیر فایل موسیقی"
        );

        setText(
            previewCover,
            musicCoverFile.files[0]
                ? musicCoverFile.files[0].name
                : cover || "بدون تصویر"
        );

        updateAudioPreview(src);
        updateCoverPreview(cover);
    }


    musicTitle.addEventListener(
        "input",
        updateMusicPreview
    );

    musicArtist.addEventListener(
        "input",
        updateMusicPreview
    );

    musicSrc.addEventListener("input", function () {
        if (musicFile.files[0]) {
            musicFile.value = "";
            setText(musicFileName, "هیچ فایلی انتخاب نشده");
        }

        updateMusicPreview();
    });

    musicCover.addEventListener("input", function () {
        if (musicCoverFile.files[0]) {
            musicCoverFile.value = "";
            setText(
                musicCoverFileName,
                "هیچ تصویری انتخاب نشده"
            );
        }

        updateMusicPreview();
    });


    musicFile.addEventListener("change", function () {

        const file = musicFile.files[0];

        if (file) {
            musicSrc.value = "";

            setText(musicFileName, file.name);
        } else {
            setText(
                musicFileName,
                "هیچ فایلی انتخاب نشده"
            );
        }

        updateMusicPreview();
    });


    musicCoverFile.addEventListener("change", function () {

        const file = musicCoverFile.files[0];

        if (file) {
            musicCover.value = "";

            setText(musicCoverFileName, file.name);
        } else {
            setText(
                musicCoverFileName,
                "هیچ تصویری انتخاب نشده"
            );
        }

        updateMusicPreview();
    });


    /* =====================================
       9. پاک‌سازی فرم
    ===================================== */

    function resetMusicForm() {

        editingTrackId = null;

        musicForm.reset();

        musicTitle.value = "";
        musicArtist.value = "";
        musicSrc.value = "";
        musicCover.value = "";
        musicFile.value = "";
        musicCoverFile.value = "";

        setText(
            musicFileName,
            "هیچ فایلی انتخاب نشده"
        );

        setText(
            musicCoverFileName,
            "هیچ تصویری انتخاب نشده"
        );

        setText(
            musicSubmit,
            "افزودن آهنگ"
        );

        if (musicCancel) {
            musicCancel.hidden = true;
        }

        clearAudioPreview();
        clearCoverPreview();

        updateMusicPreview();
    }


    /* =====================================
       10. نمایش فهرست آهنگ‌ها
    ===================================== */

    function renderAdminMusic() {

        const search = normalizeText(
            musicSearch?.value || ""
        );

        const filteredTracks = adminTracks.filter(track => {

            const searchableText = normalizeText(
                track.title + " " + track.artist
            );

            return searchableText.includes(search);
        });

        musicList.replaceChildren();

        if (musicTotal) {
            musicTotal.textContent = persianNumber(
                adminTracks.length
            );
        }

        if (musicNoResult) {
            musicNoResult.hidden =
                filteredTracks.length !== 0;
        }


        filteredTracks.forEach(function (track, index) {

            const row = createElement(
                "div",
                "admin-music-item"
            );

            const information = createElement(
                "div",
                "admin-music-info"
            );

            const number = createElement(
                "span",
                "admin-music-number",
                persianNumber(index + 1)
            );

            const title = createElement(
                "strong",
                "admin-music-title",
                track.title
            );

            const artist = createElement(
                "span",
                "admin-music-artist",
                track.artist
            );

            const actions = createElement(
                "div",
                "admin-music-actions"
            );

            const editButton = createElement(
                "button",
                "admin-music-edit",
                "ویرایش"
            );

            const deleteButton = createElement(
                "button",
                "admin-music-delete",
                "حذف"
            );

            editButton.type = "button";
            deleteButton.type = "button";

            editButton.addEventListener(
                "click",
                function () {
                    editMusicTrack(track.id);
                }
            );

            deleteButton.addEventListener(
                "click",
                function () {
                    deleteMusicTrack(track.id);
                }
            );

            information.append(
                title,
                artist
            );

            actions.append(
                editButton,
                deleteButton
            );

            row.append(
                number,
                information,
                actions
            );

            musicList.append(row);
        });
    }


    /* =====================================
       11. افزودن و ویرایش آهنگ
    ===================================== */

    musicForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            clearMusicNotice();

            const title = musicTitle.value.trim();
            const artist = musicArtist.value.trim();

            let src = musicSrc.value.trim();
            let cover = musicCover.value.trim();

            const audioFile = musicFile.files[0];
            const coverFile = musicCoverFile.files[0];

            if (!title || !artist) {
                showMusicNotice(
                    "نام آهنگ و خواننده را وارد کن.",
                    "error"
                );
                return;
            }

            if (!src && !audioFile) {
                showMusicNotice(
                    "فایل موسیقی یا مسیر آن را وارد کن.",
                    "error"
                );
                return;
            }


            const oldTrack = adminTracks.find(
                track => track.id === editingTrackId
            );

            const trackId =
                editingTrackId || createMusicId();

            const newMediaIds = [];

            if (musicSubmit) {
                musicSubmit.disabled = true;
                setText(musicSubmit, "در حال ذخیره...");
            }


            try {

                /* ذخیره فایل موسیقی */

                if (audioFile) {

                    const mediaId =
                        "audio_" + createMusicId();

                    await saveMusicMedia(
                        mediaId,
                        audioFile
                    );

                    newMediaIds.push(mediaId);

                    src = "najva-media:" + mediaId;
                }


                /* ذخیره تصویر کاور */

                if (coverFile) {

                    const mediaId =
                        "cover_" + createMusicId();

                    await saveMusicMedia(
                        mediaId,
                        coverFile
                    );

                    newMediaIds.push(mediaId);

                    cover = "najva-media:" + mediaId;
                }


                const newTrack = {
                    id: trackId,
                    title: title,
                    artist: artist,
                    src: src,
                    cover: cover
                };


                let updatedTracks;

                if (editingTrackId) {

                    updatedTracks = adminTracks.map(
                        track =>
                            track.id === editingTrackId
                                ? newTrack
                                : track
                    );

                } else {

                    updatedTracks = [
                        ...adminTracks,
                        newTrack
                    ];
                }


                /* ثبت اطلاعات فقط بعد از ذخیره فایل */

                saveAdminMusicTracks(updatedTracks);

                adminTracks = updatedTracks;


                /* حذف فایل‌های قدیمی پس از موفقیت */

                if (oldTrack) {

                    const oldPaths = [
                        oldTrack.src,
                        oldTrack.cover
                    ];

                    const newPaths = [
                        newTrack.src,
                        newTrack.cover
                    ];

                    for (const path of oldPaths) {

                        if (
                            isLocalMusicPath(path) &&
                            !newPaths.includes(path)
                        ) {
                            try {
                                await deleteMusicMedia(
                                    getMediaIdFromPath(path)
                                );
                            } catch (error) {
                                console.warn(
                                    "فایل قدیمی پاک نشد:",
                                    error
                                );
                            }
                        }
                    }
                }


                const message = editingTrackId
                    ? "آهنگ با موفقیت ویرایش شد."
                    : "آهنگ با موفقیت اضافه شد.";


                resetMusicForm();

                renderAdminMusic();

                showMusicNotice(message);

            } catch (error) {

                console.error(
                    "خطا در ذخیره آهنگ:",
                    error
                );

                /* پاک‌سازی فایل‌های جدید در صورت شکست ثبت */

                for (const mediaId of newMediaIds) {
                    try {
                        await deleteMusicMedia(mediaId);
                    } catch (cleanupError) {
                        console.warn(cleanupError);
                    }
                }

                showMusicNotice(
                    "ذخیره انجام نشد. حجم فایل یا فضای مرورگر را بررسی کن.",
                    "error"
                );

            } finally {

                if (musicSubmit) {
                    musicSubmit.disabled = false;

                    setText(
                        musicSubmit,
                        editingTrackId
                            ? "ذخیره تغییرات"
                            : "افزودن آهنگ"
                    );
                }
            }
        }
    );


    /* =====================================
       12. ویرایش آهنگ
    ===================================== */

    function editMusicTrack(id) {

        const track = adminTracks.find(
            item => item.id === id
        );

        if (!track) return;

        editingTrackId = id;

        musicTitle.value = track.title;
        musicArtist.value = track.artist;
        musicSrc.value = track.src;
        musicCover.value = track.cover || "";

        musicFile.value = "";
        musicCoverFile.value = "";

        setText(
            musicFileName,
            isLocalMusicPath(track.src)
                ? "فایل قبلی ذخیره شده است"
                : "مسیر دستی"
        );

        setText(
            musicCoverFileName,
            isLocalMusicPath(track.cover)
                ? "تصویر قبلی ذخیره شده است"
                : "هیچ تصویری انتخاب نشده"
        );

        setText(
            musicSubmit,
            "ذخیره تغییرات"
        );

        if (musicCancel) {
            musicCancel.hidden = false;
        }

        clearMusicNotice();

        updateMusicPreview();

        musicForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }


    /* =====================================
       13. حذف آهنگ
    ===================================== */

    async function deleteMusicTrack(id) {

        const track = adminTracks.find(
            item => item.id === id
        );

        if (!track) return;

        const confirmed = window.confirm(
            `آیا از حذف آهنگ «${track.title}» مطمئنی؟`
        );

        if (!confirmed) return;

        try {

            const updatedTracks = adminTracks.filter(
                item => item.id !== id
            );

            saveAdminMusicTracks(updatedTracks);

            adminTracks = updatedTracks;

            if (editingTrackId === id) {
                resetMusicForm();
            }

            renderAdminMusic();

            showMusicNotice("آهنگ حذف شد.");


            const paths = [
                track.src,
                track.cover
            ];

            for (const path of paths) {

                if (isLocalMusicPath(path)) {
                    try {
                        await deleteMusicMedia(
                            getMediaIdFromPath(path)
                        );
                    } catch (error) {
                        console.warn(
                            "فایل مربوط به آهنگ پاک نشد:",
                            error
                        );
                    }
                }
            }

        } catch (error) {

            console.error(error);

            showMusicNotice(
                "حذف آهنگ انجام نشد.",
                "error"
            );
        }
    }


    /* =====================================
       14. جست‌وجو و لغو ویرایش
    ===================================== */

    if (musicSearch) {
        musicSearch.addEventListener(
            "input",
            renderAdminMusic
        );
    }


    if (musicCancel) {
        musicCancel.addEventListener(
            "click",
            function () {
                resetMusicForm();
                clearMusicNotice();
            }
        );
    }


    /* =====================================
       15. اجرای اولیه
    ===================================== */

    if (musicCancel) {
        musicCancel.hidden = true;
    }

    renderAdminMusic();

    updateMusicPreview();

});
/* =========================================
   بخش پنجم: مدیریت پیام‌های کاربران نجوا
========================================= */

(function () {

    /* 1. کلید ذخیره‌سازی پیام‌ها */

    const MESSAGES_KEY = "najvaContactMessages";


    /* 2. دریافت عناصر HTML */

    const messagesTotal =
        document.getElementById("adminMessagesTotal");

    const messagesUnread =
        document.getElementById("adminMessagesUnread");

    const messagesRead =
        document.getElementById("adminMessagesRead");

    const messagesSearch =
        document.getElementById("adminMessagesSearch");

    const messagesFilter =
        document.getElementById("adminMessagesFilter");

    const messagesNotice =
        document.getElementById("adminMessagesNotice");

    const messagesList =
        document.getElementById("adminMessagesList");

    const messagesEmpty =
        document.getElementById("adminMessagesEmpty");

    const messagesNoResult =
        document.getElementById("adminMessagesNoResult");

    const messageDetails =
        document.getElementById("adminMessageDetails");

    const messageSender =
        document.getElementById("adminMessageSender");

    const messageEmail =
        document.getElementById("adminMessageEmail");

    const messageDate =
        document.getElementById("adminMessageDate");

    const messageContent =
        document.getElementById("adminMessageContent");

    const messageClose =
        document.getElementById("adminMessageClose");

    const messageDelete =
        document.getElementById("adminMessageDelete");


    /* 3. جلوگیری از خطا در صورت نبود عناصر */

    if (!messagesList) {
        return;
    }


    /* 4. متغیرهای اصلی */

    let selectedMessageId = null;

    let searchValue = "";

    let filterValue = "all";


    /* 5. خواندن پیام‌ها از مرورگر */

    function getMessages() {

        try {

            const data =
                localStorage.getItem(MESSAGES_KEY);

            if (!data) {
                return [];
            }

            const messages = JSON.parse(data);

            if (!Array.isArray(messages)) {
                return [];
            }

            return messages;

        } catch (error) {

            console.error(
                "خطا در دریافت پیام‌ها:",
                error
            );

            return [];
        }
    }


    /* 6. ذخیره پیام‌ها */

    function saveMessages(messages) {

        try {

            localStorage.setItem(
                MESSAGES_KEY,
                JSON.stringify(messages)
            );

            return true;

        } catch (error) {

            console.error(
                "خطا در ذخیره پیام‌ها:",
                error
            );

            return false;
        }
    }


    /* 7. تبدیل اعداد به فارسی */

    function toPersianNumber(number) {

        return String(number).replace(
            /[0-9]/g,
            function (digit) {
                return "۰۱۲۳۴۵۶۷۸۹"[digit];
            }
        );
    }


    /* 8. نمایش اعلان */

    let noticeTimer = null;

    function showNotice(text, type = "success") {

        if (!messagesNotice) {
            return;
        }

        messagesNotice.textContent = text;

        messagesNotice.className =
            "admin-message-notice " + type;

        messagesNotice.hidden = false;

        clearTimeout(noticeTimer);

        noticeTimer = setTimeout(function () {

            messagesNotice.hidden = true;

        }, 3500);
    }


    /* 9. دریافت عنوان فارسی موضوع */

    function getSubjectTitle(subject) {

        const subjects = {

            suggestion: "پیشنهاد",

            criticism: "انتقاد",

            question: "سؤال",

            cooperation: "همکاری",

            complaint: "شکایت",

            support: "پشتیبانی",

            other: "سایر موارد",

            feedback: "بازخورد"

        };

        return subjects[subject]
            || subject
            || "بدون موضوع";
    }


    /* 10. بررسی خوانده شدن پیام */

    function isUnread(message) {

        return message.status === "new"
            || message.status === "unread"
            || !message.status;
    }


    /* 11. به‌روزرسانی آمار */

    function updateStatistics() {

        const messages = getMessages();

        const total = messages.length;

        const unread = messages.filter(
            function (message) {

                return isUnread(message);
            }
        ).length;

        const read = total - unread;

        if (messagesTotal) {

            messagesTotal.textContent =
                toPersianNumber(total);
        }

        if (messagesUnread) {

            messagesUnread.textContent =
                toPersianNumber(unread);
        }

        if (messagesRead) {

            messagesRead.textContent =
                toPersianNumber(read);
        }
    }


    /* 12. جست‌وجو و فیلتر پیام‌ها */

    function getFilteredMessages() {

        const messages = getMessages();

        return messages.filter(
            function (message) {

                const searchableText = [

                    message.name || "",

                    message.email || "",

                    message.subject || "",

                    getSubjectTitle(message.subject),

                    message.message || ""

                ].join(" ").toLowerCase();

                const matchesSearch =
                    searchableText.includes(
                        searchValue.toLowerCase()
                    );

                let matchesFilter = true;

                if (filterValue === "unread"
                    || filterValue === "new") {

                    matchesFilter =
                        isUnread(message);
                }

                if (filterValue === "read") {

                    matchesFilter =
                        !isUnread(message);
                }

                return matchesSearch
                    && matchesFilter;
            }
        );
    }


    /* 13. ساخت یک کارت پیام */

    function createMessageCard(message) {

        const card =
            document.createElement("article");

        card.className =
            "admin-message-card";

        if (isUnread(message)) {

            card.classList.add("unread");
        }

        if (String(selectedMessageId)
            === String(message.id)) {

            card.classList.add("active");
        }


        /* سربرگ کارت */

        const header =
            document.createElement("div");

        header.className =
            "admin-message-card-header";


        /* نام فرستنده */

        const name =
            document.createElement("strong");

        name.textContent =
            message.name || "کاربر ناشناس";


        /* وضعیت پیام */

        const status =
            document.createElement("span");

        status.className =
            "admin-message-status";

        if (isUnread(message)) {

            status.textContent =
                "خوانده‌نشده";

            status.classList.add("unread");

        } else {

            status.textContent =
                "خوانده‌شده";

            status.classList.add("read");
        }

        header.appendChild(name);

        header.appendChild(status);


        /* موضوع پیام */

        const subject =
            document.createElement("h4");

        subject.textContent =
            getSubjectTitle(message.subject);


        /* پیش‌نمایش متن */

        const preview =
            document.createElement("p");

        const text =
            message.message || "";

        preview.textContent =
            text.length > 110
                ? text.substring(0, 110) + "..."
                : text;


        /* تاریخ پیام */

        const date =
            document.createElement("small");

        date.className =
            "admin-message-date";

        date.textContent =
            message.date || "تاریخ نامشخص";


        /* دکمه مشاهده */

        const openButton =
            document.createElement("button");

        openButton.type = "button";

        openButton.className =
            "admin-message-open-btn";

        openButton.textContent =
            "مشاهده پیام";

        openButton.addEventListener(
            "click",
            function () {

                openMessage(message.id);
            }
        );


        /* افزودن عناصر به کارت */

        card.appendChild(header);

        card.appendChild(subject);

        card.appendChild(preview);

        card.appendChild(date);

        card.appendChild(openButton);


        return card;
    }


    /* 14. نمایش فهرست پیام‌ها */

    function renderMessages() {

        const allMessages = getMessages();

        const filteredMessages =
            getFilteredMessages();

        messagesList.innerHTML = "";


        /* زمانی که هیچ پیامی وجود ندارد */

        if (messagesEmpty) {

            messagesEmpty.hidden =
                allMessages.length !== 0;
        }


        /* زمانی که نتیجه جست‌وجو وجود ندارد */

        if (messagesNoResult) {

            messagesNoResult.hidden =
                allMessages.length === 0
                || filteredMessages.length !== 0;
        }


        /* ساخت کارت‌های پیام */

        filteredMessages.forEach(
            function (message) {

                const card =
                    createMessageCard(message);

                messagesList.appendChild(card);
            }
        );


        /* به‌روزرسانی آمار */

        updateStatistics();
    }


    /* 15. باز کردن پیام */

    function openMessage(id) {

        const messages = getMessages();

        const selectedMessage =
            messages.find(
                function (message) {

                    return String(message.id)
                        === String(id);
                }
            );

        if (!selectedMessage) {

            showNotice(
                "پیام موردنظر پیدا نشد.",
                "error"
            );

            return;
        }


        /* تغییر وضعیت به خوانده‌شده */

        selectedMessage.status = "read";

        const saved =
            saveMessages(messages);

        if (!saved) {

            showNotice(
                "تغییر وضعیت پیام ذخیره نشد.",
                "error"
            );

            return;
        }

        selectedMessageId = id;


        /* نمایش اطلاعات فرستنده */

        if (messageSender) {

            messageSender.textContent =
                selectedMessage.name
                || "کاربر ناشناس";
        }


        /* نمایش ایمیل */

        if (messageEmail) {

            messageEmail.textContent =
                selectedMessage.email
                || "ایمیل وارد نشده است";
        }


        /* نمایش تاریخ */

        if (messageDate) {

            messageDate.textContent =
                selectedMessage.date
                || "تاریخ نامشخص";
        }


        /* نمایش متن کامل پیام */

        if (messageContent) {

            messageContent.textContent =
                selectedMessage.message
                || "متن پیام موجود نیست.";

            messageContent.style.whiteSpace =
                "pre-wrap";

            messageContent.style.overflowWrap =
                "anywhere";
        }


        /* نمایش بخش جزئیات */

        if (messageDetails) {

            messageDetails.hidden = false;
        }


        /* نمایش مجدد کارت‌ها */

        renderMessages();
    }


    /* 16. بستن جزئیات پیام */

    function closeMessage() {

        selectedMessageId = null;

        if (messageDetails) {

            messageDetails.hidden = true;
        }

        renderMessages();
    }


    /* 17. حذف پیام */

    function deleteSelectedMessage() {

        if (selectedMessageId === null) {

            return;
        }

        const confirmed = window.confirm(
            "آیا از حذف این پیام مطمئن هستی؟"
        );

        if (!confirmed) {

            return;
        }

        const messages = getMessages();

        const updatedMessages =
            messages.filter(
                function (message) {

                    return String(message.id)
                        !== String(selectedMessageId);
                }
            );


        /* ذخیره فهرست جدید */

        const saved =
            saveMessages(updatedMessages);

        if (!saved) {

            showNotice(
                "حذف پیام انجام نشد.",
                "error"
            );

            return;
        }


        /* بستن جزئیات */

        closeMessage();


        /* نمایش پیام موفقیت */

        showNotice(
            "پیام با موفقیت حذف شد.",
            "success"
        );
    }


    /* 18. رویداد جست‌وجو */

    if (messagesSearch) {

        messagesSearch.addEventListener(
            "input",
            function () {

                searchValue =
                    this.value.trim();

                renderMessages();
            }
        );
    }


    /* 19. رویداد فیلتر */

    if (messagesFilter) {

        messagesFilter.addEventListener(
            "change",
            function () {

                filterValue = this.value;

                renderMessages();
            }
        );
    }


    /* 20. رویداد بستن پیام */

    if (messageClose) {

        messageClose.addEventListener(
            "click",
            closeMessage
        );
    }


    /* 21. رویداد حذف پیام */

    if (messageDelete) {

        messageDelete.addEventListener(
            "click",
            deleteSelectedMessage
        );
    }


    /* 22. هماهنگی خودکار بین صفحات */

    window.addEventListener(
        "storage",
        function (event) {

            if (event.key !== MESSAGES_KEY
                && event.key !== null) {

                return;
            }

            const messages = getMessages();


            /* بررسی پیام باز شده */

            if (selectedMessageId !== null) {

                const selectedMessage =
                    messages.find(
                        function (message) {

                            return String(message.id)
                                === String(selectedMessageId);
                        }
                    );

                if (!selectedMessage) {

                    closeMessage();

                } else {

                    if (messageSender) {

                        messageSender.textContent =
                            selectedMessage.name || "کاربر ناشناس";
                    }

                    if (messageEmail) {

                        messageEmail.textContent =
                            selectedMessage.email || "ایمیل وارد نشده است";
                    }

                    if (messageDate) {

                        messageDate.textContent =
                            selectedMessage.date || "تاریخ نامشخص";
                    }

                    if (messageContent) {

                        messageContent.textContent =
                            selectedMessage.message || "";
                    }
                }
            }


            /* به‌روزرسانی فهرست و آمار */

            renderMessages();
        }
    );


    /* 23. به‌روزرسانی هنگام بازگشت به صفحه */

    window.addEventListener(
        "pageshow",
        function () {

            renderMessages();
        }
    );


    /* 24. اجرای اولیه */

    closeMessage();

    renderMessages();

})();
/* =========================================
   بخش پنجم: تنظیمات سایت نجوا
========================================= */

(function () {

    "use strict";

    const settingsForm =
        document.getElementById("adminSettingsForm");

    // اگر صفحه تنظیمات وجود نداشت، کد اجرا نشود
    if (!settingsForm) {
        return;
    }


    /* =========================================
       1. تنظیمات پیش‌فرض نجوا
    ========================================= */

    const SETTINGS_KEY = "najvaSiteSettings";

    const defaultSettings = {
        siteName: "نجوا",
        slogan: "مدیریت بحران فقط چای",
        description: "",
        welcomeEnabled: true,
        welcomeText: "",
        radioEnabled: true,
        autoplay: false,
        defaultVolume: 70,
        contactEnabled: true,
        contactSuccess:
            "پیامت در این مرورگر ثبت شد. ممنون که برای نجوا نوشتی ☕",
        defaultTheme: "dark",
        accentColor: "#c99b63"
    };


    /* =========================================
       2. دریافت عناصر صفحه
    ========================================= */

    const siteName =
        document.getElementById("settingsSiteName");

    const siteSlogan =
        document.getElementById("settingsSiteSlogan");

    const siteDescription =
        document.getElementById("settingsSiteDescription");

    const welcomeEnabled =
        document.getElementById("settingsWelcomeEnabled");

    const welcomeText =
        document.getElementById("settingsWelcomeText");

    const radioEnabled =
        document.getElementById("settingsRadioEnabled");

    const autoplay =
        document.getElementById("settingsAutoplay");

    const defaultVolume =
        document.getElementById("settingsDefaultVolume");

    const volumeValue =
        document.getElementById("settingsVolumeValue");

    const contactEnabled =
        document.getElementById("settingsContactEnabled");

    const contactSuccess =
        document.getElementById("settingsContactSuccess");

    const defaultTheme =
        document.getElementById("settingsDefaultTheme");

    const accentColor =
        document.getElementById("settingsAccentColor");

    const colorSample =
        document.getElementById("settingsColorSample");

    const colorValue =
        document.getElementById("settingsColorValue");

    const settingsNotice =
        document.getElementById("adminSettingsNotice");

    const resetButton =
        document.getElementById("settingsResetDefaults");

    const exportButton =
        document.getElementById("settingsExportBackup");

    const importButton =
        document.getElementById("settingsImportBackup");

    const backupFile =
        document.getElementById("settingsBackupFile");

    const clearButton =
        document.getElementById("settingsClearData");


    /* =========================================
       3. توابع کمکی
    ========================================= */

    function toPersianNumber(number) {

        return String(number).replace(
            /[0-9]/g,
            function (digit) {
                return "۰۱۲۳۴۵۶۷۸۹"[digit];
            }
        );

    }


    function readStorage(key, fallback) {

        try {

            const data =
                localStorage.getItem(key);

            return data === null
                ? fallback
                : JSON.parse(data);

        } catch (error) {

            console.error(
                "خطا در خواندن اطلاعات:",
                error
            );

            return fallback;

        }

    }


    function writeStorage(key, value) {

        try {

            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

            return true;

        } catch (error) {

            console.error(
                "خطا در ذخیره اطلاعات:",
                error
            );

            return false;

        }

    }


    function showNotice(message, isError = false) {

        settingsNotice.textContent = message;

        settingsNotice.style.display = "block";

        settingsNotice.style.color =
            isError ? "#ef7777" : "#6dbb91";

        settingsNotice.style.borderColor =
            isError ? "#ef7777" : "#6dbb91";

    }


    function normalizeSettings(data) {

        const result = {
            ...defaultSettings,
            ...data
        };

        result.defaultVolume = Math.max(
            0,
            Math.min(
                100,
                Number(result.defaultVolume) || 0
            )
        );

        if (
            !/^#[0-9a-fA-F]{6}$/.test(
                result.accentColor
            )
        ) {
            result.accentColor =
                defaultSettings.accentColor;
        }

        if (
            result.defaultTheme !== "light" &&
            result.defaultTheme !== "dark"
        ) {
            result.defaultTheme = "dark";
        }

        return result;

    }


    /* =========================================
       4. دریافت تنظیمات ذخیره‌شده
    ========================================= */

    function getSettings() {

        const savedSettings =
            readStorage(SETTINGS_KEY, {});

        return normalizeSettings(savedSettings);

    }


    /* =========================================
       5. نمایش تنظیمات در فرم
    ========================================= */

    function fillSettingsForm(settings) {

        siteName.value =
            settings.siteName;

        siteSlogan.value =
            settings.slogan;

        siteDescription.value =
            settings.description;

        welcomeEnabled.checked =
            settings.welcomeEnabled;

        welcomeText.value =
            settings.welcomeText;

        radioEnabled.checked =
            settings.radioEnabled;

        autoplay.checked =
            settings.autoplay;

        defaultVolume.value =
            settings.defaultVolume;

        contactEnabled.checked =
            settings.contactEnabled;

        contactSuccess.value =
            settings.contactSuccess;

        defaultTheme.value =
            settings.defaultTheme;

        accentColor.value =
            settings.accentColor;

        updateVolumePreview();

        updateColorPreview();

    }


    /* =========================================
       6. پیش‌نمایش میزان صدا
    ========================================= */

    function updateVolumePreview() {

        volumeValue.textContent =
            toPersianNumber(defaultVolume.value)
            + "٪";

    }


    defaultVolume.addEventListener(
        "input",
        updateVolumePreview
    );


    /* =========================================
       7. پیش‌نمایش رنگ سایت
    ========================================= */

    function updateColorPreview() {

        const color =
            accentColor.value;

        colorSample.style.backgroundColor =
            color;

        colorValue.textContent =
            color.toUpperCase();

    }


    accentColor.addEventListener(
        "input",
        updateColorPreview
    );


    /* =========================================
       8. دریافت اطلاعات فعلی فرم
    ========================================= */

    function collectSettings() {

        return {

            siteName:
                siteName.value.trim(),

            slogan:
                siteSlogan.value.trim(),

            description:
                siteDescription.value.trim(),

            welcomeEnabled:
                welcomeEnabled.checked,

            welcomeText:
                welcomeText.value.trim(),

            radioEnabled:
                radioEnabled.checked,

            autoplay:
                autoplay.checked,

            defaultVolume:
                Number(defaultVolume.value),

            contactEnabled:
                contactEnabled.checked,

            contactSuccess:
                contactSuccess.value.trim(),

            defaultTheme:
                defaultTheme.value,

            accentColor:
                accentColor.value

        };

    }


    /* =========================================
       9. ذخیره تنظیمات
    ========================================= */

    settingsForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const settings =
                collectSettings();

            if (settings.siteName.length < 2) {

                showNotice(
                    "نام سایت باید حداقل دو حرف داشته باشد.",
                    true
                );

                siteName.focus();

                return;

            }

            if (
                settings.contactEnabled &&
                settings.contactSuccess.length < 5
            ) {

                showNotice(
                    "متن پیام موفقیت ارتباط با ما را وارد کن.",
                    true
                );

                contactSuccess.focus();

                return;

            }

            const saved =
                writeStorage(
                    SETTINGS_KEY,
                    settings
                );

            if (!saved) {

                showNotice(
                    "تنظیمات ذخیره نشد.",
                    true
                );

                return;

            }

            showNotice(
                "تنظیمات نجوا با موفقیت ذخیره شد ☕"
            );

        }
    );


    /* =========================================
       10. بازگردانی تنظیمات پیش‌فرض
    ========================================= */

    resetButton.addEventListener(
        "click",
        function () {

            const confirmed = confirm(
                "تنظیمات به حالت اولیه برگردد؟\n\n"
                + "این کار دلنوشته‌ها، موسیقی و پیام‌ها را پاک نمی‌کند."
            );

            if (!confirmed) {
                return;
            }

            fillSettingsForm(defaultSettings);

            const saved =
                writeStorage(
                    SETTINGS_KEY,
                    defaultSettings
                );

            if (saved) {

                showNotice(
                    "تنظیمات پیش‌فرض نجوا بازگردانده شد."
                );

            } else {

                showNotice(
                    "تنظیمات ذخیره نشد.",
                    true
                );

            }

        }
    );


    /* =========================================
       11. اطلاعات قابل پشتیبان‌گیری
    ========================================= */

    const backupKeys = [

        "najvaMusicTracks",

        "najvaContactMessages",

        "najvaSiteSettings"

    ];

    /*
       در این مرحله از سه بخش بالا
       نسخه پشتیبان گرفته می‌شود.

       فایل‌های صوتی و تصاویر آپلودشده
       داخل IndexedDB در نسخه فعلی
       پشتیبان قرار نمی‌گیرند.

       کلید دلنوشته‌ها نیز فعلاً اضافه نشده
       تا نام ذخیره‌سازی آن اشتباه نباشد.
    */


    /* =========================================
       12. ساخت نسخه پشتیبان
    ========================================= */

    exportButton.addEventListener(
        "click",
        function () {

            try {

                const backup = {

                    project: "Najva",

                    version: 1,

                    createdAt:
                        new Date().toISOString(),

                    data: {}

                };

                backupKeys.forEach(
                    function (key) {

                        backup.data[key] =
                            readStorage(key, null);

                    }
                );

                const fileContent =
                    JSON.stringify(
                        backup,
                        null,
                        4
                    );

                const blob = new Blob(
                    [fileContent],
                    {
                        type:
                            "application/json;charset=utf-8"
                    }
                );

                const downloadUrl =
                    URL.createObjectURL(blob);

                const downloadLink =
                    document.createElement("a");

                const date =
                    new Date()
                        .toISOString()
                        .slice(0, 10);

                downloadLink.href =
                    downloadUrl;

                downloadLink.download =
                    "najva-backup-" + date + ".json";

                document.body.appendChild(
                    downloadLink
                );

                downloadLink.click();

                downloadLink.remove();

                setTimeout(
                    function () {
                        URL.revokeObjectURL(
                            downloadUrl
                        );
                    },
                    1000
                );

                showNotice(
                    "نسخه پشتیبان اطلاعات نجوا ساخته شد. فایل‌های صوتی، تصاویر آپلودشده و دلنوشته‌ها در این نسخه نیستند."
                );

            } catch (error) {

                console.error(error);

                showNotice(
                    "خطا در ساخت نسخه پشتیبان.",
                    true
                );

            }

        }
    );


    /* =========================================
       13. بازیابی نسخه پشتیبان
    ========================================= */

    importButton.addEventListener(
        "click",
        async function () {

            const file =
                backupFile.files[0];

            if (!file) {

                showNotice(
                    "ابتدا فایل نسخه پشتیبان را انتخاب کن.",
                    true
                );

                return;

            }

            const confirmed = confirm(
                "اطلاعات موجود در نسخه پشتیبان جایگزین اطلاعات فعلی سه بخش موسیقی، پیام‌ها و تنظیمات شود؟\n\n"
                + "فایل‌های صوتی و تصاویر بازیابی نمی‌شوند."
            );

            if (!confirmed) {
                return;
            }

            try {

                const content =
                    await file.text();

                const backup =
                    JSON.parse(content);

                if (
                    !backup ||
                    backup.project !== "Najva" ||
                    backup.version !== 1 ||
                    !backup.data ||
                    typeof backup.data !== "object"
                ) {

                    showNotice(
                        "این فایل، نسخه پشتیبان معتبر نجوا نیست.",
                        true
                    );

                    return;

                }

                const data = backup.data;

                // بررسی نوع اطلاعات قبل از بازیابی

                if (
                    data.najvaMusicTracks !== null &&
                    !Array.isArray(
                        data.najvaMusicTracks
                    )
                ) {
                    throw new Error(
                        "اطلاعات موسیقی نامعتبر است."
                    );
                }

                if (
                    data.najvaContactMessages !== null &&
                    !Array.isArray(
                        data.najvaContactMessages
                    )
                ) {
                    throw new Error(
                        "اطلاعات پیام‌ها نامعتبر است."
                    );
                }

                if (
                    data.najvaSiteSettings !== null &&
                    (
                        typeof data.najvaSiteSettings !== "object" ||
                        Array.isArray(data.najvaSiteSettings)
                    )
                ) {
                    throw new Error(
                        "اطلاعات تنظیمات نامعتبر است."
                    );
                }

                // نگهداری اطلاعات قبلی برای بازگشت
                // در صورت بروز خطای ذخیره‌سازی

                const previousData = {};

                backupKeys.forEach(
                    function (key) {

                        previousData[key] =
                            localStorage.getItem(key);

                    }
                );

                try {

                    backupKeys.forEach(
                        function (key) {

                            if (data[key] === null) {

                                localStorage.removeItem(key);

                            } else if (
                                Object.prototype.hasOwnProperty.call(
                                    data,
                                    key
                                )
                            ) {

                                localStorage.setItem(
                                    key,
                                    JSON.stringify(data[key])
                                );

                            }

                        }
                    );

                } catch (storageError) {

                    backupKeys.forEach(
                        function (key) {

                            if (previousData[key] === null) {

                                localStorage.removeItem(key);

                            } else {

                                localStorage.setItem(
                                    key,
                                    previousData[key]
                                );

                            }

                        }
                    );

                    throw storageError;

                }

                backupFile.value = "";

                showNotice(
                    "نسخه پشتیبان بازیابی شد. صفحه دوباره بارگذاری می‌شود."
                );

                setTimeout(
                    function () {
                        window.location.reload();
                    },
                    1500
                );

            } catch (error) {

                console.error(error);

                showNotice(
                    "بازیابی ناموفق بود؛ فایل یا اطلاعات آن معتبر نیست.",
                    true
                );

            }

        }
    );


    /* =========================================
       14. پاک‌سازی اطلاعات سه بخش
    ========================================= */

    clearButton.addEventListener(
        "click",
        function () {

            const confirmed = confirm(
                "آیا مطمئن هستی؟\n\n"
                + "اطلاعات ذخیره‌شده موسیقی، پیام‌ها و تنظیمات در این مرورگر پاک می‌شود.\n\n"
                + "این عملیات قابل بازگشت نیست."
            );

            if (!confirmed) {
                return;
            }

            const secondConfirm = confirm(
                "تأیید نهایی\n\n"
                + "قبل از پاک‌سازی، بهتر است نسخه پشتیبان تهیه کرده باشی.\n\n"
                + "ادامه می‌دهی؟"
            );

            if (!secondConfirm) {
                return;
            }

            try {

                backupKeys.forEach(
                    function (key) {
                        localStorage.removeItem(key);
                    }
                );

                showNotice(
                    "اطلاعات سه بخش پاک شد. صفحه دوباره بارگذاری می‌شود."
                );

                setTimeout(
                    function () {
                        window.location.reload();
                    },
                    1500
                );

            } catch (error) {

                console.error(error);

                showNotice(
                    "خطا در پاک‌سازی اطلاعات.",
                    true
                );

            }

        }
    );


    /* =========================================
       15. بارگذاری اولیه تنظیمات
    ========================================= */

    fillSettingsForm(
        getSettings()
    );

})();