/* ================================= */
/* DUMMY TEAHOUSE                    */
/* WRITINGS PAGE - FIX & THEME       */
/* ================================= */

(function () {

    const body = document.body;

    const themeButton = document.getElementById(
        "dummyThemeToggle"
    );

    const yearElement = document.getElementById(
        "currentYear"
    );
const THEME_KEY = "dummyTheme";


    /* ============================= */
    /* مخفی کردن سربرگ قدیمی         */
    /* ============================= */

    function hideOldHeader() {

        const oldHeaders = document.querySelectorAll(

            "body > header:not(.dummy-header)," +
            "body > nav," +
            "body > .navbar," +
            "body > .site-header," +
            "body > .main-header," +
            "body > .topbar," +
            "body > .header"

        );

        oldHeaders.forEach(function (header) {

            header.style.setProperty(
                "display",
                "none",
                "important"
            );

        });

    }

    hideOldHeader();


    /* ============================= */
    /* حذف دکمه تغییر تم              */
    /* ============================= */

    if (themeButton) {

        themeButton.remove();

    }


    /* ============================= */
    /* اعمال حالت شب و روز            */
    /* ============================= */

    function applyTheme(theme) {

        const isLight = theme === "light";

        body.classList.toggle(
            "dummy-light",
            isLight
        );

        const themeMeta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (themeMeta) {

            themeMeta.setAttribute(
                "content",
                isLight ? "#e9e1ce" : "#101d17"
            );

        }

    }


    /* ============================= */
    /* دریافت تم از تنظیمات خانه     */
    /* ============================= */

    function loadTheme() {

        let savedTheme = "dark";

        try {

            savedTheme = localStorage.getItem(
                THEME_KEY
            ) || "dark";

        } catch (error) {

            console.warn(
                "امکان دریافت تنظیمات ظاهری وجود ندارد."
            );

        }

        applyTheme(savedTheme);

    }

    loadTheme();


    /* ============================= */
    /* هماهنگی خودکار با تغییر تم     */
    /* ============================= */

    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.key === THEME_KEY ||
                event.key === null
            ) {

                loadTheme();

            }

        }
    );


    /* ============================= */
    /* تنظیم سال پاورقی              */
    /* ============================= */

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    /* ============================= */
    /* جلوگیری از سربرگ قدیمی        */
    /* ============================= */

    window.addEventListener(
        "load",
        hideOldHeader
    );


    /* ============================= */
    /* بازخوانی تم هنگام بازگشت       */
    /* ============================= */

    window.addEventListener(
        "pageshow",
        loadTheme
    );


    /* ============================= */
    /* پایان تنظیمات صفحه            */
    /* ============================= */

})();