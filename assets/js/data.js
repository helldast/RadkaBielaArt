/*
 * Radka Biela Art: all site content lives here.
 * Add a painting: copy one object in `paintings`, change its values, save.
 * Add an exhibition: copy one object in `exhibitions`.
 * Dates use the format YYYY-MM-DD.
 */
window.RB = {
  /* Formspree: sign up at formspree.io and create a form that sends to
     radkabiela.art@gmail.com, then paste its ID here (e.g. "xpzvqkab").
     While it is empty, the form opens the visitor's e-mail program instead. */
  formspreeId: "mljjzlrg",

  contact: {
    email: "radkabiela.art@gmail.com",
    phone: "602 879 044",
    phoneHref: "+420602879044",
    facebook: "", // fill in once the page exists
    instagram: ""
  },

  /* Shown on cenik.html. Fill in `price` (e.g. "4 500 Kč" or "4 000 – 6 000 Kč")
     once the categories are decided. Assign a painting with `category: "A"`. */
  categories: [
    { id: "A", price: "" },
    { id: "B", price: "" },
    { id: "C", price: "" }
  ],

  labels: {
    status: {
      "k-rezervaci": "Lze rezervovat",
      "rezervovano": "Rezervováno",
      "prodano": "Prodáno",
      "rozpracovano": "Rozpracováno"
    },
    technique: {
      "olej": "Olejomalba",
      "olej-akryl": "Olejomalba s akrylovou podmalbou"
    },
    subject: {
      "krajina": "Krajina",
      "zatisi": "Zátiší"
    },
    size: {
      "maly": "Malý formát",
      "stredni": "Střední formát",
      "velky": "Velký formát"
    }
  },

  /*
   * w / h = real width and height in cm (used to show paintings to scale).
   * size  = the size as Radka writes it.
   * status: "k-rezervaci" | "rezervovano" | "prodano" | "rozpracovano"
   * technique: "olej" | "olej-akryl"
   * subject: "krajina" | "zatisi"
   * category: "A" | "B" | "C" | null (null = not assigned yet)
   * accent: a colour from the painting, re-tints the page while it is shown.
   * featured: true = also shown in the big painting at the top of the home page.
   * dabs: five close-up points (x, y in % of the image), with the colour found there.
   */
  paintings: [
    {
      id: "ostrava-svinov",
      title: "Ostrava-Svinov",
      image: "accessories/paintings/1.jpg",
      thumb: "accessories/paintings/thumb/1.jpg",
      w: 50, h: 70, size: "50 × 70 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "k-rezervaci",
      subject: "krajina",
      category: null,
      accent: "#7A5C98",
      alt: "Břeh řeky s kvetoucím fialovým kyprejem a trsy trávy, v pozadí zelené keře odrážející se na hladině.",
      dabs: [
        { x: 40, y: 47, c: "#979E68", label: "Kvetoucí kyprej" },
        { x: 10, y: 58, c: "#C2C8CA", label: "Světlo na hladině" },
        { x: 40, y: 86, c: "#303A16", label: "Trsy trávy" },
        { x: 72, y: 10, c: "#86892C", label: "Prosvětlené listí" },
        { x: 45, y: 28, c: "#B1B371", label: "Odraz ve vodě" }
      ]
    },
    {
      id: "vinice",
      featured: true, // shown in the big rotating painting at the top of the home page
      title: "Vinice",
      image: "accessories/paintings/2.jpg",
      thumb: "accessories/paintings/thumb/2.jpg",
      w: 70, h: 50, size: "50 × 70 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "k-rezervaci",
      subject: "krajina",
      category: null,
      accent: "#7D6E22",
      alt: "Řady vinné révy ve vysoké suché trávě, za nimi zalesněné kopce s vápencovými skalami pod oblačným nebem.",
      dabs: [
        { x: 22, y: 7, c: "#A4BDCB", label: "Oblačné nebe" },
        { x: 55, y: 24, c: "#767750", label: "Skalnaté kopce" },
        { x: 45, y: 44, c: "#647112", label: "Listí révy" },
        { x: 35, y: 80, c: "#8A8037", label: "Suchá tráva" },
        { x: 92, y: 30, c: "#525732", label: "Strom u vinice" }
      ]
    },
    {
      id: "cesky-krumlov",
      featured: true,
      title: "Český Krumlov (brána)",
      image: "accessories/paintings/3.jpg",
      thumb: "accessories/paintings/thumb/3.jpg",
      w: 40, h: 30, size: "30 × 40 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "k-rezervaci",
      subject: "krajina",
      category: null,
      accent: "#A3313B",
      alt: "Zahradní cesta vedoucí pod dřevěnou pergolu porostlou červenými růžemi, kolem stromy a slunná tráva.",
      dabs: [
        { x: 55, y: 15, c: "#6C4A2E", label: "Růže na pergole" },
        { x: 50, y: 52, c: "#E9E6D1", label: "Slunná cesta" },
        { x: 75, y: 78, c: "#858434", label: "Tráva" },
        { x: 13, y: 62, c: "#696B39", label: "Stín pod stromy" },
        { x: 42, y: 37, c: "#8E7737", label: "Lavička" }
      ]
    },
    {
      id: "pivonka",
      title: "Pivoňka",
      image: "accessories/paintings/4.jpg",
      thumb: "accessories/paintings/thumb/4.jpg",
      w: 20, h: 60, size: "20 × 60 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "k-rezervaci",
      subject: "zatisi",
      category: null,
      accent: "#9C4F78",
      alt: "Zátiší: růžová pivoňka v bílé protáhlé váze na tyrkysovém stole, dva opadané květy vedle, šedomodré pozadí.",
      dabs: [
        { x: 25, y: 10, c: "#9C6F8C", label: "Květ pivoňky" },
        { x: 70, y: 62, c: "#D0CFCB", label: "Bílá váza" },
        { x: 55, y: 26, c: "#3C4224", label: "Listy" },
        { x: 30, y: 88, c: "#0F2720", label: "Tyrkysový stůl" },
        { x: 60, y: 84, c: "#B0638A", label: "Opadaný květ" }
      ]
    },
    {
      id: "cesky-krumlov-zahrada",
      title: "Český Krumlov (zahrada)",
      image: "accessories/paintings/5.jpg",
      thumb: "accessories/paintings/thumb/5.jpg",
      w: 40, h: 50, size: "40 × 50 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "k-rezervaci",
      subject: "krajina",
      category: null,
      accent: "#8E3A4A",
      alt: "Zahrada s rozkvetlou loukou a růžovými keři, uprostřed vysoký strom, za ním mezi korunami prosvítají červené střechy domů.",
      dabs: [
        { x: 32, y: 38, c: "#6F3B36", label: "Kvetoucí keř" },
        { x: 55, y: 20, c: "#5A6B1E", label: "Koruna stromu" },
        { x: 55, y: 72, c: "#CAADB6", label: "Růžové květy" },
        { x: 70, y: 58, c: "#3D570B", label: "Slunný trávník" },
        { x: 75, y: 30, c: "#909A5E", label: "Prosvětlené listí" }
      ]
    },
    {
      id: "polsko",
      featured: true,
      title: "Polsko",
      image: "accessories/paintings/6.jpg",
      thumb: "accessories/paintings/thumb/6.jpg",
      w: 50, h: 50, size: "50 × 50 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "k-rezervaci",
      subject: "krajina",
      category: null,
      accent: "#3F6E9E",
      alt: "Písečná cesta mezi dunami porostlými trávou, lemovaná dřevěnými kůly s provazem, vede k moři pod zataženým modrým nebem.",
      dabs: [
        { x: 30, y: 20, c: "#7EA0C9", label: "Zatažené nebe" },
        { x: 62, y: 50, c: "#5C8FBC", label: "Moře na obzoru" },
        { x: 15, y: 72, c: "#838474", label: "Trávy na duně" },
        { x: 52, y: 75, c: "#CED0D3", label: "Písečná cesta" },
        { x: 88, y: 30, c: "#7C8985", label: "Borovice" }
      ]
    },
    {
      id: "topoly",
      title: "Topoly",
      image: "accessories/paintings/7.jpg",
      thumb: "accessories/paintings/thumb/7.jpg",
      w: 25, h: 30, size: "25 × 30 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "k-rezervaci",
      subject: "krajina",
      category: null,
      accent: "#8A6A4A",
      alt: "Tři vysoké štíhlé topoly bez listí na suché louce, v pozadí zelené kopce pod sytě modrým nebem.",
      dabs: [
        { x: 42, y: 40, c: "#AC9A84", label: "Topol" },
        { x: 15, y: 10, c: "#4685D4", label: "Modré nebe" },
        { x: 12, y: 54, c: "#576C63", label: "Zelené kopce" },
        { x: 50, y: 85, c: "#525331", label: "Suchá louka" },
        { x: 18, y: 72, c: "#696A3B", label: "Keře" }
      ]
    },
    {
      id: "z-rozhledny-cvilin",
      title: "Z rozhledny Cvilín",
      image: "accessories/paintings/8.jpg",
      thumb: "accessories/paintings/thumb/8.jpg",
      w: 40, h: 30, size: "30 × 40 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "k-rezervaci",
      subject: "krajina",
      category: null,
      accent: "#A55A66",
      alt: "Pohled z výšky na zalesněný kopec s věžemi poutního kostela a na prosluněná pole v krajině pod světlou oblohou.",
      dabs: [
        { x: 28, y: 37, c: "#CCCFCE", label: "Věže kostela" },
        { x: 20, y: 20, c: "#BBC2C9", label: "Oblaka" },
        { x: 85, y: 55, c: "#7A8337", label: "Pole ve slunci" },
        { x: 30, y: 80, c: "#4D581F", label: "Zeleň lesa" },
        { x: 62, y: 59, c: "#464A30", label: "Stromek v poli" }
      ]
    },
    {
      id: "pole-se-senem",
      featured: true,
      title: "Pole se senem",
      image: "accessories/paintings/9.jpg",
      thumb: "accessories/paintings/thumb/9.jpg",
      w: 40, h: 30, size: "30 × 40 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "k-rezervaci",
      subject: "krajina",
      category: null,
      accent: "#8F7425",
      alt: "Posečené zlatavé pole s balíky sena na mírném svahu, lemované stromy, nad ním se stahují tmavé bouřkové mraky.",
      dabs: [
        { x: 85, y: 12, c: "#8A818A", label: "Bouřkové mraky" },
        { x: 29, y: 68, c: "#DDC470", label: "Balík sena" },
        { x: 55, y: 62, c: "#E2BB5F", label: "Posečené pole" },
        { x: 37, y: 45, c: "#362E15", label: "Strom na obzoru" },
        { x: 30, y: 88, c: "#B19D4D", label: "Vysoká tráva" }
      ]
    },
    {
      id: "ostrava-piskove-doly",
      title: "Ostrava – Pískové doly",
      image: "accessories/paintings/10.jpg",
      thumb: "accessories/paintings/thumb/10.jpg",
      w: 70, h: 50, size: "50 × 70 cm",
      support: "na plátně",
      technique: "olej",
      year: 2026,
      status: "rezervovano",
      subject: "krajina",
      category: null,
      accent: "#5E7A2C",
      alt: "Rybník obklopený stromy a rákosím s fialovými květy, vlevo dřevěná lavička a cesta pod stromořadím, nad tím modré nebe.",
      dabs: [
        { x: 45, y: 54, c: "#CDE1FA", label: "Hladina rybníka" },
        { x: 10, y: 74, c: "#AFA1B2", label: "Lavička" },
        { x: 72, y: 76, c: "#81845F", label: "Rostliny u břehu" },
        { x: 50, y: 6, c: "#9DCAFA", label: "Modré nebe" },
        { x: 25, y: 20, c: "#A6AA6E", label: "Stromořadí" }
      ]
    }
  ],

  exhibitions: [
    {
      venue: "Kulturní dům Hlučín",
      city: "Hlučín",
      address: "Opavská 124/18, Hlučín",
      note: "Vstup zdarma",
      hours: ["Po 8.00–18.00", "Út 8.00–15.30", "St 8.00–15.30", "Čt 10.00–18.00", "Pá 8.00–14.00"],
      leaflet: "accessories/exhibitions/Leaflet - exhibition1.pdf",
      from: "2027-01-05",
      to: "2027-01-31"
    },
    {
      venue: "Dům kultury Akord",
      city: "Ostrava",
      from: "2027-05-02",
      to: null // end date not known yet
    }
  ]
};
