
/* =========================================
   NAJVA - CONTACT
   مدیریت بحران فقط چای
========================================= */

// 1. دریافت عناصر HTML

const contactForm =
    document.getElementById("contactForm");

const contactName =
    document.getElementById("contactName");

const contactEmail =
    document.getElementById("contactEmail");

const contactSubject =
    document.getElementById("contactSubject");

const contactMessage =
    document.getElementById("contactMessage");

const characterCount =
    document.getElementById("characterCount");

const formMessage =
    document.getElementById("formMessage");

const themeToggle =
    document.getElementById("themeToggle");


// 2. ذخیره اطلاعات

function saveData(key, value) {
    try {
        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

        return true;

    } catch (error) {
        return false;
    }
}


// 3. خواندن اطلاعات

function readData(key, fallback) {
    try {
        const value = localStorage.getItem(key);

        return value
            ? JSON.parse(value)
            : fallback;

    } catch (error) {
        return fallback;
    }
}


// 4. تبدیل اعداد انگلیسی به فارسی

function toPersianNumber(number) {
    return String(number).replace(
        /[0-9]/g,
        digit => "۰۱۲۳۴۵۶۷۸۹"[digit]
    );
}


// 5. شمارش حروف پیام

function updateCharacterCount() {
    const length = contactMessage.value.length;

    characterCount.textContent =
        `${toPersianNumber(length)} از ۱۰۰۰ حرف`;
}

contactMessage.addEventListener(
    "input",
    updateCharacterCount
);

updateCharacterCount();


// 6. نمایش پیام موفقیت یا خطا

function showMessage(message, type) {
    formMessage.textContent = message;

    formMessage.className =
        "form-message " + type;

    formMessage.hidden = false;
}


// 7. ثبت پیام

contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const name = contactName.value.trim();
        const email = contactEmail.value.trim();
        const subject = contactSubject.value;
        const message = contactMessage.value.trim();

        // بررسی نام

        if (name.length < 2) {
            showMessage(
                "لطفاً یک نام معتبر وارد کن.",
                "error"
            );

            contactName.focus();
            return;
        }

        // بررسی موضوع

        if (subject === "") {
            showMessage(
                "لطفاً موضوع پیامت را انتخاب کن.",
                "error"
            );

            contactSubject.focus();
            return;
        }

        // بررسی متن پیام

        if (message.length < 5) {
            showMessage(
                "پیامت کمی کوتاه است؛ بیشتر برایمان بنویس.",
                "error"
            );

            contactMessage.focus();
            return;
        }

        // خواندن پیام های قبلی

        let messages = readData(
            "najvaContactMessages",
            []
        );

        if (!Array.isArray(messages)) {
            messages = [];
        }

        // ساخت پیام جدید

        const newMessage = {
            id: Date.now(),
            name: name,
            email: email,
            subject: subject,
            message: message,
            date: new Date().toLocaleString("fa-IR"),
            timestamp: Date.now(),
            status: "new"
        };

        // افزودن پیام جدید به ابتدای لیست

        messages.unshift(newMessage);

        // ذخیره در مرورگر

        const saved = saveData(
            "najvaContactMessages",
            messages
        );

        if (!saved) {
            showMessage(
                "متأسفانه ذخیره پیام انجام نشد.",
                "error"
            );

            return;
        }

        // پاک کردن فرم

        contactForm.reset();

        updateCharacterCount();

        // نمایش نتیجه

        showMessage(
            "پیامت در این مرورگر ثبت شد. ممنون که برای نجوا نوشتی ☕",
            "success"
        );
    }
);


// 8. هماهنگی حالت روشن و تاریک با صفحه خانه

(function () {

    const themeKey = "dummyTheme";
    const themeButton = document.getElementById("themeToggle");

    function applyTheme() {

        let savedTheme = "dark";

        try {
            savedTheme = localStorage.getItem(themeKey) || "dark";
        } catch (error) {
            console.log("دریافت تنظیمات تم انجام نشد.");
        }

        const isLight = savedTheme === "light";

        document.body.classList.toggle("light-mode", isLight);
        document.body.classList.toggle("light", isLight);

        if (themeButton) {
            themeButton.remove();
        }
    }

    applyTheme();

    window.addEventListener("storage", function (event) {
        if (event.key === themeKey || event.key === null) {
            applyTheme();
        }
    });

    window.addEventListener("pageshow", applyTheme);

})();