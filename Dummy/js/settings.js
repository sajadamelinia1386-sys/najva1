/* =========================================
   NAJVA - SHARED SITE SETTINGS
   تنظیمات مشترک سایت نجوا
========================================= */

(function () {

    "use strict";


    /* =========================================
       1. کلید ذخیره‌سازی تنظیمات
    ========================================= */

    const STORAGE_KEY = "najvaSiteSettings";


    /* =========================================
       2. تنظیمات پیش‌فرض
    ========================================= */

    const DEFAULT_SETTINGS = {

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
       3. خواندن تنظیمات از حافظه مرورگر
    ========================================= */

    function getSettings() {

        try {

            const savedData =
                localStorage.getItem(STORAGE_KEY);

            if (!savedData) {

                return { ...DEFAULT_SETTINGS };

            }

            const parsedData =
                JSON.parse(savedData);

            return {

                ...DEFAULT_SETTINGS,

                ...parsedData

            };

        } catch (error) {

            console.error(
                "خطا در خواندن تنظیمات نجوا:",
                error
            );

            return { ...DEFAULT_SETTINGS };

        }

    }


    /* =========================================
       4. دریافت یک تنظیم مشخص
    ========================================= */

    function getSetting(key) {

        const settings = getSettings();

        return settings[key];

    }


    /* =========================================
       5. بررسی فعال یا غیرفعال بودن امکانات
    ========================================= */

    function isEnabled(key) {

        return getSetting(key) === true;

    }


    /* =========================================
       6. دریافت صدای پیش‌فرض
    ========================================= */

    function getDefaultVolume() {

        const volume = Number(
            getSetting("defaultVolume")
        );

        if (!Number.isFinite(volume)) {

            return 0.7;

        }

        return Math.max(
            0,
            Math.min(100, volume)
        ) / 100;

    }


    /* =========================================
       7. دریافت رنگ اختصاصی سایت
    ========================================= */

    function getAccentColor() {

        const color =
            getSetting("accentColor");

        if (
            typeof color === "string" &&
            /^#[0-9A-Fa-f]{6}$/.test(color)
        ) {

            return color;

        }

        return DEFAULT_SETTINGS.accentColor;

    }


    /* =========================================
       8. بررسی حالت ظاهری پیش‌فرض
    ========================================= */

    function getDefaultTheme() {

        const theme =
            getSetting("defaultTheme");

        return theme === "light"
            ? "light"
            : "dark";

    }


    /* =========================================
       9. دسترسی سایر فایل‌های پروژه
    ========================================= */

    window.NajvaSettings = {

        getAll: getSettings,

        get: getSetting,

        isEnabled: isEnabled,

        getVolume: getDefaultVolume,

        getAccentColor: getAccentColor,

        getDefaultTheme: getDefaultTheme

    };


    /* =========================================
       10. اطلاع‌رسانی تغییر تنظیمات
    ========================================= */

    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.key === STORAGE_KEY ||
                event.key === null
            ) {

                window.dispatchEvent(
                    new CustomEvent(
                        "najvaSettingsChanged",
                        {
                            detail: getSettings()
                        }
                    )
                );

            }

        }
    );


})();