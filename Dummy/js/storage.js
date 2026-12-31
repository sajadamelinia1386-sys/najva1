/* ==================================
   NAJVA - SHARED STORAGE
   حافظه مشترک بخش‌های سایت
================================== */

const NajvaStorage = {

    read(key, fallback) {

        try {

            const data =
                localStorage.getItem(key);

            return data
                ? JSON.parse(data)
                : fallback;

        } catch {

            return fallback;

        }

    },

    write(key, value) {

        try {

            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

            return true;

        } catch {

            return false;

        }

    },

    getLikes() {

        const likes =
            this.read("najva_likes", []);

        return Array.isArray(likes)
            ? likes
            : [];

    },

    isLiked(id) {

        return this.getLikes().includes(id);

    },

    toggleLike(id) {

        const likes = this.getLikes();

        const exists = likes.includes(id);

        const updated = exists
            ? likes.filter(item => item !== id)
            : [...likes, id];

        this.write("najva_likes", updated);

        return !exists;

    },

    getFavorites() {

        const likes = this.getLikes();

        return writings.filter(item =>
            likes.includes(item.id)
        );

    }

};