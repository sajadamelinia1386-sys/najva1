// ============================
// تغییر حالت روشن و تاریک
// Dummy Teahouse
// ============================

const themeButton =
    document.getElementById("themeButton");

const body = document.body;


// خواندن تم ذخیره شده

const savedTheme =
    localStorage.getItem("dummyTheme");


if (savedTheme === "light") {

    body.classList.add("light");

}


// تغییر شکل دکمه

function updateThemeButton() {

    if (!themeButton) return;

    if (body.classList.contains("light")) {

        themeButton.textContent = "☾";

        themeButton.setAttribute(
            "aria-label",
            "فعال کردن حالت تاریک"
        );

    } else {

        themeButton.textContent = "☀";

        themeButton.setAttribute(
            "aria-label",
            "فعال کردن حالت روشن"
        );

    }

}


// اجرای اولیه

updateThemeButton();


// هنگام کلیک روی دکمه

if (themeButton) {

    themeButton.addEventListener("click", function () {

        body.classList.toggle("light");

        if (body.classList.contains("light")) {

            localStorage.setItem(
                "dummyTheme",
                "light"
            );

        } else {

            localStorage.setItem(
                "dummyTheme",
                "dark"
            );

        }

        updateThemeButton();

    });

}