"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const LANGUAGES = [
    { code: "English", label: "English", flag: "🇬🇧" },
    { code: "Hindi", label: "हिन्दी", flag: "🇮🇳" },
    { code: "Telugu", label: "తెలుగు", flag: "🇮🇳" },
    { code: "Tamil", label: "தமிழ்", flag: "🇮🇳" },
    { code: "Korean", label: "한국어", flag: "🇰🇷" },
    { code: "Spanish", label: "Español", flag: "🇪🇸" },
    { code: "Japanese", label: "日本語", flag: "🇯🇵" },
    { code: "Punjabi", label: "ਪੰਜਾਬੀ", flag: "🇮🇳" },
    { code: "French", label: "Français", flag: "🇫🇷" },
    { code: "Portuguese", label: "Português", flag: "🇧🇷" },
    { code: "German", label: "Deutsch", flag: "🇩🇪" },
    { code: "Italian", label: "Italiano", flag: "🇮🇹" },
    { code: "Arabic", label: "العربية", flag: "🇸🇦" },
    { code: "Russian", label: "Русский", flag: "🇷🇺" },
    { code: "Chinese", label: "中文", flag: "🇨🇳" },
    { code: "Bengali", label: "বাংলা", flag: "🇧🇩" },
    { code: "Kannada", label: "ಕನ್ನಡ", flag: "🇮🇳" },
    { code: "Malayalam", label: "മലയാളം", flag: "🇮🇳" },
    { code: "Marathi", label: "मराठी", flag: "🇮🇳" },
    { code: "Turkish", label: "Türkçe", flag: "🇹🇷" },
    { code: "Indonesian", label: "Indonesia", flag: "🇮🇩" },
    { code: "Vietnamese", label: "Tiếng Việt", flag: "🇻🇳" },
    { code: "Urdu", label: "اردو", flag: "🇵🇰" },
    { code: "Thai", label: "ภาษาไทย", flag: "🇹🇭" },
];

// Use ui-avatars for artists without reliable Wikipedia images
const UA = (name: string, bg = "1a1a2e") =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=fff&size=120&bold=true`;

const W = (path: string) =>
    `https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/${path}`;

// ─────────────────────────────────────────────────────────────────
//  ARTISTS — ordered oldest → newest within each language
// ─────────────────────────────────────────────────────────────────
const ARTISTS_DATA = [

    // ── ENGLISH (1950s → 2020s) ──────────────────────────────────
    { name: "Frank Sinatra", era: 1950, lang: ["English"], avatar: W("3/3b/Frank_Sinatra_-_publicity.jpg/220px-Frank_Sinatra_-_publicity.jpg") },
    { name: "Elvis Presley", era: 1956, lang: ["English"], avatar: W("a/ab/Elvis_Presley_promoting_Jailhouse_Rock.jpg/220px-Elvis_Presley_promoting_Jailhouse_Rock.jpg") },
    { name: "The Beatles", era: 1963, lang: ["English"], avatar: W("9/9f/Beatles_ad_1965_just_four_boys.jpg/220px-Beatles_ad_1965_just_four_boys.jpg") },
    { name: "Michael Jackson", era: 1969, lang: ["English"], avatar: W("9/9b/Michael_Jackson_%28Wikimedia%29.jpg/220px-Michael_Jackson_%28Wikimedia%29.jpg") },
    { name: "Queen", era: 1973, lang: ["English"], avatar: W("1/15/Queen_-_Queen_%28Rock_Band%29.jpg/220px-Queen_-_Queen_%28Rock_Band%29.jpg") },
    { name: "Whitney Houston", era: 1985, lang: ["English"], avatar: W("e/e5/Whitney_Houston_Welcome_Home_Heroes_1_cropped.jpg/220px-Whitney_Houston_Welcome_Home_Heroes_1_cropped.jpg") },
    { name: "Mariah Carey", era: 1990, lang: ["English"], avatar: W("e/eb/Mariah_Carey_2019_by_Glenn_Francis.jpg/220px-Mariah_Carey_2019_by_Glenn_Francis.jpg") },
    { name: "Celine Dion", era: 1990, lang: ["English", "French"], avatar: W("a/a8/Celine_Dion_at_the_2019_Billboard_Music_Awards_%28cropped%29.jpg/220px-Celine_Dion_at_the_2019_Billboard_Music_Awards_%28cropped%29.jpg") },
    { name: "Backstreet Boys", era: 1993, lang: ["English"], avatar: UA("Backstreet Boys", "14213a") },
    { name: "Britney Spears", era: 1998, lang: ["English"], avatar: W("f/fd/Britney_Spears_2013_%28Ah%29_%28cropped%29.jpg/220px-Britney_Spears_2013_%28Ah%29_%28cropped%29.jpg") },
    { name: "Eminem", era: 1999, lang: ["English"], avatar: W("4/4a/Eminem_-_Revival_Tour_-_London_Stadium.png/220px-Eminem_-_Revival_Tour_-_London_Stadium.png") },
    { name: "Linkin Park", era: 2000, lang: ["English"], avatar: W("1/1d/Linkin_Park-Rock_im_Park_2014-_by_2eight_3SC0427.jpg/220px-Linkin_Park-Rock_im_Park_2014-_by_2eight_3SC0427.jpg") },
    { name: "Coldplay", era: 2000, lang: ["English"], avatar: W("2/2e/ColdplayBBC071221_%28cropped%29.jpg/220px-ColdplayBBC071221_%28cropped%29.jpg") },
    { name: "Beyoncé", era: 2003, lang: ["English"], avatar: W("1/17/Beyonce_knowles.jpg/220px-Beyonce_knowles.jpg") },
    { name: "Rihanna", era: 2005, lang: ["English"], avatar: W("c/c2/Rihanna_-_Live_at_Rock_in_Rio_%28cropped%29.jpg/220px-Rihanna_-_Live_at_Rock_in_Rio_%28cropped%29.jpg") },
    { name: "Adele", era: 2008, lang: ["English"], avatar: W("7/7c/Adele_2016.jpg/220px-Adele_2016.jpg") },
    { name: "Lady Gaga", era: 2008, lang: ["English"], avatar: W("d/d6/Lady_Gaga_2019.jpg/220px-Lady_Gaga_2019.jpg") },
    { name: "Taylor Swift", era: 2006, lang: ["English"], avatar: W("b/b1/Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_%283%29.png/220px-Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_%283%29.png") },
    { name: "Justin Bieber", era: 2009, lang: ["English"], avatar: W("d/da/Justin_Bieber_in_2015.jpg/220px-Justin_Bieber_in_2015.jpg") },
    { name: "Ed Sheeran", era: 2011, lang: ["English"], avatar: W("4/4da/Ed_Sheeran-6886_%28cropped%29.jpg/220px-Ed_Sheeran-6886_%28cropped%29.jpg") },
    { name: "Drake", era: 2009, lang: ["English"], avatar: W("9/92/Drake_2014.jpg/220px-Drake_2014.jpg") },
    { name: "Ariana Grande", era: 2013, lang: ["English"], avatar: W("b/be/Ariana_Grande_%283%29.jpg/220px-Ariana_Grande_%283%29.jpg") },
    { name: "The Weeknd", era: 2010, lang: ["English"], avatar: W("c/c2/The_Weeknd_Cannes_2023.png/220px-The_Weeknd_Cannes_2023.png") },
    { name: "Imagine Dragons", era: 2012, lang: ["English"], avatar: W("0/00/Imagine_Dragons_2014.jpg/220px-Imagine_Dragons_2014.jpg") },
    { name: "Post Malone", era: 2015, lang: ["English"], avatar: W("2/2e/Post_Malone_2019_by_Glenn_Francis.jpg/220px-Post_Malone_2019_by_Glenn_Francis.jpg") },
    { name: "Billie Eilish", era: 2016, lang: ["English"], avatar: W("e/e5/Billie_Eilish_Youth_Center.jpg/220px-Billie_Eilish_Youth_Center.jpg") },
    { name: "Olivia Rodrigo", era: 2020, lang: ["English"], avatar: W("0/01/Olivia_Rodrigo_2022.jpg/220px-Olivia_Rodrigo_2022.jpg") },
    { name: "Doja Cat", era: 2018, lang: ["English"], avatar: W("6/68/Doja_Cat_2021.png/220px-Doja_Cat_2021.png") },
    { name: "Harry Styles", era: 2017, lang: ["English"], avatar: W("8/8a/Harry_Styles_2019.jpg/220px-Harry_Styles_2019.jpg") },
    { name: "Zayn", era: 2016, lang: ["English"], avatar: W("9/9c/Zayn_Malik_2015_%28cropped%29.jpg/220px-Zayn_Malik_2015_%28cropped%29.jpg") },
    { name: "SZA", era: 2017, lang: ["English"], avatar: UA("SZA", "2d1052") },
    { name: "Sabrina Carpenter", era: 2022, lang: ["English"], avatar: UA("Sabrina Carpenter", "a0522d") },

    // ── HINDI (1940s → 2020s) ────────────────────────────────────
    { name: "Lata Mangeshkar", era: 1942, lang: ["Hindi", "Marathi", "Bengali"], avatar: W("6/6f/Lata_Mangeshkar_2003.jpg/220px-Lata_Mangeshkar_2003.jpg") },
    { name: "Kishore Kumar", era: 1946, lang: ["Hindi", "Bengali"], avatar: W("e/ea/KishoreKumar.jpg/220px-KishoreKumar.jpg") },
    { name: "Mohammed Rafi", era: 1945, lang: ["Hindi", "Urdu"], avatar: W("d/d3/Mohammad_Rafi%2C_1961.jpg/220px-Mohammad_Rafi%2C_1961.jpg") },
    { name: "Asha Bhosle", era: 1947, lang: ["Hindi", "Marathi"], avatar: W("3/3c/Asha_Bhosle.jpg/220px-Asha_Bhosle.jpg") },
    { name: "Mukesh", era: 1945, lang: ["Hindi"], avatar: UA("Mukesh", "8b0000") },
    { name: "Manna Dey", era: 1943, lang: ["Hindi", "Bengali"], avatar: UA("Manna Dey", "2f4f4f") },
    { name: "R.D. Burman", era: 1961, lang: ["Hindi", "Bengali"], avatar: UA("RD Burman", "556b2f") },
    { name: "Kumar Sanu", era: 1989, lang: ["Hindi", "Bengali"], avatar: UA("Kumar Sanu", "4b0082") },
    { name: "Udit Narayan", era: 1980, lang: ["Hindi", "Nepali"], avatar: UA("Udit Narayan", "191970") },
    { name: "Kavita Krishnamurti", era: 1980, lang: ["Hindi"], avatar: UA("Kavita Krishnamurti", "8b008b") },
    { name: "Sonu Nigam", era: 1995, lang: ["Hindi", "Punjabi"], avatar: W("5/52/Sonu_Nigam.jpg/220px-Sonu_Nigam.jpg") },
    { name: "A.R. Rahman", era: 1992, lang: ["Hindi", "Tamil", "Telugu"], avatar: W("1/12/A._R._Rahman.jpg/240px-A._R._Rahman.jpg") },
    { name: "Shreya Ghoshal", era: 2002, lang: ["Hindi", "Tamil", "Telugu", "Kannada", "Malayalam"], avatar: W("a/a5/Shreya_Ghoshal.jpg/240px-Shreya_Ghoshal.jpg") },
    { name: "Arijit Singh", era: 2010, lang: ["Hindi", "Bengali"], avatar: W("e/e0/Arijit_Singh_at_the_56th_Filmfare_Award.jpg/240px-Arijit_Singh_at_the_56th_Filmfare_Award.jpg") },
    { name: "Sunidhi Chauhan", era: 1996, lang: ["Hindi"], avatar: W("c/cb/Sunidhi_Chauhan_%282014%29.jpg/220px-Sunidhi_Chauhan_%282014%29.jpg") },
    { name: "KK", era: 1999, lang: ["Hindi"], avatar: UA("KK Singer", "006400") },
    { name: "Neha Kakkar", era: 2008, lang: ["Hindi", "Punjabi"], avatar: W("e/eb/Neha_Kakkar.jpg/220px-Neha_Kakkar.jpg") },
    { name: "Armaan Malik", era: 2014, lang: ["Hindi", "Telugu", "English"], avatar: W("7/75/Armaan_Malik_in_2018.jpg/220px-Armaan_Malik_in_2018.jpg") },
    { name: "Jubin Nautiyal", era: 2015, lang: ["Hindi"], avatar: UA("Jubin Nautiyal", "1a237e") },
    { name: "Badshah", era: 2012, lang: ["Hindi", "Punjabi"], avatar: W("3/30/Badshah.jpg/220px-Badshah.jpg") },
    { name: "Diljit Dosanjh", era: 2004, lang: ["Punjabi", "Hindi"], avatar: W("9/94/Diljit_Dosanjh_at_the_55th_Filmfare_Awards.jpg/240px-Diljit_Dosanjh_at_the_55th_Filmfare_Awards.jpg") },
    { name: "Atif Aslam", era: 2004, lang: ["Hindi", "Urdu"], avatar: UA("Atif Aslam", "880e4f") },

    // ── TELUGU (1940s → 2020s) ───────────────────────────────────
    { name: "Ghantasala", era: 1944, lang: ["Telugu"], avatar: UA("Ghantasala", "4a148c") },
    { name: "P. Susheela", era: 1955, lang: ["Telugu", "Tamil"], avatar: UA("P Susheela", "880e4f") },
    { name: "S.P. Balasubrahmanyam", era: 1966, lang: ["Telugu", "Tamil", "Hindi", "Kannada"], avatar: W("2/2d/SPBalasubrahmanyam.jpg/220px-SPBalasubrahmanyam.jpg") },
    { name: "P.B. Srinivas", era: 1958, lang: ["Telugu", "Tamil"], avatar: UA("PB Srinivas", "1a237e") },
    { name: "Vani Jairam", era: 1971, lang: ["Telugu", "Tamil", "Hindi"], avatar: UA("Vani Jairam", "bf360c") },
    { name: "Chitra", era: 1987, lang: ["Telugu", "Tamil", "Malayalam"], avatar: UA("KS Chitra", "4e342e") },
    { name: "Malgudi Subha", era: 1995, lang: ["Telugu", "Tamil"], avatar: UA("Malgudi Subha", "006064") },
    { name: "Usha Uthup", era: 1969, lang: ["Telugu", "Tamil", "Hindi"], avatar: UA("Usha Uthup", "37474f") },
    { name: "M.M. Keeravani", era: 1990, lang: ["Telugu", "Tamil"], avatar: UA("MM Keeravani", "1b5e20") },
    { name: "A.R. Rahman", era: 1992, lang: ["Telugu", "Tamil", "Hindi"], avatar: W("1/12/A._R._Rahman.jpg/240px-A._R._Rahman.jpg") },
    { name: "Devi Sri Prasad", era: 2001, lang: ["Telugu", "Tamil"], avatar: W("5/52/Devi_Sri_Prasad.jpg/220px-Devi_Sri_Prasad.jpg") },
    { name: "Harris Jayaraj", era: 2002, lang: ["Telugu", "Tamil"], avatar: W("f/f6/Harris_Jayaraj_At_Yaan_audio_launch.jpg/220px-Harris_Jayaraj_At_Yaan_audio_launch.jpg") },
    { name: "Kalyani Nair", era: 2005, lang: ["Telugu"], avatar: UA("Kalyani Nair", "880e4f") },
    { name: "Thaman S", era: 2007, lang: ["Telugu", "Tamil"], avatar: W("e/e0/S_Thaman.jpg/220px-S_Thaman.jpg") },
    { name: "Anirudh", era: 2012, lang: ["Tamil", "Telugu"], avatar: W("5/5c/Anirudh_Ravichander_at_SIIMA_2015.jpg/240px-Anirudh_Ravichander_at_SIIMA_2015.jpg") },
    { name: "Sid Sriram", era: 2017, lang: ["Tesla", "Telugu", "Tamil"], avatar: W("7/7f/Sid_Sriram_in_2017.jpg/220px-Sid_Sriram_in_2017.jpg") },
    { name: "Harika Narayan", era: 2013, lang: ["Telugu"], avatar: UA("Harika Narayan", "4a148c") },
    { name: "Rahul Sipligunj", era: 2012, lang: ["Telugu"], avatar: UA("Rahul Sipligunj", "b71c1c") },
    { name: "Mangli", era: 2014, lang: ["Telugu"], avatar: UA("Mangli Singer", "1a237e") },

    // ── TAMIL (1940s → 2020s) ────────────────────────────────────
    { name: "T.M. Soundararajan", era: 1947, lang: ["Tamil", "Telugu"], avatar: UA("TM Soundararajan", "4a148c") },
    { name: "L.R. Eswari", era: 1965, lang: ["Tamil"], avatar: UA("LR Eswari", "880e4f") },
    { name: "S.P. Balasubrahmanyam", era: 1966, lang: ["Tamil", "Telugu", "Hindi"], avatar: W("2/2d/SPBalasubrahmanyam.jpg/220px-SPBalasubrahmanyam.jpg") },
    { name: "Ilaiyaraaja", era: 1976, lang: ["Tamil", "Telugu"], avatar: W("9/95/Ilaiyaraaja_in_2011.jpg/220px-Ilaiyaraaja_in_2011.jpg") },
    { name: "Sujatha Rangarajan", era: 1980, lang: ["Tamil"], avatar: UA("Sujatha Rangarajan", "1b5e20") },
    { name: "Unni Krishnan", era: 1989, lang: ["Tamil", "Malayalam", "Telugu"], avatar: UA("Unni Krishnan", "006064") },
    { name: "Hariharan", era: 1987, lang: ["Tamil", "Hindi"], avatar: UA("Hariharan Singer", "37474f") },
    { name: "Shankar Mahadevan", era: 1997, lang: ["Tamil", "Hindi", "Kannada"], avatar: UA("Shankar Mahadevan", "bf360c") },
    { name: "Yuvan Shankar Raja", era: 1997, lang: ["Tamil"], avatar: UA("Yuvan Shankar Raja", "4e342e") },
    { name: "Karthik", era: 2002, lang: ["Tamil", "Telugu", "Hindi"], avatar: UA("Karthik Singer", "006064") },
    { name: "Anirudh", era: 2012, lang: ["Tamil", "Telugu"], avatar: W("5/5c/Anirudh_Ravichander_at_SIIMA_2015.jpg/240px-Anirudh_Ravichander_at_SIIMA_2015.jpg") },
    { name: "Sid Sriram", era: 2017, lang: ["Tamil", "Telugu"], avatar: W("7/7f/Sid_Sriram_in_2017.jpg/220px-Sid_Sriram_in_2017.jpg") },
    { name: "D. Imman", era: 2003, lang: ["Tamil"], avatar: UA("D Imman", "880e4f") },

    // ── KOREAN (1990s → 2020s) ───────────────────────────────────
    { name: "Seo Taiji", era: 1992, lang: ["Korean"], avatar: UA("Seo Taiji", "1a237e") },
    { name: "Kim Gun-mo", era: 1993, lang: ["Korean"], avatar: UA("Kim Gun-mo", "37474f") },
    { name: "Kang Daniel", era: 2017, lang: ["Korean"], avatar: UA("Kang Daniel", "880e4f") },
    { name: "BoA", era: 2000, lang: ["Korean", "Japanese"], avatar: UA("BoA Singer", "4a148c") },
    { name: "DBSK", era: 2003, lang: ["Korean", "Japanese"], avatar: UA("DBSK Group", "1b5e20") },
    { name: "Big Bang", era: 2006, lang: ["Korean"], avatar: UA("Big Bang Kpop", "b71c1c") },
    { name: "Girls Generation", era: 2007, lang: ["Korean"], avatar: UA("Girls Generation", "bf360c") },
    { name: "2NE1", era: 2009, lang: ["Korean"], avatar: UA("2NE1 Kpop", "4e342e") },
    { name: "SUPER JUNIOR", era: 2005, lang: ["Korean"], avatar: UA("Super Junior", "006064") },
    { name: "PSY", era: 2001, lang: ["Korean"], avatar: W("7/7f/PSY_at_the_White_House_1_%28cropped%29.jpg/220px-PSY_at_the_White_House_1_%28cropped%29.jpg") },
    { name: "EXO", era: 2012, lang: ["Korean"], avatar: UA("EXO Kpop", "1a237e") },
    { name: "BTS", era: 2013, lang: ["Korean", "English"], avatar: W("1/1d/BTS_for_Dispatch_White_Day_Special%2C_27_February_2019_01.jpg/220px-BTS_for_Dispatch_White_Day_Special%2C_27_February_2019_01.jpg") },
    { name: "BLACKPINK", era: 2016, lang: ["Korean", "English"], avatar: W("2/23/Blackpink_PUBG_Mobile_2021.png/220px-Blackpink_PUBG_Mobile_2021.png") },
    { name: "TWICE", era: 2015, lang: ["Korean", "Japanese"], avatar: W("0/07/220826_Twice.jpg/220px-220826_Twice.jpg") },
    { name: "Stray Kids", era: 2017, lang: ["Korean"], avatar: W("7/7b/Stray_Kids_dispatch.jpg/220px-Stray_Kids_dispatch.jpg") },
    { name: "IU", era: 2008, lang: ["Korean"], avatar: W("f/f6/IU_at_Gucci_show_in_Seoul_%28May_2023%29.png/220px-IU_at_Gucci_show_in_Seoul_%28May_2023%29.png") },
    { name: "aespa", era: 2020, lang: ["Korean", "English"], avatar: W("b/b4/Aespa_2022_MAMA_Awards.jpg/220px-Aespa_2022_MAMA_Awards.jpg") },
    { name: "NewJeans", era: 2022, lang: ["Korean"], avatar: UA("NewJeans Kpop", "4a148c") },
    { name: "SEVENTEEN", era: 2015, lang: ["Korean"], avatar: UA("SEVENTEEN Kpop", "006064") },

    // ── SPANISH (1950s → 2020s) ──────────────────────────────────
    { name: "Julio Iglesias", era: 1968, lang: ["Spanish"], avatar: UA("Julio Iglesias", "1a237e") },
    { name: "Shakira", era: 1995, lang: ["Spanish", "English"], avatar: W("e/ed/Shakira_in_World_Economic_Forum_%28cropped%29.jpg/220px-Shakira_in_World_Economic_Forum_%28cropped%29.jpg") },
    { name: "Enrique Iglesias", era: 1995, lang: ["Spanish", "English"], avatar: UA("Enrique Iglesias", "880e4f") },
    { name: "Ricky Martin", era: 1984, lang: ["Spanish", "English"], avatar: UA("Ricky Martin", "4e342e") },
    { name: "Marc Anthony", era: 1988, lang: ["Spanish", "English"], avatar: UA("Marc Anthony", "37474f") },
    { name: "Daddy Yankee", era: 1994, lang: ["Spanish"], avatar: W("6/6f/11Daddy_Yankee_SCL.jpg/220px-11Daddy_Yankee_SCL.jpg") },
    { name: "J Balvin", era: 2004, lang: ["Spanish"], avatar: UA("J Balvin", "006064") },
    { name: "Maluma", era: 2011, lang: ["Spanish"], avatar: UA("Maluma Singer", "b71c1c") },
    { name: "Karol G", era: 2014, lang: ["Spanish"], avatar: W("8/87/Karol_G_2022.png/220px-Karol_G_2022.png") },
    { name: "Bad Bunny", era: 2016, lang: ["Spanish"], avatar: W("f/f6/Bad_Bunny_at_the_Met_Gala_2022.jpg/220px-Bad_Bunny_at_the_Met_Gala_2022.jpg") },
    { name: "Ozuna", era: 2012, lang: ["Spanish"], avatar: UA("Ozuna Singer", "4a148c") },
    { name: "Rosalía", era: 2015, lang: ["Spanish"], avatar: UA("Rosalia Singer", "bf360c") },

    // ── JAPANESE (1960s → 2020s) ─────────────────────────────────
    { name: "Hibari Misora", era: 1946, lang: ["Japanese"], avatar: UA("Hibari Misora", "4a148c") },
    { name: "Akira Kurosawa", era: 1960, lang: ["Japanese"], avatar: UA("Akira Pop", "1b5e20") },
    { name: "Seiko Matsuda", era: 1980, lang: ["Japanese"], avatar: UA("Seiko Matsuda", "880e4f") },
    { name: "B'z", era: 1988, lang: ["Japanese"], avatar: UA("Bz Band Japan", "b71c1c") },
    { name: "Mr. Children", era: 1989, lang: ["Japanese"], avatar: UA("Mr Children", "006064") },
    { name: "Glay", era: 1994, lang: ["Japanese"], avatar: UA("Glay Band", "37474f") },
    { name: "Hikaru Utada", era: 1998, lang: ["Japanese", "English"], avatar: W("b/b5/Utada-Hikaru_2001.jpg/220px-Utada-Hikaru_2001.jpg") },
    { name: "Ayumi Hamasaki", era: 1998, lang: ["Japanese"], avatar: UA("Ayumi Hamasaki", "4e342e") },
    { name: "Arashi", era: 1999, lang: ["Japanese"], avatar: UA("Arashi Band", "1a237e") },
    { name: "Kenshi Yonezu", era: 2010, lang: ["Japanese"], avatar: W("1/17/Kenshi_Yonezu_-_2019.jpg/220px-Kenshi_Yonezu_-_2019.jpg") },
    { name: "YOASOBI", era: 2019, lang: ["Japanese"], avatar: W("4/4b/YOASOBI_20211235_V2.png/220px-YOASOBI_20211235_V2.png") },
    { name: "LiSA", era: 2010, lang: ["Japanese"], avatar: W("e/ea/LiSA_-_Anime_Expo_2023.jpg/220px-LiSA_-_Anime_Expo_2023.jpg") },
    { name: "Official HIGE DANdism", era: 2012, lang: ["Japanese"], avatar: UA("Hige Dan", "006064") },
    { name: "Ado", era: 2017, lang: ["Japanese"], avatar: UA("Ado Singer", "4a148c") },

    // ── PUNJABI ──────────────────────────────────────────────────
    { name: "Gurdas Maan", era: 1980, lang: ["Punjabi"], avatar: UA("Gurdas Maan", "1a237e") },
    { name: "Hans Raj Hans", era: 1988, lang: ["Punjabi"], avatar: UA("Hans Raj Hans", "4e342e") },
    { name: "Harbhajan Mann", era: 1997, lang: ["Punjabi"], avatar: UA("Harbhajan Mann", "b71c1c") },
    { name: "Diljit Dosanjh", era: 2004, lang: ["Punjabi", "Hindi"], avatar: W("9/94/Diljit_Dosanjh_at_the_55th_Filmfare_Awards.jpg/240px-Diljit_Dosanjh_at_the_55th_Filmfare_Awards.jpg") },
    { name: "Guru Randhawa", era: 2013, lang: ["Punjabi", "Hindi"], avatar: UA("Guru Randhawa", "006064") },
    { name: "AP Dhillon", era: 2019, lang: ["Punjabi", "English"], avatar: UA("AP Dhillon", "880e4f") },
    { name: "Afsana Khan", era: 2013, lang: ["Punjabi"], avatar: UA("Afsana Khan", "bf360c") },
    { name: "Sidhu Moose Wala", era: 2017, lang: ["Punjabi"], avatar: UA("Sidhu Moose Wala", "37474f") },

    // ── FRENCH ───────────────────────────────────────────────────
    { name: "Édith Piaf", era: 1935, lang: ["French"], avatar: UA("Edith Piaf", "4a148c") },
    { name: "Charles Aznavour", era: 1948, lang: ["French"], avatar: UA("Charles Aznavour", "1b5e20") },
    { name: "Serge Gainsbourg", era: 1958, lang: ["French"], avatar: UA("Serge Gainsbourg", "880e4f") },
    { name: "France Gall", era: 1963, lang: ["French"], avatar: UA("France Gall", "b71c1c") },
    { name: "Daft Punk", era: 1993, lang: ["French", "English"], avatar: W("0/09/Daft_Punk_D-G_2001.jpg/220px-Daft_Punk_D-G_2001.jpg") },
    { name: "Celine Dion", era: 1981, lang: ["French", "English"], avatar: W("a/a8/Celine_Dion_at_the_2019_Billboard_Music_Awards_%28cropped%29.jpg/220px-Celine_Dion_at_the_2019_Billboard_Music_Awards_%28cropped%29.jpg") },
    { name: "Stromae", era: 2009, lang: ["French"], avatar: W("e/e3/Stromae_-_Vieilles_Charrues_2014.jpg/220px-Stromae_-_Vieilles_Charrues_2014.jpg") },

    // ── ARABIC ───────────────────────────────────────────────────
    { name: "Umm Kulthum", era: 1924, lang: ["Arabic"], avatar: UA("Umm Kulthum", "4a148c") },
    { name: "Fairouz", era: 1950, lang: ["Arabic"], avatar: UA("Fairouz Singer", "1b5e20") },
    { name: "Amr Diab", era: 1983, lang: ["Arabic"], avatar: W("f/f4/Amr_Diab_2014.jpg/220px-Amr_Diab_2014.jpg") },
    { name: "Nancy Ajram", era: 1998, lang: ["Arabic"], avatar: UA("Nancy Ajram", "880e4f") },
    { name: "Elissa", era: 1999, lang: ["Arabic"], avatar: UA("Elissa Singer", "b71c1c") },
    { name: "Sherine", era: 2000, lang: ["Arabic"], avatar: UA("Sherine Singer", "006064") },
    { name: "Mohamed Hamaki", era: 2003, lang: ["Arabic"], avatar: UA("Mohamed Hamaki", "37474f") },

    // ── CHINESE ──────────────────────────────────────────────────
    { name: "Teresa Teng", era: 1967, lang: ["Chinese"], avatar: UA("Teresa Teng", "4a148c") },
    { name: "Jackie Cheung", era: 1985, lang: ["Chinese"], avatar: UA("Jackie Cheung", "1b5e20") },
    { name: "Andy Lau", era: 1985, lang: ["Chinese"], avatar: UA("Andy Lau", "880e4f") },
    { name: "Faye Wong", era: 1989, lang: ["Chinese"], avatar: UA("Faye Wong", "b71c1c") },
    { name: "Jay Chou", era: 2000, lang: ["Chinese"], avatar: W("5/5a/Jay_Chou_in_2019.jpg/220px-Jay_Chou_in_2019.jpg") },
    { name: "JJ Lin", era: 2003, lang: ["Chinese"], avatar: UA("JJ Lin", "006064") },
    { name: "G.E.M.", era: 2008, lang: ["Chinese", "English"], avatar: UA("GEM Singer", "37474f") },
    { name: "Lay Zhang", era: 2012, lang: ["Chinese"], avatar: UA("Lay Zhang", "4e342e") },
    { name: "Hua Chenyu", era: 2013, lang: ["Chinese"], avatar: UA("Hua Chenyu", "1a237e") },

    // ── PORTUGUESE ───────────────────────────────────────────────
    { name: "Caetano Veloso", era: 1967, lang: ["Portuguese"], avatar: UA("Caetano Veloso", "4a148c") },
    { name: "Roberto Carlos", era: 1960, lang: ["Portuguese"], avatar: UA("Roberto Carlos", "1b5e20") },
    { name: "Daniela Mercury", era: 1991, lang: ["Portuguese"], avatar: UA("Daniela Mercury", "880e4f") },
    { name: "Ivete Sangalo", era: 1993, lang: ["Portuguese"], avatar: UA("Ivete Sangalo", "b71c1c") },
    { name: "Anitta", era: 2012, lang: ["Portuguese", "Spanish", "English"], avatar: W("2/2a/Anitta_at_the_2022_MTV_EMAs.png/220px-Anitta_at_the_2022_MTV_EMAs.png") },

    // ── GERMAN ───────────────────────────────────────────────────
    { name: "Marlene Dietrich", era: 1928, lang: ["German"], avatar: UA("Marlene Dietrich", "4a148c") },
    { name: "Nena", era: 1982, lang: ["German"], avatar: UA("Nena Singer", "880e4f") },
    { name: "Scorpions", era: 1965, lang: ["German", "English"], avatar: UA("Scorpions Band", "b71c1c") },
    { name: "Rammstein", era: 1994, lang: ["German"], avatar: W("4/40/Rammstein_-_Stadtpark_Hamburg_-_2022-06-04-_-_Jonas_Rogowski_%2802%29_%28cropped%29.jpg/220px-Rammstein_-_Stadtpark_Hamburg_-_2022-06-04-_-_Jonas_Rogowski_%2802%29_%28cropped%29.jpg") },
    { name: "Tokio Hotel", era: 2005, lang: ["German", "English"], avatar: UA("Tokio Hotel", "006064") },

    // ── TURKISH ──────────────────────────────────────────────────
    { name: "Zeki Müren", era: 1951, lang: ["Turkish"], avatar: UA("Zeki Muren", "4a148c") },
    { name: "Sezen Aksu", era: 1975, lang: ["Turkish"], avatar: UA("Sezen Aksu", "1b5e20") },
    { name: "Tarkan", era: 1992, lang: ["Turkish"], avatar: W("c/ca/Tarkan_04.jpg/220px-Tarkan_04.jpg") },
    { name: "Hadise", era: 2005, lang: ["Turkish"], avatar: UA("Hadise Singer", "880e4f") },
    { name: "Şebnem Ferah", era: 1994, lang: ["Turkish"], avatar: UA("Sebnem Ferah", "b71c1c") },

    // ── BENGALI ──────────────────────────────────────────────────
    { name: "Rabindranath Tagore", era: 1880, lang: ["Bengali"], avatar: UA("Rabindranath Tagore", "4a148c") },
    { name: "Hemanta Mukherjee", era: 1937, lang: ["Bengali", "Hindi"], avatar: UA("Hemanta Mukherjee", "1b5e20") },
    { name: "Manna Dey", era: 1943, lang: ["Bengali", "Hindi"], avatar: UA("Manna Dey", "006064") },
    { name: "Kumar Sanu", era: 1989, lang: ["Bengali", "Hindi"], avatar: UA("Kumar Sanu", "4e342e") },
    { name: "Arijit Singh", era: 2010, lang: ["Bengali", "Hindi"], avatar: W("e/e0/Arijit_Singh_at_the_56th_Filmfare_Award.jpg/240px-Arijit_Singh_at_the_56th_Filmfare_Award.jpg") },
    { name: "Usha Uthup", era: 1969, lang: ["Bengali"], avatar: UA("Usha Uthup", "37474f") },

    // ── KANNADA ──────────────────────────────────────────────────
    { name: "P.B. Srinivas", era: 1958, lang: ["Kannada", "Telugu"], avatar: UA("PB Srinivas", "4a148c") },
    { name: "S.P. Balasubrahmanyam", era: 1966, lang: ["Kannada", "Telugu", "Tamil", "Hindi"], avatar: W("2/2d/SPBalasubrahmanyam.jpg/220px-SPBalasubrahmanyam.jpg") },
    { name: "Rajkumar", era: 1954, lang: ["Kannada"], avatar: UA("Rajkumar Actor", "1b5e20") },
    { name: "Shreya Ghoshal", era: 2002, lang: ["Kannada", "Telugu", "Tamil", "Hindi"], avatar: W("a/a5/Shreya_Ghoshal.jpg/240px-Shreya_Ghoshal.jpg") },
    { name: "Sonu Nigam", era: 1995, lang: ["Kannada", "Hindi"], avatar: W("5/52/Sonu_Nigam.jpg/220px-Sonu_Nigam.jpg") },
    { name: "Vijay Prakash", era: 1998, lang: ["Kannada", "Tamil"], avatar: UA("Vijay Prakash", "880e4f") },

    // ── MALAYALAM ────────────────────────────────────────────────
    { name: "K.J. Yesudas", era: 1961, lang: ["Malayalam", "Hindi", "Tamil", "Telugu"], avatar: UA("KJ Yesudas", "4a148c") },
    { name: "P. Susheela", era: 1955, lang: ["Malayalam", "Tamil", "Telugu"], avatar: UA("P Susheela", "1b5e20") },
    { name: "Chitra", era: 1987, lang: ["Malayalam", "Tamil", "Telugu"], avatar: UA("KS Chitra", "880e4f") },
    { name: "Shreya Ghoshal", era: 2002, lang: ["Malayalam", "Hindi", "Tamil", "Telugu"], avatar: W("a/a5/Shreya_Ghoshal.jpg/240px-Shreya_Ghoshal.jpg") },
    { name: "Sithara Krishnakumar", era: 2007, lang: ["Malayalam"], avatar: UA("Sithara K", "b71c1c") },
    { name: "Vidhu Prathap", era: 2003, lang: ["Malayalam"], avatar: UA("Vidhu Prathap", "006064") },
];

export default function OnboardingPage() {
    const router = useRouter();
    const { user, token } = useAuth();
    const [selectedLangs, setSelectedLangs] = useState<string[]>(["English"]);
    const [selectedArtists, setSelectedArtists] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [hoveredArtist, setHoveredArtist] = useState<string | null>(null);

    const toggleLang = (lang: string) => {
        setSelectedLangs(prev =>
            prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
        );
        setSelectedArtists([]); // reset artist picks when language changes
    };

    const toggleArtist = (name: string) =>
        setSelectedArtists(prev => prev.includes(name) ? prev.filter(a => a !== name) : [...prev, name]);

    // Filter by selected languages, deduplicate by name, sort by era (oldest first)
    const filteredArtists = (() => {
        const seen = new Set<string>();
        return ARTISTS_DATA
            .filter(a => selectedLangs.length === 0 || a.lang.some(lg => selectedLangs.includes(lg)))
            .filter(a => { if (seen.has(a.name)) return false; seen.add(a.name); return true; })
            .sort((a, b) => a.era - b.era);
    })();

    const handleNext = async () => {
        if (selectedLangs.length === 0 || selectedArtists.length < 3) return;
        setIsSubmitting(true);
        try {
            await fetch("http://127.0.0.1:8000/api/preferences", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...(token ? { Authorization: `Bearer ${token}` } : {})
                },
                body: JSON.stringify({
                    user_id: user?.id || "guest",
                    preferred_languages: selectedLangs,
                    favorite_artists: selectedArtists,
                }),
            });
        } catch { /* proceed anyway */ }
        finally {
            router.push("/dashboard");
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-[#0d0d0f] text-white">
            {/* Background blobs */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-5%] left-[15%] w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(0,240,255,0.12) 0%, transparent 65%)" }} />
                <div className="absolute bottom-[-5%] right-[10%] w-[350px] h-[350px] rounded-full" style={{ background: "radial-gradient(circle, rgba(176,38,255,0.14) 0%, transparent 65%)" }} />
            </div>
            <div className="absolute inset-0 pointer-events-none opacity-30" style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
                backgroundSize: "48px 48px"
            }} />

            {/* Header */}
            <div className="relative z-10 text-center pt-8 pb-4">
                <h1 className="text-xl font-black tracking-[0.4em] text-white mb-1">EMOTUNE</h1>
                <p className="text-[10px] text-[rgba(255,255,255,0.4)] tracking-[0.3em] uppercase">USER ONBOARDING</p>
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row gap-0 min-h-[calc(100vh-80px)]">

                {/* LEFT — Language Selection */}
                <div className="lg:w-[380px] shrink-0 flex flex-col p-8 md:p-10" style={{ background: "rgba(0,0,0,0.3)", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-black leading-tight mb-2 text-white">
                            Let&apos;s build your<br />sound profile
                        </h2>
                        <p className="text-sm text-[rgba(255,255,255,0.5)] mb-2">Dive into the soundscape</p>
                        <p className="text-[11px] text-[rgba(255,255,255,0.35)] tracking-wide max-w-xs">
                            Pick a language to see artists from that era
                        </p>

                        <div className="mt-8">
                            <div className="text-xs text-[rgba(255,255,255,0.5)] mb-3 font-mono">
                                <span className="text-[rgba(255,255,255,0.3)]">STEP 1 //</span>{" "}
                                <span className="font-bold text-white">Choose your language</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 overflow-y-auto" style={{ maxHeight: "calc(100vh - 360px)" }}>
                                {LANGUAGES.map(lang => {
                                    const sel = selectedLangs.includes(lang.code);
                                    return (
                                        <button key={lang.code} onClick={() => toggleLang(lang.code)}
                                            className="relative flex flex-col items-center py-3 px-2 rounded-xl text-center transition-all duration-200 overflow-hidden"
                                            style={{
                                                background: sel ? "rgba(0,240,255,0.08)" : "rgba(255,255,255,0.04)",
                                                border: `1px solid ${sel ? "rgba(0,240,255,0.5)" : "rgba(255,255,255,0.08)"}`,
                                                boxShadow: sel ? "0 0 15px rgba(0,240,255,0.15)" : "none"
                                            }}>
                                            {sel && (
                                                <div className="absolute top-1.5 right-1.5 w-3 h-3 rounded-full bg-[#00f0ff] flex items-center justify-center">
                                                    <Check className="w-2 h-2 text-black" strokeWidth={4} />
                                                </div>
                                            )}
                                            <span className="text-xl mb-0.5">{lang.flag}</span>
                                            <span className={`text-[10px] font-bold ${sel ? "text-[#00f0ff]" : "text-white"}`}>{lang.code}</span>
                                            <span className="text-[8px] text-[rgba(255,255,255,0.4)] mt-0.5 truncate w-full text-center">{lang.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT — Artist Grid */}
                <div className="flex-1 flex flex-col p-8 md:p-10">
                    <div className="mb-5 flex items-center justify-between flex-wrap gap-2">
                        <div>
                            <div className="text-xs text-[rgba(255,255,255,0.5)] mb-1 font-mono">
                                <span className="text-[rgba(255,255,255,0.3)]">STEP 2 //</span>{" "}
                                <span className="font-bold text-white">Select your favorite artists</span>
                            </div>
                            <p className="text-[11px] text-[rgba(255,255,255,0.35)]">
                                Ordered oldest → latest · Choose at least 3 ·{" "}
                                <span className="text-[#00f0ff] font-bold">{selectedArtists.length} selected</span>
                            </p>
                        </div>
                        <div className="text-[10px] font-mono text-[rgba(255,255,255,0.35)]">
                            {filteredArtists.length} artists shown
                        </div>
                    </div>

                    {/* Artist scroll area */}
                    <div className="flex-1 overflow-y-auto rounded-[20px] border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.3)] p-5"
                        style={{ maxHeight: "calc(100vh - 260px)" }}>
                        {filteredArtists.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full opacity-50">
                                <div className="text-4xl mb-4">🎵</div>
                                <div className="text-sm tracking-widest uppercase mb-1">No Artists Found</div>
                                <div className="text-[10px] font-mono">Select a language on the left</div>
                            </div>
                        ) : (
                            <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))" }}>
                                {filteredArtists.map(artist => {
                                    const sel = selectedArtists.includes(artist.name);
                                    const hov = hoveredArtist === artist.name;
                                    return (
                                        <motion.button
                                            key={`${artist.name}-${artist.era}`}
                                            onClick={() => toggleArtist(artist.name)}
                                            onHoverStart={() => setHoveredArtist(artist.name)}
                                            onHoverEnd={() => setHoveredArtist(null)}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="relative flex flex-col items-center gap-2"
                                            title={`${artist.name} (${artist.era}s)`}
                                        >
                                            {/* Avatar circle — 88px */}
                                            <div className="relative w-[88px] h-[88px] rounded-full overflow-hidden shrink-0"
                                                style={{
                                                    border: sel
                                                        ? "3px solid #00f0ff"
                                                        : hov
                                                            ? "2.5px solid rgba(255,255,255,0.5)"
                                                            : "2.5px solid rgba(255,255,255,0.15)",
                                                    boxShadow: sel
                                                        ? "0 0 0 4px rgba(0,240,255,0.2), 0 0 25px rgba(0,240,255,0.4)"
                                                        : hov
                                                            ? "0 0 15px rgba(255,255,255,0.1)"
                                                            : "none",
                                                    transition: "box-shadow 0.2s, border 0.2s",
                                                }}>
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={artist.avatar}
                                                    alt={artist.name}
                                                    className="w-full h-full object-cover"
                                                    referrerPolicy="no-referrer"
                                                    onError={(e) => {
                                                        (e.target as HTMLImageElement).src = UA(artist.name.slice(0, 2));
                                                    }}
                                                />
                                                {/* Selected overlay */}
                                                {sel && (
                                                    <div className="absolute inset-0 bg-[rgba(0,240,255,0.12)] flex items-end justify-end p-1">
                                                        <div className="w-6 h-6 rounded-full bg-[#00f0ff] flex items-center justify-center shadow-lg"
                                                            style={{ border: "2px solid #0d0d0f" }}>
                                                            <Check className="w-3.5 h-3.5 text-black" strokeWidth={3.5} />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Name + Era */}
                                            <div className="flex flex-col items-center gap-0.5 w-[96px]">
                                                <span className="text-[11px] font-bold text-white text-center leading-tight line-clamp-2"
                                                    style={{ color: sel ? "#00f0ff" : hov ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.7)" }}>
                                                    {artist.name}
                                                </span>
                                                <span className="text-[9px] font-mono text-[rgba(255,255,255,0.35)]">
                                                    {artist.era}s
                                                </span>
                                            </div>
                                        </motion.button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="mt-5 flex items-center justify-between gap-4 flex-wrap">
                        <p className="text-[11px] text-[rgba(255,255,255,0.4)] font-mono">
                            {selectedArtists.length < 3
                                ? `Pick ${3 - selectedArtists.length} more to continue`
                                : `✓ Ready! ${selectedArtists.length} artists selected`}
                        </p>
                        <button
                            onClick={handleNext}
                            disabled={selectedArtists.length < 3 || isSubmitting}
                            className="flex items-center gap-3 px-10 py-4 rounded-2xl font-black tracking-[0.25em] text-sm uppercase transition-all duration-300 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
                            style={{ background: "#00f0ff", color: "#0d0d0f", boxShadow: "0 0 30px rgba(0,240,255,0.4)" }}>
                            {isSubmitting ? "SAVING..." : "NEXT → DASHBOARD"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
