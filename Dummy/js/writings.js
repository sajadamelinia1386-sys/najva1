/* =================================
   دلنوشته‌های اصلی Dummy Teahouse
================================= */

const defaultWritings = [
    {
        id: 1,
        text: `بعضی آدم‌ها را نمی‌شود فراموش کرد؛
نه به خاطر اینکه هنوز کنارمان هستند،
به خاطر اینکه بخشی از روزهای ما
برای همیشه شبیه آن‌ها شده است.`,
        author: "نجوا",
        featured: true
    },
    {
        id: 2,
        text: `آدم همیشه به یک نفر برای حرف زدن نیاز ندارد؛
گاهی فقط به کسی احتیاج دارد
که بلد باشد سکوتش را قطع نکند.`,
        author: "نجوا",
        featured: false
    },
    {
        id: 3,
        text: `زندگی آن‌قدرها هم که فکر می‌کردیم ساده نبود؛
اما هنوز می‌شود میان تمام این شلوغی‌ها،
یک استکان چای ریخت
و کمی با دنیا کنار آمد.`,
        author: "نجوا",
        featured: true
    },
    {
        id: 4,
        text: `دلتنگی عجیب است؛
نه دیده می‌شود،
نه صدایی دارد،
اما می‌تواند تمام یک روز آدم را پر کند.`,
        author: "ناشناس",
        featured: false
    },
    {
        id: 5,
        text: `قرار نبود همه چیز درست شود؛
قرار بود یاد بگیریم
درست نشدن بعضی چیزها
پایان زندگی نیست.`,
        author: "نجوا",
        featured: false
    },
    {
        id: 6,
        text: `گاهی یک سلام معمولی،
از طرف یک آدم غیرمعمولی،
می‌تواند تمام حال آدم را عوض کند.`,
        author: "ناشناس",
        featured: false
    }
];


/* =================================
   کلید مشترک پنل مدیریت و سایت
================================= */

const ADMIN_WRITINGS_KEY = "najva_admin_writings";


/* =================================
   خواندن دلنوشته‌های پنل مدیریت
================================= */

function getAdminWritings() {

    try {

        const savedData = localStorage.getItem(
            ADMIN_WRITINGS_KEY
        );

        if (!savedData) {
            return [];
        }

        const parsedData = JSON.parse(savedData);

        if (!Array.isArray(parsedData)) {
            return [];
        }

        return parsedData;

    } catch (error) {

        console.error(
            "خطا در خواندن دلنوشته‌های پنل:",
            error
        );

        return [];

    }

}


/* =================================
   تبدیل ساختار پنل به ساختار سایت
================================= */

function normalizeAdminWriting(item) {

    return {

        /*
          پیشوند admin باعث می‌شود شناسه
          نوشته‌های پنل با نوشته‌های قبلی
          سایت تداخل نداشته باشد.
        */

        id: "admin_" + String(item.id),

        title: item.title || "",

        text: item.content || "",

        author: item.author || "نویسنده نجوا",

        category: item.category || "",

        featured: false,

        createdAt: item.createdAt || "",

        updatedAt: item.updatedAt || "",

        source: "admin"

    };

}


/* =================================
   دریافت تمام دلنوشته‌های سایت
================================= */

function getAllWritings() {

    const adminWritings = getAdminWritings()

        .filter(function (item) {

            return item &&
                item.id !== undefined &&
                typeof item.content === "string";

        })

        .map(normalizeAdminWriting);


    /*
      ابتدا نوشته‌های جدید پنل نمایش
      داده می‌شوند و بعد شش نوشته اصلی.
    */

    return [
        ...adminWritings,
        ...defaultWritings
    ];

}


/* =================================
   متغیر سازگار با کدهای قبلی سایت
================================= */

const writings = getAllWritings();
/* =========================================
   بخش چهارم: مدیریت کشف کن - نجوا
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const DISCOVER_STORAGE_KEY = "najva_admin_discover";

    /* دریافت عناصر */

    const discoverForm =
        document.getElementById("adminDiscoverForm");

    const discoverText =
        document.getElementById("adminDiscoverText");

    const discoverAuthor =
        document.getElementById("adminDiscoverAuthor");

    const discoverCharCount =
        document.getElementById("adminDiscoverCharCount");

    const discoverPreviewText =
        document.getElementById("adminDiscoverPreviewText");

    const discoverPreviewAuthor =
        document.getElementById("adminDiscoverPreviewAuthor");

    const discoverSubmit =
        document.getElementById("adminDiscoverSubmit");

    const discoverCancel =
        document.getElementById("adminDiscoverCancel");

    const discoverFormTitle =
        document.getElementById("adminDiscoverFormTitle");

    const discoverFormDescription =
        document.getElementById("adminDiscoverFormDescription");

    const discoverNotice =
        document.getElementById("adminDiscoverNotice");

    const discoverTotal =
        document.getElementById("adminDiscoverTotal");

    const discoverSearch =
        document.getElementById("adminDiscoverSearch");

    const discoverList =
        document.getElementById("adminDiscoverList");

    const discoverEmpty =
        document.getElementById("adminDiscoverEmpty");

    const discoverNoResult =
        document.getElementById("adminDiscoverNoResult");


    /* جلوگیری از خطا در صورت نبودن بخش */

    if (!discoverForm || !discoverList) {
        return;
    }


    /* تبدیل اعداد به فارسی */

    function discoverPersianNumber(number) {

        return new Intl.NumberFormat("fa-IR")
            .format(number);

    }


    /* خواندن اطلاعات ذخیره‌شده */

    function loadDiscoverItems() {

        try {

            const saved =
                localStorage.getItem(
                    DISCOVER_STORAGE_KEY
                );

            const parsed = saved
                ? JSON.parse(saved)
                : [];

            return Array.isArray(parsed)
                ? parsed
                : [];

        } catch (error) {

            console.error(
                "خطا در خواندن کشف کن:",
                error
            );

            return [];

        }

    }


    let discoverItems =
        loadDiscoverItems();

    let editingDiscoverId = null;

    let discoverNoticeTimer;


    /* نمایش پیام */

    function showDiscoverNotice(message) {

        if (!discoverNotice) {
            return;
        }

        discoverNotice.textContent = message;

        discoverNotice.hidden = false;

        clearTimeout(discoverNoticeTimer);

        discoverNoticeTimer = setTimeout(() => {

            discoverNotice.hidden = true;

        }, 3500);

    }


    /* ذخیره اطلاعات */

    function saveDiscoverItems(items) {

        try {

            localStorage.setItem(

                DISCOVER_STORAGE_KEY,

                JSON.stringify(items)

            );

            discoverItems = items;

            return true;

        } catch (error) {

            console.error(
                "خطا در ذخیره کشف کن:",
                error
            );

            showDiscoverNotice(
                "امکان ذخیره اطلاعات وجود ندارد."
            );

            return false;

        }

    }


    /* ساخت شناسه */

    function createDiscoverId() {

        if (crypto.randomUUID) {

            return crypto.randomUUID();

        }

        return "discover_" +
            Date.now() +
            "_" +
            Math.random()
                .toString(36)
                .slice(2, 9);

    }


    /* به‌روزرسانی پیش‌نمایش */

    function updateDiscoverPreview() {

        const text =
            discoverText.value.trim();

        const author =
            discoverAuthor.value.trim();

        if (discoverCharCount) {

            discoverCharCount.textContent =

                discoverPersianNumber(
                    discoverText.value.length
                ) + " از ۵۰۰";

        }

        if (discoverPreviewText) {

            discoverPreviewText.textContent =

                text ||
                "متن کوتاه تو اینجا نمایش داده می‌شود...";

        }

        if (discoverPreviewAuthor) {

            discoverPreviewAuthor.textContent =

                "— " + (author || "نجوا");

        }

    }


    /* پاک کردن فرم */

    function resetDiscoverForm() {

        discoverForm.reset();

        editingDiscoverId = null;

        if (discoverFormTitle) {

            discoverFormTitle.textContent =
                "افزودن متن کوتاه";

        }

        if (discoverFormDescription) {

            discoverFormDescription.textContent =
                "یک جمله تازه به کشف کن اضافه کن.";

        }

        if (discoverSubmit) {

            discoverSubmit.textContent =
                "افزودن به کشف کن";

        }

        if (discoverCancel) {

            discoverCancel.hidden = true;

        }

        updateDiscoverPreview();

    }


    /* ساخت کارت مدیریتی */

    function createDiscoverCard(item) {

        const card =
            document.createElement("article");

        card.className = "writing-admin-card";


        const content =
            document.createElement("div");

        content.className = "writing-admin-content";


        const text =
            document.createElement("p");

        text.className = "writing-admin-text";

        text.textContent = item.text;


        const author =
            document.createElement("span");

        author.className = "writing-admin-author";

        author.textContent =
            "— " + (item.author || "نجوا");


        content.append(text, author);


        const actions =
            document.createElement("div");

        actions.className = "writing-admin-actions";


        /* دکمه ویرایش */

        const editButton =
            document.createElement("button");

        editButton.type = "button";

        editButton.className =
            "btn btn-secondary";

        editButton.textContent = "ویرایش";

        editButton.addEventListener("click", () => {

            editDiscoverItem(item.id);

        });


        /* دکمه حذف */

        const deleteButton =
            document.createElement("button");

        deleteButton.type = "button";

        deleteButton.className =
            "btn btn-danger";

        deleteButton.textContent = "حذف";

        deleteButton.addEventListener("click", () => {

            deleteDiscoverItem(item.id);

        });


        actions.append(
            editButton,
            deleteButton
        );

        card.append(
            content,
            actions
        );

        return card;

    }


    /* نمایش فهرست */

    function renderDiscoverItems() {

        discoverList.replaceChildren();

        const searchText = discoverSearch
            ? discoverSearch.value
                .trim()
                .toLowerCase()
            : "";


        const filtered = discoverItems.filter(
            (item) => {

                const fullText =
                    `${item.text} ${item.author}`;

                return fullText
                    .toLowerCase()
                    .includes(searchText);

            }
        );


        filtered.forEach((item) => {

            discoverList.appendChild(
                createDiscoverCard(item)
            );

        });


        /* تعداد کل */

        if (discoverTotal) {

            discoverTotal.textContent =

                discoverPersianNumber(
                    discoverItems.length
                );

        }


        /* وضعیت فهرست خالی */

        if (discoverEmpty) {

            discoverEmpty.hidden =
                discoverItems.length !== 0;

        }


        /* وضعیت بدون نتیجه */

        if (discoverNoResult) {

            discoverNoResult.hidden =

                discoverItems.length === 0 ||
                filtered.length !== 0;

        }

    }


    /* افزودن یا ذخیره ویرایش */

    discoverForm.addEventListener(
        "submit",

        (event) => {

            event.preventDefault();


            const text =
                discoverText.value.trim();

            const author =
                discoverAuthor.value.trim() ||
                "نجوا";


            /* اعتبارسنجی */

            if (!text) {

                showDiscoverNotice(
                    "لطفاً متن کوتاه را وارد کن."
                );

                discoverText.focus();

                return;

            }


            if (text.length > 500) {

                showDiscoverNotice(
                    "متن نباید بیشتر از ۵۰۰ کاراکتر باشد."
                );

                return;

            }


            const now =
                new Date().toISOString();


            /* حالت ویرایش */

            if (editingDiscoverId !== null) {

                const updatedItems =
                    discoverItems.map((item) => {

                        if (
                            item.id !== editingDiscoverId
                        ) {

                            return item;

                        }

                        return {

                            ...item,

                            text,

                            author,

                            updatedAt: now

                        };

                    });


                if (!saveDiscoverItems(updatedItems)) {

                    return;

                }

                resetDiscoverForm();

                renderDiscoverItems();

                showDiscoverNotice(
                    "متن با موفقیت ویرایش شد ✓"
                );

                return;

            }


            /* حالت افزودن */

            const newItem = {

                id: createDiscoverId(),

                text: text,

                author: author,

                createdAt: now,

                updatedAt: now

            };


            if (!saveDiscoverItems([

                newItem,

                ...discoverItems

            ])) {

                return;

            }


            resetDiscoverForm();

            renderDiscoverItems();

            showDiscoverNotice(
                "متن به کشف کن اضافه شد ✓"
            );

        }
    );


    /* ورود به حالت ویرایش */

    function editDiscoverItem(id) {

        const item = discoverItems.find(
            (entry) => entry.id === id
        );

        if (!item) {

            return;

        }


        editingDiscoverId = id;

        discoverText.value = item.text;

        discoverAuthor.value =
            item.author || "";


        if (discoverFormTitle) {

            discoverFormTitle.textContent =
                "ویرایش متن کوتاه";

        }

        if (discoverFormDescription) {

            discoverFormDescription.textContent =
                "تغییرات موردنظرت را اعمال کن.";

        }

        if (discoverSubmit) {

            discoverSubmit.textContent =
                "ذخیره تغییرات";

        }

        if (discoverCancel) {

            discoverCancel.hidden = false;

        }

        updateDiscoverPreview();

        discoverForm.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

        discoverText.focus();

    }


    /* حذف یک متن */

    function deleteDiscoverItem(id) {

        const item = discoverItems.find(
            (entry) => entry.id === id
        );

        if (!item) {

            return;

        }

        const confirmed = confirm(
            "آیا از حذف این متن کوتاه مطمئنی؟"
        );

        if (!confirmed) {

            return;

        }


        const updatedItems =
            discoverItems.filter(

                (entry) => entry.id !== id

            );


        if (!saveDiscoverItems(updatedItems)) {

            return;

        }


        if (editingDiscoverId === id) {

            resetDiscoverForm();

        }

        renderDiscoverItems();

        showDiscoverNotice(
            "متن با موفقیت حذف شد."
        );

    }


    /* رویدادهای پیش‌نمایش */

    discoverText.addEventListener(
        "input",
        updateDiscoverPreview
    );

    discoverAuthor.addEventListener(
        "input",
        updateDiscoverPreview
    );


    /* جستجو */

    if (discoverSearch) {

        discoverSearch.addEventListener(
            "input",
            renderDiscoverItems
        );

    }


    /* لغو ویرایش */

    if (discoverCancel) {

        discoverCancel.addEventListener(
            "click",
            resetDiscoverForm
        );

    }


    /* همگام‌سازی بین تب‌های مدیریت */

    window.addEventListener(
        "storage",

        (event) => {

            if (
                event.key === DISCOVER_STORAGE_KEY ||
                event.key === null
            ) {

                discoverItems =
                    loadDiscoverItems();

                resetDiscoverForm();

                renderDiscoverItems();

            }

        }
    );


    /* اجرای اولیه */

    resetDiscoverForm();

    renderDiscoverItems();

});