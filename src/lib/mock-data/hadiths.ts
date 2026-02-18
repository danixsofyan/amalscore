export interface Hadith {
    id: number;
    text: string;
    textEn: string;
    narrator: string;
}

export const mockHadiths: Hadith[] = [
    {
        id: 1,
        text: "Sholat itu adalah tiang agama.",
        textEn: "Prayer is the pillar of religion.",
        narrator: "HR. Tirmidzi"
    },
    {
        id: 2,
        text: "Barangsiapa berpuasa Ramadhan karena iman dan mengharap pahala, maka diampuni dosa-dosanya yang telah lalu.",
        textEn: "Whoever fasts during Ramadan out of faith and hope for reward, his past sins will be forgiven.",
        narrator: "HR. Bukhari & Muslim"
    },
    {
        id: 3,
        text: "Senyummu di hadapan saudaramu adalah sedekah bagimu.",
        textEn: "Your smile in the face of your brother is charity.",
        narrator: "HR. Tirmidzi"
    },
    {
        id: 4,
        text: "Sebaik-baik kalian adalah orang yang belajar Al-Qur'an dan mengajarkannya.",
        textEn: "The best of you are those who learn the Quran and teach it.",
        narrator: "HR. Bukhari"
    },
    {
        id: 5,
        text: "Kebersihan adalah sebagian dari iman.",
        textEn: "Cleanliness is half of faith.",
        narrator: "HR. Muslim"
    },
];
