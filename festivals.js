const FESTIVALS_YEAR = 2027;

const FESTIVALS_DATA = [
  {
    id: "new-years-day",
    date: "2027-01-01",
    label: "1 Jan",
    name: "New Year's Day",
    description: "Marks the first day of the Gregorian calendar year, celebrated with fresh beginnings and community gatherings."
  },
  {
    id: "makar-sankranti",
    date: "2027-01-14",
    label: "14 Jan",
    name: "Makar Sankranti",
    description: "Harvest festival marking the sun's northward journey into Capricorn, celebrated with kites, bonfires, and sesame sweets."
  },
  {
    id: "pongal",
    date: "2027-01-15",
    label: "15 Jan",
    name: "Pongal",
    description: "South Indian harvest thanksgiving festival dedicated to the Sun God, featuring traditional sweet rice dishes and kolam art."
  },
  {
    id: "guru-govind-singh-jayanti",
    date: "2027-01-15",
    label: "15 Jan",
    name: "Guru Govind Singh Jayanti",
    description: "Commemorates the birth anniversary of Guru Gobind Singh Ji, the tenth Sikh Guru, honored with prayers and kirtan."
  },
  {
    id: "republic-day",
    date: "2027-01-26",
    label: "26 Jan",
    name: "Republic Day",
    description: "Celebrates the adoption of the Constitution of India in 1950 with flag hoisting, parades, and patriotic programs."
  },
  {
    id: "ramadan-start",
    date: "2027-02-09",
    label: "9 Feb",
    name: "Ramadan Start",
    description: "Marks the beginning of the holy month of fasting, prayer, reflection, and charity observed by Muslims worldwide."
  },
  {
    id: "vasant-panchami",
    date: "2027-02-11",
    label: "11 Feb",
    name: "Vasant Panchami",
    description: "Spring festival honoring Goddess Saraswati, the patron of arts, music, and knowledge, marked by yellow attire."
  },
  {
    id: "shivaji-jayanti",
    date: "2027-02-19",
    label: "19 Feb",
    name: "Shivaji Jayanti",
    description: "Birth anniversary of Chhatrapati Shivaji Maharaj, celebrating his courage, leadership, and Maratha heritage."
  },
  {
    id: "guru-ravidas-jayanti",
    date: "2027-02-20",
    label: "20 Feb",
    name: "Guru Ravidas Jayanti",
    description: "Honors the 14th-century saint and poet Guru Ravidas, remembered for his teachings on equality and devotion."
  },
  {
    id: "maharishi-dayanand-saraswati-jayanti",
    date: "2027-03-02",
    label: "2 Mar",
    name: "Maharishi Dayanand Saraswati Jayanti",
    description: "Birth anniversary of Swami Dayanand Saraswati, social reformer and founder of the Arya Samaj movement."
  },
  {
    id: "jamat-ul-vida",
    date: "2027-03-05",
    label: "5 Mar",
    name: "Jamat Ul-Vida",
    description: "The final Friday of Ramadan, observed with special congregational prayers before Eid-ul-Fitr."
  },
  {
    id: "maha-shivaratri",
    date: "2027-03-06",
    label: "6 Mar",
    name: "Maha Shivaratri",
    description: "Sacred night dedicated to Lord Shiva, observed with night-long vigils, chanting, and temple offerings."
  },
  {
    id: "ramzan-id",
    date: "2027-03-10",
    label: "10 Mar",
    name: "Ramzan Id",
    description: "Eid-ul-Fitr celebrates the conclusion of Ramadan with festive prayers, feasts, and sharing with the community."
  },
  {
    id: "holi",
    date: "2027-03-22",
    label: "22 Mar",
    name: "Holi",
    description: "The vibrant festival of colors celebrating the arrival of spring, joy, and unity."
  },
  {
    id: "dolyatra",
    date: "2027-03-22",
    label: "22 Mar",
    name: "Dolyatra",
    description: "Spring swing festival celebrated in eastern India with colors, music, and processions of Radha and Krishna."
  },
  {
    id: "holika-dahana",
    date: "2027-03-22",
    label: "22 Mar",
    name: "Holika Dahana",
    description: "Bonfire ritual symbolizing the triumph of good over evil on the eve of Holi."
  },
  {
    id: "good-friday",
    date: "2027-03-26",
    label: "26 Mar",
    name: "Good Friday",
    description: "Solemn Christian observance commemorating the crucifixion of Jesus Christ."
  },
  {
    id: "easter-day",
    date: "2027-03-28",
    label: "28 Mar",
    name: "Easter Day",
    description: "Christian festival celebrating the resurrection of Jesus Christ, symbolizing renewal and hope."
  },
  {
    id: "chaitra-sukhladi",
    date: "2027-04-07",
    label: "7 Apr",
    name: "Chaitra Sukhladi",
    description: "Marks the first day of the lunar Chaitra month and the start of the traditional Hindu New Year."
  },
  {
    id: "ugadi",
    date: "2027-04-07",
    label: "7 Apr",
    name: "Ugadi",
    description: "New Year festival celebrated in Andhra Pradesh, Telangana, and Karnataka with Ugadi Pachadi and floral decor."
  },
  {
    id: "gudi-padwa",
    date: "2027-04-07",
    label: "7 Apr",
    name: "Gudi Padwa",
    description: "Maharashtrian New Year celebrated by raising decorated Gudis outside homes for prosperity."
  },
  {
    id: "cheti-chand",
    date: "2027-04-07",
    label: "7 Apr",
    name: "Cheti Chand",
    description: "Sindhi New Year honoring the birth of Jhulelal, celebrated with processions and community feasts."
  },
  {
    id: "vaisakhi",
    date: "2027-04-14",
    label: "14 Apr",
    name: "Vaisakhi",
    description: "Spring harvest festival in Punjab and the anniversary of the Khalsa Panth's founding."
  },
  {
    id: "vishu",
    date: "2027-04-14",
    label: "14 Apr",
    name: "Vishu",
    description: "Kerala's traditional New Year celebrated with Vishukkani arrangements of flowers, fruits, and lamps."
  },
  {
    id: "mesadi",
    date: "2027-04-14",
    label: "14 Apr",
    name: "Mesadi",
    description: "Solar New Year marking the sun's entry into Aries, observed across several regions of India."
  },
  {
    id: "ambedkar-jayanti",
    date: "2027-04-14",
    label: "14 Apr",
    name: "Ambedkar Jayanti",
    description: "Birth anniversary of Dr. B. R. Ambedkar, chief architect of the Indian Constitution and champion of equality."
  },
  {
    id: "rama-navami",
    date: "2027-04-15",
    label: "15 Apr",
    name: "Rama Navami",
    description: "Celebrates the birth of Lord Rama with devotional singing, temple rituals, and storytelling."
  },
  {
    id: "bahag-bihu",
    date: "2027-04-15",
    label: "15 Apr",
    name: "Bahag Bihu (Assam)",
    description: "Assamese New Year and spring harvest festival celebrated with traditional Bihu dance and folk music."
  },
  {
    id: "vaisakhadi",
    date: "2027-04-15",
    label: "15 Apr",
    name: "Vaisakhadi (Bengal)",
    description: "Bengali New Year (Pohela Boishakh) celebrated with cultural programs, art fairs, and sweets."
  },
  {
    id: "mahavir-jayanti",
    date: "2027-04-19",
    label: "19 Apr",
    name: "Mahavir Jayanti",
    description: "Birth anniversary of Lord Mahavira, celebrating Jain principles of non-violence and compassion."
  },
  {
    id: "birthday-of-rabindranath",
    date: "2027-05-09",
    label: "9 May",
    name: "Birthday of Rabindranath",
    description: "Rabindra Jayanti honors Nobel laureate Rabindranath Tagore with poetry, music, and cultural performances."
  },
  {
    id: "bakrid",
    date: "2027-05-17",
    label: "17 May",
    name: "Bakrid",
    description: "Eid-ul-Adha commemorates devotion and sacrifice with morning prayers, charity, and family gatherings."
  },
  {
    id: "buddha-purnima",
    date: "2027-05-20",
    label: "20 May",
    name: "Buddha Purnima",
    description: "Celebrates the birth, enlightenment, and passing of Gautama Buddha with peaceful prayer gatherings."
  },
  {
    id: "muharram-ashura",
    date: "2027-06-16",
    label: "16 Jun",
    name: "Muharram/Ashura",
    description: "Day of remembrance and reflection in the Islamic calendar honoring Imam Hussain."
  },
  {
    id: "rath-yatra",
    date: "2027-07-05",
    label: "5 Jul",
    name: "Rath Yatra",
    description: "Grand chariot festival of Lord Jagannath celebrated with vibrant processions and devotion."
  },
  {
    id: "independence-day",
    date: "2027-08-15",
    label: "15 Aug",
    name: "Independence Day",
    description: "Marks India's independence in 1947 with flag hoisting, cultural showcases, and patriotic tributes."
  },
  {
    id: "milad-un-nabi",
    date: "2027-08-15",
    label: "15 Aug",
    name: "Milad un-Nabi",
    description: "Commemorates the birth of Prophet Muhammad with prayers, community meals, and reflection."
  },
  {
    id: "parsi-new-year",
    date: "2027-08-15",
    label: "15 Aug",
    name: "Parsi New Year",
    description: "Nowruz celebrated by the Parsi community with floral decorations, traditional feasts, and goodwill."
  },
  {
    id: "raksha-bandhan",
    date: "2027-08-17",
    label: "17 Aug",
    name: "Raksha Bandhan",
    description: "Celebrates the bond between siblings with the tying of sacred rakhi threads and exchange of sweets."
  },
  {
    id: "janmashtami",
    date: "2027-08-25",
    label: "25 Aug",
    name: "Janmashtami",
    description: "Celebrates the birth of Lord Krishna with midnight prayers, dahi handi, and devotional music."
  },
  {
    id: "janmashtami-smarta",
    date: "2027-08-25",
    label: "25 Aug",
    name: "Janmashtami (Smarta)",
    description: "Smarta tradition observance of Lord Krishna's birth anniversary with fasting and bhajans."
  },
  {
    id: "ganesh-chaturthi",
    date: "2027-09-04",
    label: "4 Sep",
    name: "Ganesh Chaturthi",
    description: "Celebrates Lord Ganesha, the remover of obstacles, with artistic clay idols, music, and modaks."
  },
  {
    id: "onam",
    date: "2027-09-12",
    label: "12 Sep",
    name: "Onam",
    description: "Kerala's harvest festival famous for Pookkalam flower carpets, boat races, and the Onasadya feast."
  },
  {
    id: "sharad-navratri",
    date: "2027-09-30",
    label: "30 Sep",
    name: "First Day of Sharad Navratri",
    description: "Opens the nine-night festival honoring Goddess Durga with garba, dandiya, and devotional art."
  },
  {
    id: "gandhi-jayanti",
    date: "2027-10-02",
    label: "2 Oct",
    name: "Mahatma Gandhi Jayanti",
    description: "Honors the birth anniversary of Mahatma Gandhi and his enduring message of peace and non-violence."
  },
  {
    id: "durga-puja-start",
    date: "2027-10-05",
    label: "5 Oct",
    name: "First Day of Durga Puja Festivities",
    description: "Marks the beginning of Durga Puja celebrations with artistic pandals and cultural gatherings."
  },
  {
    id: "maha-saptami",
    date: "2027-10-06",
    label: "6 Oct",
    name: "Maha Saptami",
    description: "Seventh day of Navratri and Durga Puja, featuring morning rituals and festive community celebrations."
  },
  {
    id: "maha-ashtami",
    date: "2027-10-07",
    label: "7 Oct",
    name: "Maha Ashtami",
    description: "Eighth day of Durga Puja celebrated with Pushpanjali offerings and traditional dhak beats."
  },
  {
    id: "maha-navami",
    date: "2027-10-08",
    label: "8 Oct",
    name: "Maha Navami",
    description: "Ninth day of Navratri and Durga Puja, marked by special prayers and cultural performances."
  },
  {
    id: "dussehra",
    date: "2027-10-09",
    label: "9 Oct",
    name: "Dussehra",
    description: "Vijayadashami celebrates the victory of good over evil with Ramlila enactments and festive processions."
  },
  {
    id: "valmiki-jayanti",
    date: "2027-10-15",
    label: "15 Oct",
    name: "Maharishi Valmiki Jayanti",
    description: "Birth anniversary of sage Valmiki, revered author of the epic Ramayana."
  },
  {
    id: "karaka-chaturthi",
    date: "2027-10-18",
    label: "18 Oct",
    name: "Karaka Chaturthi",
    description: "Karwa Chauth observance marked by fasting until moonrise and prayers for family well-being."
  },
  {
    id: "naraka-chaturdasi",
    date: "2027-10-28",
    label: "28 Oct",
    name: "Naraka Chaturdasi",
    description: "Choti Diwali, celebrated on the eve of Diwali with morning oil baths, lamps, and rangoli."
  },
  {
    id: "diwali",
    date: "2027-10-29",
    label: "29 Oct",
    name: "Diwali/Deepavali",
    description: "The festival of lights symbolizing the triumph of light over darkness, celebrated with diyas and rangoli."
  },
  {
    id: "govardhan-puja",
    date: "2027-10-30",
    label: "30 Oct",
    name: "Govardhan Puja",
    description: "Celebrated the day after Diwali with Annakut offerings honoring Lord Krishna's protection."
  },
  {
    id: "bhai-duj",
    date: "2027-10-31",
    label: "31 Oct",
    name: "Bhai Duj",
    description: "Celebrates the affectionate bond between brothers and sisters at the close of Diwali festivities."
  },
  {
    id: "chhat-puja",
    date: "2027-11-04",
    label: "4 Nov",
    name: "Chhat Puja (Pratihar Sashthi/Surya Sashthi)",
    description: "Ancient sun-worship festival expressing gratitude to Surya Dev and Chhathi Maiya by riverbanks."
  },
  {
    id: "guru-nanak-jayanti",
    date: "2027-11-14",
    label: "14 Nov",
    name: "Guru Nanak Jayanti",
    description: "Birth anniversary of Guru Nanak Dev Ji, founder of Sikhism, celebrated with langar and hymns."
  },
  {
    id: "guru-tegh-bahadur",
    date: "2027-11-24",
    label: "24 Nov",
    name: "Guru Tegh Bahadur's Martyrdom Day",
    description: "Solemnly honors the ninth Sikh Guru for his supreme sacrifice in defense of religious freedom."
  },
  {
    id: "hazarat-ali-birthday",
    date: "2027-12-12",
    label: "12 Dec",
    name: "Hazarat Ali's Birthday",
    description: "Commemorates the birth of Hazrat Ali, remembered for wisdom, justice, and compassion."
  },
  {
    id: "christmas-eve",
    date: "2027-12-24",
    label: "24 Dec",
    name: "Christmas Eve",
    description: "The evening before Christmas, marked by carols, candlelight services, and festive preparations."
  },
  {
    id: "christmas",
    date: "2027-12-25",
    label: "25 Dec",
    name: "Christmas",
    description: "Celebrates the birth of Jesus Christ with joy, decorations, music, and gift-giving."
  }
];
