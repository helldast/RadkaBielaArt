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
      image: "paintings/1.jpg",
      thumb: "paintings/thumb/1.jpg",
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
      image: "paintings/2.jpg",
      thumb: "paintings/thumb/2.jpg",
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
      title: "Český Krumlov",
      image: "paintings/3.jpg",
      thumb: "paintings/thumb/3.jpg",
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
      image: "paintings/4.jpg",
      thumb: "paintings/thumb/4.jpg",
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
    }
  ],

  exhibitions: [
    {
      venue: "Kulturní dům Hlučín",
      city: "Hlučín",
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
