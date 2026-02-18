export type Translations = typeof id;

export const id = {
    // Navigation
    nav: {
        home: "Home",
        daily: "Harian",
        tasbih: "Tasbih",
        settings: "Pengaturan",
    },
    // Headers
    header: {
        dashboard: "DASHBOARD",
        daily: "HARIAN",
        tasbih: "TASBIH",
        settings: "PENGATURAN",
        inputDaily: "Input Harian",
        dhikrToday: "Dzikir Hari Ini",
        settingsTitle: "Pengaturan",
    },
    // Dashboard
    dashboard: {
        greeting: {
            morning: "Selamat Pagi",
            afternoon: "Selamat Siang",
            evening: "Selamat Sore",
            night: "Selamat Malam",
        },
        yourScore: "AmalScore Kamu",
        weeklyProgress: "Progress Mingguan",
        topPercent: "Keren! Kamu masuk ke jajaran Top 5% minggu ini.",
        prayerTimes: "Jadwal Sholat",
        dailyMissions: "Misi Harian",
        missionsCompleted: "selesai",
        achievementChart: "Grafik Pencapaian",
    },
    missions: {
        "1": {
            title: "Sholat 5 Waktu",
            desc: "Berjamaah di Masjid",
        },
        "2": {
            title: "Puasa Sunnah",
            desc: "Senin - Kamis",
        },
        "3": {
            title: "Tilawah Quran",
            desc: "Minimal 1 Juz",
        },
        "4": {
            title: "Dzikir Pagi & Petang",
            desc: "Sesuai Sunnah",
        },
    },
    // Daily Page
    daily: {
        date: {
            prev: "Sebelumnya",
            next: "Selanjutnya",
            today: "Hari Ini",
        },
        progress: "Progress Harian",
        prayers: "Sholat Wajib",
        extraPrayers: "Ibadah Tambahan",
        quran: {
            label: "TILAWAH QURAN",
            unit: "Juz",
        },
        sedekah: {
            label: "SEDEKAH",
        },
        emotion: "Perasaan Hari Ini",
        emotionLabels: {
            hard: "SULIT",
            easy: "TENANG",
        },
        activities: {
            tahajud: "Tahajud",
            tarawih: "Tarawih",
            dzikir: "Dzikir Pagi Petang",
            puasaWajib: "Puasa Wajib Ramadhan",
        },
        save: "Simpan Progress",
        saved: "Progress berhasil disimpan!",
    },
    hadith: {
        title: "Hadist",
        next: " ",
    },
    // Tasbih Page
    tasbih: {
        selectDhikr: "Pilih Zikir",
        sound: "Suara",
        haptic: {
            on: "Haptik Aktif",
            off: "Haptik Nonaktif",
        },
        target: "Target",
        reset: "Reset",
        save: "Simpan",
        setTarget: "Atur Target",
        tapToCount: "Ketuk untuk Menghitung",
    },
    // Settings Page
    settings: {
        profile: {
            email: "Email",
            location: "Lokasi",
        },
        app: "PENGATURAN APLIKASI",
        language: {
            label: "Bahasa",
            desc: "Pilih bahasa tampilan",
        },
        notification: {
            label: "Notifikasi",
            desc: "Ingatkan waktu sholat",
        },
        danger: {
            label: "Hapus Data",
            desc: "Reset semua progress",
            button: "Reset Progress",
            confirm: "Apakah Anda yakin ingin menghapus semua data? Ini tidak bisa dikembalikan.",
        },
        logout: "Keluar",
        version: "Versi",
    },
};

export const en: Translations = {
    // Navigation
    nav: {
        home: "Home",
        daily: "Daily",
        tasbih: "Tasbih",
        settings: "Settings",
    },
    // Headers
    header: {
        dashboard: "DASHBOARD",
        daily: "DAILY",
        tasbih: "TASBIH",
        settings: "SETTINGS",
        inputDaily: "Daily Input",
        dhikrToday: "Today's Dhikr",
        settingsTitle: "Settings",
    },
    // Dashboard
    dashboard: {
        greeting: {
            morning: "Good Morning",
            afternoon: "Good Afternoon",
            evening: "Good Evening",
            night: "Good Night",
        },
        yourScore: "Your AmalScore",
        weeklyProgress: "Weekly Progress",
        topPercent: "Awesome! You're in the Top 5% this week.",
        prayerTimes: "Prayer Times",
        dailyMissions: "Daily Missions",
        missionsCompleted: "completed",
        achievementChart: "Achievement Chart",
    },
    missions: {
        "1": {
            title: "5 Daily Prayers",
            desc: "Congregation at Mosque",
        },
        "2": {
            title: "Sunnah Fasting",
            desc: "Monday - Thursday",
        },
        "3": {
            title: "Quran Recitation",
            desc: "Minimum 1 Juz",
        },
        "4": {
            title: "Morning & Evening Dhikr",
            desc: "According to Sunnah",
        },
    },
    // Daily Page
    daily: {
        date: {
            prev: "Previous",
            next: "Next",
            today: "Today",
        },
        progress: "Daily Progress",
        prayers: "Obligatory Prayers",
        extraPrayers: "Extra Worship",
        quran: {
            label: "QURAN RECITATION",
            unit: "Juz",
        },
        sedekah: {
            label: "CHARITY",
        },
        emotion: "Feeling Today",
        emotionLabels: {
            hard: "HARD",
            easy: "EASY",
        },
        activities: {
            tahajud: "Tahajud",
            tarawih: "Tarawih",
            dzikir: "Morning & Evening Dhikr",
            puasaWajib: "Mandatory Ramadan Fasting",
        },
        save: "Save Progress",
        saved: "Progress saved successfully!",
    },
    hadith: {
        title: "Hadith",
        next: "",
    },
    // Tasbih Page
    tasbih: {
        selectDhikr: "Select Dhikr",
        sound: "Sound",
        haptic: {
            on: "HAPTIC ON",
            off: "HAPTIC OFF",
        },
        target: "Target",
        reset: "Reset",
        save: "Save",
        setTarget: "Set Target",
        tapToCount: "Tap to Count",
    },
    // Settings Page
    settings: {
        profile: {
            email: "Email",
            location: "Location",
        },
        app: "APP SETTINGS",
        language: {
            label: "Language",
            desc: "Select display language",
        },
        notification: {
            label: "Notification",
            desc: "Remind prayer times",
        },
        danger: {
            label: "Clear Data",
            desc: "Reset all progress",
            button: "Reset Progress",
            confirm: "Are you sure you want to delete all data? This cannot be undone.",
        },
        logout: "Logout",
        version: "Version",
    },
};
