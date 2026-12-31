/* =========================================
   RADIO NAJVA
   مدیریت بحران فقط چای
========================================= */

// 1. کلیدهای ذخیره سازی

const MUSIC_STORAGE_KEY = "najvaMusicTracks";
const FAVORITES_KEY = "najvaMusicFavorites";
const PLAYER_KEY = "najvaMusicPlayer";
const THEME_KEY = "dummyTheme";

const MUSIC_DB_NAME = "najvaMusicDB";
const MUSIC_DB_VERSION = 1;
const MUSIC_STORE_NAME = "media";


// 2. آهنگ های پیش فرض

const defaultTracks = [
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


// 3. ذخیره و خواندن اطلاعات مرورگر

function saveData(key, value) {
    try {
        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

        return true;

    } catch (error) {
        console.error("ذخیره اطلاعات انجام نشد:", error);
        return false;
    }
}


function readData(key, fallback) {
    try {
        const value = localStorage.getItem(key);

        if (value === null) {
            return fallback;
        }

        return JSON.parse(value);

    } catch (error) {
        console.error("خواندن اطلاعات انجام نشد:", error);
        return fallback;
    }
}


// 4. دریافت آهنگ های پنل مدیریت

function loadTracks() {

    const saved = readData(
        MUSIC_STORAGE_KEY,
        defaultTracks
    );

    if (!Array.isArray(saved)) {
        return [...defaultTracks];
    }

    return saved.filter(function (track) {

        return track &&
            typeof track.title === "string" &&
            typeof track.artist === "string" &&
            typeof track.src === "string" &&
            track.src.trim() !== "";
    });
}

let tracks = loadTracks();


// 5. مدیریت پایگاه داده فایل های موسیقی

function openMusicDatabase() {

    return new Promise(function (resolve, reject) {

        if (!window.indexedDB) {

            reject(
                new Error(
                    "مرورگر از پایگاه داده پشتیبانی نمی‌کند."
                )
            );

            return;
        }

        const request = indexedDB.open(
            MUSIC_DB_NAME,
            MUSIC_DB_VERSION
        );

        request.onupgradeneeded = function () {

            const db = request.result;

            if (
                !db.objectStoreNames.contains(
                    MUSIC_STORE_NAME
                )
            ) {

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
                new Error("پایگاه داده مسدود شده است.")
            );
        };
    });
}


async function getMusicMedia(id) {

    const db = await openMusicDatabase();

    return new Promise(function (resolve, reject) {

        const transaction = db.transaction(
            MUSIC_STORE_NAME,
            "readonly"
        );

        const request = transaction
            .objectStore(MUSIC_STORE_NAME)
            .get(id);

        let file = null;

        request.onsuccess = function () {

            file = request.result?.file || null;
        };

        transaction.oncomplete = function () {

            db.close();

            resolve(file);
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


// 6. تبدیل مسیرهای ذخیره شده به آدرس قابل پخش

function isLocalMusicPath(path) {

    return typeof path === "string" &&
        path.startsWith("najva-media:");
}


function getMediaIdFromPath(path) {

    if (!isLocalMusicPath(path)) {
        return null;
    }

    return path.slice("najva-media:".length);
}


// حافظه آدرس فایل های باز شده

const mediaURLCache = new Map();

const mediaPromiseCache = new Map();


async function resolveMediaPath(path) {

    if (!path) {
        return "";
    }

    // مسیر عادی فایل یا تصویر

    if (!isLocalMusicPath(path)) {
        return path;
    }

    // اگر قبلاً باز شده باشد

    if (mediaURLCache.has(path)) {

        return mediaURLCache.get(path);
    }

    // جلوگیری از خواندن تکراری فایل

    if (mediaPromiseCache.has(path)) {

        return mediaPromiseCache.get(path);
    }

    const promise = (async function () {

        const mediaId = getMediaIdFromPath(path);

        const file = await getMusicMedia(mediaId);

        if (!file) {

            throw new Error(
                "فایل ذخیره شده پیدا نشد."
            );
        }

        const objectURL = URL.createObjectURL(file);

        mediaURLCache.set(path, objectURL);

        return objectURL;

    })();

    mediaPromiseCache.set(path, promise);

    try {

        return await promise;

    } finally {

        mediaPromiseCache.delete(path);
    }
}


// 7. دریافت عناصر HTML

const audio = document.getElementById("audioPlayer");

const coverImage = document.getElementById("coverImage");
const defaultCover = document.getElementById("defaultCover");

const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");

const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");

const volumeBar = document.getElementById("volumeBar");
const muteBtn = document.getElementById("muteBtn");

const playlist = document.getElementById("playlist");
const trackCount = document.getElementById("trackCount");
const playerMessage = document.getElementById("playerMessage");

const musicSearch = document.getElementById("musicSearch");

const allTracksBtn = document.getElementById("allTracksBtn");

const favoriteTracksBtn =
    document.getElementById("favoriteTracksBtn");

const emptyMusicMessage =
    document.getElementById("emptyMusicMessage");


// 8. بررسی عناصر ضروری

const requiredMusicElements = [

    audio,
    coverImage,
    defaultCover,
    trackTitle,
    trackArtist,
    progressBar,
    currentTime,
    duration,
    playBtn,
    prevBtn,
    nextBtn,
    shuffleBtn,
    repeatBtn,
    volumeBar,
    muteBtn,
    playlist,
    trackCount,
    playerMessage,
    musicSearch,
    allTracksBtn,
    favoriteTracksBtn,
    emptyMusicMessage
];


if (
    requiredMusicElements.every(function (element) {

        return element !== null;
    })
) {

    // 9. وضعیت اولیه پلیر

    let favorites = readData(FAVORITES_KEY, []);

    if (!Array.isArray(favorites)) {

        favorites = [];
    }

    const savedPlayer = readData(PLAYER_KEY, {});

    let currentTrack = -1;

    let restoreTime = 0;

    let currentFilter = "all";

    let shuffleEnabled = false;

    let repeatEnabled = false;

    let lastSavedSecond = -1;

    let audioLoadToken = 0;

    let coverLoadToken = 0;

    let activeAudioPath = "";

    let activeCoverPath = "";

    let audioReadyPromise = Promise.resolve(false);

    let playlistRenderToken = 0;

    audio.volume = 0.8;


    // 10. تبدیل اعداد به فارسی

    function toMusicPersianNumber(value) {

        const digits = "۰۱۲۳۴۵۶۷۸۹";

        return String(value).replace(
            /[0-9]/g,
            function (digit) {

                return digits[Number(digit)];
            }
        );
    }


    // 11. یکسان سازی متن فارسی

    function normalizeText(text) {

        return String(text)
            .toLowerCase()
            .replace(/ي/g, "ی")
            .replace(/ك/g, "ک")
            .replace(/[\u064B-\u065F\u0670]/g, "")
            .replace(/[\u200C\u200D]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }


    // 12. نمایش زمان

    function formatTime(seconds) {

        if (!Number.isFinite(seconds)) {

            return "0:00";
        }

        const minutes = Math.floor(seconds / 60);

        const remainingSeconds =
            Math.floor(seconds % 60);

        return `${minutes}:${String(
            remainingSeconds
        ).padStart(2, "0")}`;
    }


    // 13. ذخیره موقعیت آهنگ

    function savePlayerPosition() {

        if (
            currentTrack < 0 ||
            !tracks[currentTrack] ||
            !activeAudioPath
        ) {

            return;
        }

        saveData(PLAYER_KEY, {

            index: currentTrack,

            src: tracks[currentTrack].src,

            time: Number.isFinite(audio.currentTime)
                ? audio.currentTime
                : 0
        });
    }


    // 14. نمایش کاور آهنگ

    async function setCover(track) {

        const token = ++coverLoadToken;

        const path = track.cover || "";

        activeCoverPath = path;

        coverImage.hidden = true;

        defaultCover.hidden = false;

        coverImage.removeAttribute("src");

        if (!path) {
            return;
        }

        try {

            const resolvedPath =
                await resolveMediaPath(path);

            // جلوگیری از نمایش کاور آهنگ قبلی

            if (token !== coverLoadToken) {
                return;
            }

            coverImage.onload = function () {

                if (token !== coverLoadToken) {
                    return;
                }

                coverImage.hidden = false;

                defaultCover.hidden = true;
            };

            coverImage.onerror = function () {

                if (token !== coverLoadToken) {
                    return;
                }

                coverImage.hidden = true;

                defaultCover.hidden = false;
            };

            coverImage.src = resolvedPath;

        } catch (error) {

            if (token !== coverLoadToken) {
                return;
            }

            console.warn(
                "کاور آهنگ پیدا نشد:",
                error
            );

            coverImage.hidden = true;

            defaultCover.hidden = false;
        }
    }


    // 15. حالت خالی رادیو

    function showEmptyPlayer() {

        currentTrack = -1;

        audioLoadToken++;

        coverLoadToken++;

        activeAudioPath = "";

        activeCoverPath = "";

        restoreTime = 0;

        audio.pause();

        audio.removeAttribute("src");

        audio.load();

        coverImage.hidden = true;

        coverImage.removeAttribute("src");

        defaultCover.hidden = false;

        trackTitle.textContent = "رادیو نجوا";

        trackArtist.textContent =
            "آهنگی ثبت نشده است";

        currentTime.textContent = "0:00";

        duration.textContent = "0:00";

        progressBar.value = 0;

        playBtn.textContent = "▶";

        playerMessage.textContent =
            "هنوز آهنگی در رادیو ثبت نشده است.";

        audioReadyPromise = Promise.resolve(false);

        renderPlaylist();
    }


    // 16. بارگذاری آهنگ

    function loadTrack(index, savedTime = 0) {

        if (tracks.length === 0) {

            showEmptyPlayer();

            return audioReadyPromise;
        }

        if (
            index < 0 ||
            index >= tracks.length ||
            !tracks[index]
        ) {

            index = 0;
        }

        currentTrack = index;

        const track = tracks[currentTrack];

        const token = ++audioLoadToken;

        activeAudioPath = track.src;

        trackTitle.textContent = track.title;

        trackArtist.textContent = track.artist;

        setCover(track);

        restoreTime = Math.max(
            0,
            Number(savedTime) || 0
        );

        lastSavedSecond = -1;

        audio.pause();

        audio.removeAttribute("src");

        audio.load();

        currentTime.textContent =
            formatTime(restoreTime);

        duration.textContent = "0:00";

        progressBar.value = 0;

        playBtn.textContent = "▶";

        playerMessage.textContent =
            isLocalMusicPath(track.src)
                ? "در حال دریافت آهنگ..."
                : "";

        renderPlaylist();

        audioReadyPromise = (async function () {

            try {

                const resolvedPath =
                    await resolveMediaPath(track.src);

                // اگر کاربر آهنگ دیگری انتخاب کرده باشد

                if (token !== audioLoadToken) {

                    return false;
                }

                audio.src = resolvedPath;

                audio.load();

                playerMessage.textContent = "";

                return true;

            } catch (error) {

                if (token !== audioLoadToken) {

                    return false;
                }

                console.error(
                    "خطا در دریافت آهنگ:",
                    error
                );

                playerMessage.textContent =
                    "فایل آهنگ پیدا نشد یا ذخیره‌سازی مرورگر در دسترس نیست.";

                return false;
            }

        })();

        return audioReadyPromise;
    }


    // 17. جستجو و فیلتر آهنگ ها

    function getFilteredTracks() {

        const search =
            normalizeText(musicSearch.value);

        return tracks

            .map(function (track, index) {

                return {

                    ...track,

                    originalIndex: index
                };
            })

            .filter(function (track) {

                const searchableText = normalizeText(

                    track.title + " " + track.artist
                );

                const matchesSearch =
                    searchableText.includes(search);

                const matchesFavorite =
                    currentFilter === "all" ||
                    favorites.includes(track.src);

                return matchesSearch &&
                    matchesFavorite;
            });
    }


    // 18. مدیریت علاقه مندی ها

    function toggleFavorite(track) {

        if (favorites.includes(track.src)) {

            favorites = favorites.filter(
                function (item) {

                    return item !== track.src;
                }
            );

        } else {

            favorites.push(track.src);
        }

        saveData(FAVORITES_KEY, favorites);

        renderPlaylist();
    }


    // 19. دریافت تصویر هر آهنگ در فهرست

    async function setPlaylistImage(
        image,
        path,
        renderToken
    ) {

        if (!path) {

            image.style.display = "none";

            return;
        }

        try {

            const resolvedPath =
                await resolveMediaPath(path);

            // جلوگیری از نمایش تصویر قدیمی

            if (renderToken !== playlistRenderToken) {

                return;
            }

            image.onerror = function () {

                image.style.display = "none";
            };

            image.src = resolvedPath;

        } catch (error) {

            if (renderToken !== playlistRenderToken) {

                return;
            }

            image.style.display = "none";
        }
    }


    // 20. ساخت فهرست آهنگ ها

    function renderPlaylist() {

        const renderToken = ++playlistRenderToken;

        playlist.replaceChildren();

        const filteredTracks =
            getFilteredTracks();

        trackCount.textContent =

            toMusicPersianNumber(
                filteredTracks.length
            ) + " آهنگ";

        emptyMusicMessage.hidden =
            filteredTracks.length !== 0;

        if (filteredTracks.length === 0) {

            if (tracks.length === 0) {

                emptyMusicMessage.textContent =
                    "هنوز آهنگی در رادیو نجوا ثبت نشده است.";

            } else if (

                currentFilter === "favorites" &&
                musicSearch.value.trim() === ""
            ) {

                emptyMusicMessage.textContent =
                    "هنوز آهنگی به علاقه‌مندی‌ها اضافه نکرده‌ای.";

            } else {

                emptyMusicMessage.textContent =
                    "آهنگی با این مشخصات پیدا نشد.";
            }

            return;
        }


        filteredTracks.forEach(function (track) {

            const item = document.createElement("div");

            item.className = "playlist-item";

            if (
                track.originalIndex === currentTrack
            ) {

                item.classList.add("active");
            }


            // تصویر آهنگ

            const image = document.createElement("img");

            image.alt = track.title;

            image.loading = "lazy";

            setPlaylistImage(
                image,
                track.cover,
                renderToken
            );


            // اطلاعات آهنگ

            const info = document.createElement("div");

            info.className = "playlist-info";

            const title = document.createElement("h3");

            title.textContent = track.title;

            const artist = document.createElement("p");

            artist.textContent = track.artist;

            info.append(title, artist);


            // آیکون پخش

            const playIcon =
                document.createElement("span");

            playIcon.className = "playlist-play";

            playIcon.textContent = "▶";

            playIcon.setAttribute(
                "aria-hidden",
                "true"
            );


            // دکمه انتخاب آهنگ

            const selectButton =
                document.createElement("button");

            selectButton.type = "button";

            selectButton.className = "track-select";

            selectButton.setAttribute(
                "aria-label",
                "پخش " + track.title
            );

            selectButton.append(
                image,
                info,
                playIcon
            );


            selectButton.addEventListener(
                "click",
                function () {

                    if (
                        currentTrack !==
                        track.originalIndex
                    ) {

                        loadTrack(track.originalIndex);
                    }

                    playTrack();
                }
            );


            // دکمه علاقه مندی

            const favoriteButton =
                document.createElement("button");

            favoriteButton.type = "button";

            favoriteButton.className = "favorite-btn";

            const isFavorite =
                favorites.includes(track.src);

            favoriteButton.textContent =
                isFavorite ? "♥" : "♡";

            favoriteButton.classList.toggle(
                "favorited",
                isFavorite
            );

            favoriteButton.setAttribute(
                "aria-pressed",
                String(isFavorite)
            );

            favoriteButton.setAttribute(
                "aria-label",
                isFavorite
                    ? "حذف از علاقه‌مندی‌ها"
                    : "افزودن به علاقه‌مندی‌ها"
            );

            favoriteButton.addEventListener(
                "click",
                function () {

                    toggleFavorite(track);
                }
            );


            item.append(
                selectButton,
                favoriteButton
            );

            playlist.appendChild(item);
        });
    }


    // 21. پخش و توقف

    async function playTrack() {

        if (
            currentTrack < 0 ||
            tracks.length === 0
        ) {

            playerMessage.textContent =
                "آهنگی برای پخش وجود ندارد.";

            return;
        }

        const token = audioLoadToken;

        const readyPromise = audioReadyPromise;

        try {

            const ready = await readyPromise;

            if (
                !ready ||
                token !== audioLoadToken
            ) {

                return;
            }

            await audio.play();

            if (token !== audioLoadToken) {

                return;
            }

            playBtn.textContent = "❚❚";

            playerMessage.textContent = "";

        } catch (error) {

            if (token !== audioLoadToken) {

                return;
            }

            // خطای ناشی از توقف یا تغییر سریع آهنگ

            if (error.name === "AbortError") {

                return;
            }

            playBtn.textContent = "▶";

            playerMessage.textContent =
                "پخش انجام نشد؛ فایل آهنگ یا فرمت آن را بررسی کن.";
        }
    }


    function pauseTrack() {

        audio.pause();

        playBtn.textContent = "▶";

        savePlayerPosition();
    }


    playBtn.addEventListener(
        "click",
        function () {

            if (audio.paused) {

                playTrack();

            } else {

                pauseTrack();
            }
        }
    );


    audio.addEventListener(
        "play",
        function () {

            playBtn.textContent = "❚❚";
        }
    );


    audio.addEventListener(
        "pause",
        function () {

            playBtn.textContent = "▶";
        }
    );


    // 22. آهنگ قبلی، بعدی و تصادفی

    function getRandomTrack() {

        if (tracks.length <= 1) {

            return currentTrack;
        }

        let randomIndex;

        do {

            randomIndex = Math.floor(
                Math.random() * tracks.length
            );

        } while (randomIndex === currentTrack);

        return randomIndex;
    }


    function nextTrack() {

        if (tracks.length === 0) {

            return;
        }

        const nextIndex = shuffleEnabled

            ? getRandomTrack()

            : (currentTrack + 1) % tracks.length;

        loadTrack(nextIndex);

        playTrack();
    }


    function previousTrack() {

        if (tracks.length === 0) {

            return;
        }

        const previousIndex =

            (currentTrack - 1 + tracks.length)

            % tracks.length;

        loadTrack(previousIndex);

        playTrack();
    }


    nextBtn.addEventListener(
        "click",
        nextTrack
    );


    prevBtn.addEventListener(
        "click",
        previousTrack
    );


    // 23. پخش تصادفی

    shuffleBtn.addEventListener(
        "click",
        function () {

            shuffleEnabled = !shuffleEnabled;

            shuffleBtn.classList.toggle(
                "control-active",
                shuffleEnabled
            );

            shuffleBtn.setAttribute(
                "aria-pressed",
                String(shuffleEnabled)
            );

            playerMessage.textContent =
                shuffleEnabled

                    ? "پخش تصادفی فعال شد."

                    : "پخش تصادفی غیرفعال شد.";
        }
    );


    // 24. تکرار آهنگ

    repeatBtn.addEventListener(
        "click",
        function () {

            repeatEnabled = !repeatEnabled;

            audio.loop = repeatEnabled;

            repeatBtn.classList.toggle(
                "control-active",
                repeatEnabled
            );

            repeatBtn.setAttribute(
                "aria-pressed",
                String(repeatEnabled)
            );

            playerMessage.textContent =
                repeatEnabled

                    ? "تکرار آهنگ فعال شد."

                    : "تکرار آهنگ غیرفعال شد.";
        }
    );


    // 25. نمایش زمان و بازیابی پخش

    audio.addEventListener(
        "loadedmetadata",
        function () {

            duration.textContent =
                formatTime(audio.duration);

            if (
                restoreTime > 0 &&
                Number.isFinite(audio.duration)
            ) {

                const targetTime = Math.min(

                    restoreTime,

                    Math.max(
                        0,
                        audio.duration - 1
                    )
                );

                audio.currentTime = targetTime;

                currentTime.textContent =
                    formatTime(targetTime);
            }

            restoreTime = 0;
        }
    );


    audio.addEventListener(
        "timeupdate",
        function () {

            currentTime.textContent =
                formatTime(audio.currentTime);

            if (
                Number.isFinite(audio.duration) &&
                audio.duration > 0
            ) {

                progressBar.value =

                    (audio.currentTime / audio.duration)

                    * 100;
            }

            const second =
                Math.floor(audio.currentTime);

            if (second !== lastSavedSecond) {

                lastSavedSecond = second;

                savePlayerPosition();
            }
        }
    );


    progressBar.addEventListener(
        "input",
        function () {

            if (
                Number.isFinite(audio.duration) &&
                audio.duration > 0
            ) {

                audio.currentTime =

                    (Number(progressBar.value) / 100)

                    * audio.duration;

                savePlayerPosition();
            }
        }
    );


    // 26. تنظیم و قطع صدا

    volumeBar.addEventListener(
        "input",
        function () {

            audio.volume = Math.max(

                0,

                Math.min(
                    1,
                    Number(volumeBar.value) / 100
                )
            );

            audio.muted = audio.volume === 0;

            muteBtn.textContent =
                audio.muted ? "🔇" : "🔊";
        }
    );


    muteBtn.addEventListener(
        "click",
        function () {

            audio.muted = !audio.muted;

            muteBtn.textContent =
                audio.muted ? "🔇" : "🔊";
        }
    );


    // 27. پایان آهنگ

    audio.addEventListener(
        "ended",
        function () {

            if (!repeatEnabled) {

                nextTrack();
            }
        }
    );


    // 28. خطای پخش

    audio.addEventListener(
        "error",
        function () {

            if (
                tracks.length === 0 ||
                !audio.getAttribute("src")
            ) {

                return;
            }

            playerMessage.textContent =
                "فایل آهنگ پیدا نشد یا مرورگر نمی‌تواند آن را پخش کند.";
        }
    );


    // 29. جستجو و فیلتر

    musicSearch.addEventListener(
        "input",
        renderPlaylist
    );


    allTracksBtn.addEventListener(
        "click",
        function () {

            currentFilter = "all";

            allTracksBtn.classList.add("active");

            favoriteTracksBtn.classList.remove(
                "active"
            );

            allTracksBtn.setAttribute(
                "aria-pressed",
                "true"
            );

            favoriteTracksBtn.setAttribute(
                "aria-pressed",
                "false"
            );

            renderPlaylist();
        }
    );


    favoriteTracksBtn.addEventListener(
        "click",
        function () {

            currentFilter = "favorites";

            favoriteTracksBtn.classList.add(
                "active"
            );

            allTracksBtn.classList.remove(
                "active"
            );

            favoriteTracksBtn.setAttribute(
                "aria-pressed",
                "true"
            );

            allTracksBtn.setAttribute(
                "aria-pressed",
                "false"
            );

            renderPlaylist();
        }
    );


    // 30. هماهنگی حالت روشن و تاریک

    function applyTheme() {

        let savedTheme = "dark";

        try {

            savedTheme =
                localStorage.getItem(THEME_KEY)

                || "dark";

        } catch (error) {

            console.error(
                "خطا در خواندن تم:",
                error
            );
        }

        const isLight = savedTheme === "light";

        document.body.classList.toggle(
            "light-mode",
            isLight
        );

        document.body.classList.toggle(
            "light",
            isLight
        );

        const themeButton =
            document.getElementById("themeToggle");

        if (themeButton) {

            themeButton.remove();
        }
    }


    applyTheme();


    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.key === THEME_KEY ||
                event.key === null
            ) {

                applyTheme();
            }
        }
    );


    window.addEventListener(
        "pageshow",
        applyTheme
    );


    // 31. دریافت تغییرات از پنل مدیریت
    // هماهنگی بین دو زبانه مرورگر

    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.key !== MUSIC_STORAGE_KEY &&
                event.key !== null
            ) {

                return;
            }

            const previousTrack =

                currentTrack >= 0

                    ? tracks[currentTrack]

                    : null;

            const previousTime =

                Number.isFinite(audio.currentTime)

                    ? audio.currentTime

                    : 0;

            const wasPlaying = !audio.paused;

            tracks = loadTracks();

            if (tracks.length === 0) {

                showEmptyPlayer();

                return;
            }

            let newIndex = -1;

            if (previousTrack) {

                if (previousTrack.id) {

                    newIndex = tracks.findIndex(
                        function (track) {

                            return track.id ===
                                previousTrack.id;
                        }
                    );
                }

                if (newIndex === -1) {

                    newIndex = tracks.findIndex(
                        function (track) {

                            return track.src ===
                                previousTrack.src;
                        }
                    );
                }
            }


            // اگر قبلاً آهنگی انتخاب نشده باشد

            if (newIndex === -1) {

                loadTrack(0);

                if (wasPlaying) {

                    playTrack();
                }

                return;
            }


            const updatedTrack = tracks[newIndex];

            const sourceChanged =

                activeAudioPath !== updatedTrack.src;


            // اگر فایل موسیقی تغییر کرده باشد

            if (sourceChanged) {

                loadTrack(newIndex);

                if (wasPlaying) {

                    playTrack();
                }

                return;
            }


            // اگر فقط نام یا خواننده تغییر کرده باشد
            // پخش فعلی را متوقف نمی کنیم

            currentTrack = newIndex;

            trackTitle.textContent =
                updatedTrack.title;

            trackArtist.textContent =
                updatedTrack.artist;


            // اگر فقط کاور تغییر کرده باشد

            if (
                activeCoverPath !==
                (updatedTrack.cover || "")
            ) {

                setCover(updatedTrack);
            }

            renderPlaylist();

            savePlayerPosition();
        }
    );


    // 32. اجرای اولیه رادیو

    allTracksBtn.setAttribute(
        "aria-pressed",
        "true"
    );

    favoriteTracksBtn.setAttribute(
        "aria-pressed",
        "false"
    );

    let initialIndex = 0;

    let initialTime = 0;


    if (tracks.length > 0) {

        if (savedPlayer.src) {

            const savedIndex = tracks.findIndex(

                function (track) {

                    return track.src ===
                        savedPlayer.src;
                }
            );

            if (savedIndex !== -1) {

                initialIndex = savedIndex;

                initialTime =
                    Number(savedPlayer.time) || 0;
            }

        } else if (

            Number.isInteger(savedPlayer.index) &&

            savedPlayer.index >= 0 &&

            savedPlayer.index < tracks.length

        ) {

            // سازگاری با نسخه قبلی پلیر

            initialIndex = savedPlayer.index;

            initialTime =
                Number(savedPlayer.time) || 0;
        }

        loadTrack(
            initialIndex,
            initialTime
        );

    } else {

        showEmptyPlayer();
    }

} else {

    console.error(

        "برخی عناصر HTML رادیو نجوا پیدا نشدند."
    );
}