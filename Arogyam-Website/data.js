// Recipe data for the KSSP Arogyam healthy recipes book.
// Each recipe has the same structure in Malayalam (ml) and English (en).
window.AROGYAM = {
  cover: "images/00-cover.jpg",
  ui: {
    ml: {
      lang: "മലയാളം",
      org: "കേരള ശാസ്ത്രസാഹിത്യ പരിഷത്ത് · ആരോഗ്യം",
      title: "ആരോഗ്യകരമായ വിഭവങ്ങൾ",
      motto: "ഭക്ഷണം ആരോഗ്യകരമായിരിക്കണം, ആസ്വാദ്യകരമായിരിക്കണം, അളവിനനുസരിച്ചായിരിക്കണം.",
      list: "വിഭവങ്ങളുടെ പട്ടിക",
      ingredients: "ചേരുവകൾ",
      method: "തയ്യാറാക്കുന്ന വിധം",
      nutrition: "പോഷകമൂല്യം",
      notes: "ശ്രദ്ധിക്കാൻ",
      breakdown: "ഊർജ്ജം – ചേരുവ തിരിച്ച്",
      download: "PDF ഡൗൺലോഡ് ചെയ്യുക",
      downloadMl: "മലയാളം PDF",
      downloadEn: "English PDF",
      disclaimer: "പോഷകമൂല്യങ്ങൾ ഏകദേശ കണക്കുകൾ മാത്രമാണ്. പ്രമേഹം പോലുള്ള രോഗങ്ങളുള്ളവർ ഭക്ഷണക്രമം മാറ്റുന്നതിന് മുൻപ് ഡോക്ടറുടെയോ ഡയറ്റീഷ്യന്റെയോ ഉപദേശം തേടുക.",
      top: "മുകളിലേക്ക്",
      count: "വിഭവങ്ങൾ",
      credit: "വികസിപ്പിച്ചത്: കേരള ശാസ്ത്രസാഹിത്യ പരിഷത്ത്, ആര്യമ്പാടം യൂണിറ്റ് · jineshkjose.github.io/KSSP/Arogyam-Website"
    },
    en: {
      lang: "English",
      org: "Kerala Sasthra Sahithya Parishad · Arogyam",
      title: "Healthy Recipes",
      motto: "Food should be healthy, enjoyable, and eaten in the right quantity.",
      list: "List of Recipes",
      ingredients: "Ingredients",
      method: "Method",
      nutrition: "Nutrition",
      notes: "Notes",
      breakdown: "Calories by ingredient",
      download: "Download PDF",
      downloadMl: "Malayalam PDF",
      downloadEn: "English PDF",
      disclaimer: "Nutrition values are approximate. People with diabetes or other conditions should consult a doctor or dietitian before changing their diet.",
      top: "Back to top",
      count: "recipes",
      credit: "Developed by Kerala Sasthra Sahithya Parishad, Aryampadam Unit · jineshkjose.github.io/KSSP/Arogyam-Website"
    }
  },
  recipes: [
    {
      id: "puttu-cherupayar",
      image: "images/01-puttu-cherupayar.jpg",
      ml: {
        title: "പുട്ടും ചെറുപയർകറിയും",
        tags: ["പ്രഭാതഭക്ഷണം", "കേരളീയം"],
        serving: "ഒരാൾക്ക് (വലിയ കഷണം പുട്ട് + ഒരു പാത്രം കറി)",
        ingredients: [
          "പുട്ട് (അരിപ്പൊടി കൊണ്ട് ഉണ്ടാക്കിയത്) – വലിയ കഷണം (230–260 kcal)",
          "ചെറുപയർകറി – ഒരു പാത്രം (160–190 kcal)"
        ],
        method: [],
        nutrition: [
          ["ഊർജ്ജം", "390–450 kcal"], ["അന്നജം", "65–75 g"], ["മാംസ്യം (പ്രോട്ടീൻ)", "13–17 g"],
          ["കൊഴുപ്പ്", "8–12 g"], ["നാരുകൾ", "9–12 g"], ["കാൽസ്യം", "40–70 mg"],
          ["ഇരുമ്പ്", "2.5–4 mg"], ["പൊട്ടാസ്യം", "400–550 mg"]
        ],
        notes: [
          "ചെറുപയർ മാംസ്യത്തിന്റെയും നാരുകളുടെയും നല്ല ഉറവിടമാണ്.",
          "പ്രമേഹരോഗികൾ പുട്ടിന്റെ അളവ് കുറച്ച് ചെറുപയറിന്റെ അളവ് വർദ്ധിപ്പിക്കുക."
        ]
      },
      en: {
        title: "Puttu with Green Gram Curry",
        tags: ["Breakfast", "Kerala"],
        serving: "1 person (one large piece of puttu + one bowl of curry)",
        ingredients: [
          "Puttu (steamed, made with rice flour) – 1 large piece (230–260 kcal)",
          "Green gram (cherupayar) curry – 1 bowl (160–190 kcal)"
        ],
        method: [],
        nutrition: [
          ["Energy", "390–450 kcal"], ["Carbohydrate", "65–75 g"], ["Protein", "13–17 g"],
          ["Fat", "8–12 g"], ["Fibre", "9–12 g"], ["Calcium", "40–70 mg"],
          ["Iron", "2.5–4 mg"], ["Potassium", "400–550 mg"]
        ],
        notes: [
          "Green gram is a good source of protein and fibre.",
          "People with diabetes should eat less puttu and more green gram."
        ]
      }
    },
    {
      id: "oats-smoothie",
      image: "images/02-oats-smoothie.jpg",
      ml: {
        title: "ഓട്സ് സ്മൂത്തി",
        tags: ["പാനീയം", "വെജിറ്റേറിയൻ"],
        serving: "ഒരാൾക്ക് (ഏകദേശം 300 ml) · തയ്യാറാക്കാൻ 5 മിനിറ്റ് (+ 15 മിനിറ്റ് കുതിർക്കാൻ)",
        ingredients: [
          "ഓട്സ് – 2 ടേബിൾസ്പൂൺ",
          "പാൽ – 1 കപ്പ് (പശുവിൻപാലോ സസ്യപ്പാലോ)",
          "അണ്ടിപ്പരിപ്പ് – 4 എണ്ണം",
          "ഡേറ്റ്സ് സിറപ്പ് / തേൻ – 1 ടീസ്പൂൺ"
        ],
        method: [
          "ഓട്സ് 15 മിനിറ്റ് ചൂടുവെള്ളത്തിലിട്ട് കുതിർക്കുക.",
          "മറ്റ് ചേരുവകൾ ചേർത്ത് നന്നായി അടിച്ചെടുക്കുക (blend)."
        ],
        nutrition: [
          ["ഊർജ്ജം", "250 kcal"], ["അന്നജം", "33 g"], ["മാംസ്യം", "7 g"], ["കൊഴുപ്പ്", "8 g"],
          ["നാരുകൾ", "4 g"], ["പഞ്ചസാര", "12 g"], ["കാൽസ്യം", "200 mg"], ["ഇരുമ്പ്", "1 mg"],
          ["സോഡിയം", "85 mg"], ["കൊളസ്ട്രോൾ", "5 mg"]
        ],
        breakdown: [["ഓട്സ്", "60 kcal"], ["പാൽ", "110 kcal"], ["അണ്ടിപ്പരിപ്പ്", "35 kcal"], ["ഡേറ്റ്സ് സിറപ്പ് / തേൻ", "45 kcal"]],
        notes: ["ക്രീമിയും സ്വാഭാവിക മധുരമുള്ളതും – പ്രഭാതഭക്ഷണത്തിനോ ഇടനേര ഭക്ഷണത്തിനോ ഉത്തമം."]
      },
      en: {
        title: "Oats Smoothie",
        tags: ["Drink", "Vegetarian"],
        serving: "1 person (about 300 ml) · Prep 5 min (+ 15 min soaking)",
        ingredients: [
          "Rolled oats – 2 tbsp",
          "Milk – 1 cup (dairy or plant milk)",
          "Cashews – 4",
          "Dates syrup / honey – 1 tsp"
        ],
        method: [
          "Soak the oats in hot water for 15 minutes.",
          "Add the other ingredients and blend until smooth."
        ],
        nutrition: [
          ["Energy", "250 kcal"], ["Carbohydrate", "33 g"], ["Protein", "7 g"], ["Fat", "8 g"],
          ["Fibre", "4 g"], ["Sugars", "12 g"], ["Calcium", "200 mg"], ["Iron", "1 mg"],
          ["Sodium", "85 mg"], ["Cholesterol", "5 mg"]
        ],
        breakdown: [["Oats", "60 kcal"], ["Milk", "110 kcal"], ["Cashews", "35 kcal"], ["Dates syrup / honey", "45 kcal"]],
        notes: ["Creamy and naturally sweet – good for breakfast or as a snack."]
      }
    },
    {
      id: "kanji-cherupayar",
      image: "images/03-kanji-cherupayar.jpg",
      ml: {
        title: "കഞ്ഞിയും ചെറുപയറും",
        tags: ["കേരളീയം", "എളുപ്പം ദഹിക്കുന്നത്"],
        serving: "ഒരാൾക്ക്",
        ingredients: [
          "കഞ്ഞി – 250 ml (100–120 kcal)",
          "ഇഞ്ചി / ഉള്ളി ചേർത്ത ചെറുപയർ (180–220 kcal)"
        ],
        method: [],
        nutrition: [
          ["ഊർജ്ജം", "280–340 kcal"], ["അന്നജം", "48–58 g"], ["മാംസ്യം", "12–15 g"],
          ["കൊഴുപ്പ്", "3–6 g"], ["നാരുകൾ", "8–11 g"], ["കാൽസ്യം", "40–70 mg"],
          ["ഇരുമ്പ്", "2.5–4 mg"], ["പൊട്ടാസ്യം", "450–650 mg"]
        ],
        notes: [
          "കേരളീയ ഭക്ഷണത്തിലെ പോഷകസമൃദ്ധമായ ഭക്ഷണം.",
          "ധാരാളം ജലാംശമുള്ള, എളുപ്പം ദഹിക്കുന്ന ഭക്ഷണം.",
          "പ്രമേഹരോഗികൾ കഞ്ഞിയുടെ അളവ് കുറച്ച് പയറിന്റെ അളവ് വർദ്ധിപ്പിക്കുക."
        ]
      },
      en: {
        title: "Rice Kanji with Green Gram",
        tags: ["Kerala", "Easy to digest"],
        serving: "1 person",
        ingredients: [
          "Rice kanji (rice gruel) – 250 ml (100–120 kcal)",
          "Green gram cooked with ginger / onion (180–220 kcal)"
        ],
        method: [],
        nutrition: [
          ["Energy", "280–340 kcal"], ["Carbohydrate", "48–58 g"], ["Protein", "12–15 g"],
          ["Fat", "3–6 g"], ["Fibre", "8–11 g"], ["Calcium", "40–70 mg"],
          ["Iron", "2.5–4 mg"], ["Potassium", "450–650 mg"]
        ],
        notes: [
          "A nutritious traditional Kerala meal.",
          "High in water content and easy to digest.",
          "People with diabetes should take less kanji and more green gram."
        ]
      }
    },
    {
      id: "sprout-salad",
      image: "images/04-sprout-salad.jpg",
      ml: {
        title: "മുളപ്പിച്ച ചെറുപയർ സാലഡ്",
        tags: ["സാലഡ്", "വെജിറ്റേറിയൻ"],
        serving: "ഒരാൾക്ക്",
        ingredients: [
          "ചെറുപയർ മുളപ്പിച്ചത് – 1 കപ്പ്",
          "കുക്കുമ്പർ (കക്കിരി) – പകുതി, അരിഞ്ഞത്",
          "സവാള – 1 എണ്ണം, അരിഞ്ഞത്",
          "തക്കാളി – 1 എണ്ണം, നുറുക്കിയത്",
          "കാരറ്റ് – പകുതി, നുറുക്കിയത്",
          "നാരങ്ങാനീര് – 1 ടേബിൾസ്പൂൺ",
          "ഉപ്പ്, കുരുമുളകുപൊടി, കപ്പലണ്ടി പൊടിച്ചത്, മല്ലിയില – ആവശ്യത്തിന്"
        ],
        method: ["എല്ലാ ചേരുവകളും ഒരു പാത്രത്തിൽ നന്നായി യോജിപ്പിക്കുക."],
        nutrition: [["ഊർജ്ജം", "280 kcal"], ["മാംസ്യം", "14 g"]],
        notes: []
      },
      en: {
        title: "Sprouted Green Gram Salad",
        tags: ["Salad", "Vegetarian"],
        serving: "1 person",
        ingredients: [
          "Sprouted green gram – 1 cup",
          "Cucumber – half, chopped",
          "Onion – 1, chopped",
          "Tomato – 1, chopped",
          "Carrot – half, chopped",
          "Lemon juice – 1 tbsp",
          "Salt, pepper powder, crushed peanuts, coriander leaves – as needed"
        ],
        method: ["Mix all the ingredients well in a bowl."],
        nutrition: [["Energy", "280 kcal"], ["Protein", "14 g"]],
        notes: []
      }
    },
    {
      id: "banana-stem-upperi",
      image: "images/05-banana-stem-upperi.jpg",
      ml: {
        title: "വാഴപ്പിണ്ടി ഉപ്പേരി",
        tags: ["ഊണിന്", "നാരുകൾ കൂടുതൽ"],
        serving: "ഒരാൾക്ക്",
        ingredients: [],
        method: [],
        nutrition: [
          ["ഊർജ്ജം", "150–180 kcal"], ["അന്നജം", "22–27 g"], ["മാംസ്യം", "7–9 g"],
          ["കൊഴുപ്പ്", "4–6 g"], ["നാരുകൾ", "7–10 g"], ["കാൽസ്യം", "50–80 mg"],
          ["ഇരുമ്പ്", "2–3 mg"], ["പൊട്ടാസ്യം", "400–550 mg"]
        ],
        notes: [
          "പ്രമേഹരോഗികൾക്കും പ്രമേഹസാധ്യതയുള്ളവർക്കും ഊണിന് ഉത്തമം.",
          "ചോറിന്റെ അളവ് നിയന്ത്രിച്ച് ഉപ്പേരിയുടെ അളവ് വർദ്ധിപ്പിക്കുക."
        ]
      },
      en: {
        title: "Banana Stem Stir-fry (Upperi)",
        tags: ["With lunch", "High fibre"],
        serving: "1 person",
        ingredients: [],
        method: [],
        nutrition: [
          ["Energy", "150–180 kcal"], ["Carbohydrate", "22–27 g"], ["Protein", "7–9 g"],
          ["Fat", "4–6 g"], ["Fibre", "7–10 g"], ["Calcium", "50–80 mg"],
          ["Iron", "2–3 mg"], ["Potassium", "400–550 mg"]
        ],
        notes: [
          "A good lunch side dish for people with diabetes and those at risk of it.",
          "Eat less rice and more of the stir-fry."
        ]
      }
    },
    {
      id: "chicken-salad",
      image: "images/06-chicken-salad.jpg",
      ml: {
        title: "ചിക്കൻ സാലഡ്",
        tags: ["സാലഡ്", "ഹൈ-പ്രോട്ടീൻ"],
        serving: "ഒരാൾക്ക്",
        ingredients: [
          "ചിക്കൻ കഷണങ്ങൾ ഉപ്പും കുരുമുളകുമിട്ട് വേവിച്ചത് – 100 g",
          "കുക്കുമ്പർ (കക്കിരി) – 1, അരിഞ്ഞത്",
          "കാരറ്റ് – 1, അരിഞ്ഞത്",
          "സവാള – 1, അരിഞ്ഞത്",
          "കുരുമുളക്, നാരങ്ങാനീര്, ഉപ്പ്, പുളിയില്ലാത്ത തൈര് / യോഗർട്ട്"
        ],
        method: ["എല്ലാ ചേരുവകളും ചേർത്ത് നന്നായി യോജിപ്പിക്കുക."],
        nutrition: [
          ["ഊർജ്ജം", "230–250 kcal"], ["മാംസ്യം (പ്രോട്ടീൻ)", "32–33 g"], ["അന്നജം", "10–12 g"],
          ["കൊഴുപ്പ്", "7–9 g"], ["നാരുകൾ", "2–3 g"]
        ],
        notes: ["പ്രമേഹരോഗികൾക്കും കൊഴുപ്പ് കൂടുതലുള്ളവർക്കും മികച്ച ഹൈ-പ്രോട്ടീൻ സാലഡ്."]
      },
      en: {
        title: "Chicken Salad",
        tags: ["Salad", "High protein"],
        serving: "1 person",
        ingredients: [
          "Chicken pieces cooked with salt and pepper – 100 g",
          "Cucumber – 1, chopped",
          "Carrot – 1, chopped",
          "Onion – 1, chopped",
          "Pepper, lemon juice, salt, unsour curd / yogurt"
        ],
        method: ["Mix all the ingredients well."],
        nutrition: [
          ["Energy", "230–250 kcal"], ["Protein", "32–33 g"], ["Carbohydrate", "10–12 g"],
          ["Fat", "7–9 g"], ["Fibre", "2–3 g"]
        ],
        notes: ["A good high-protein salad for people with diabetes and those with high body fat."]
      }
    },
    {
      id: "multigrain-mix",
      image: "images/07-multigrain-mix.jpg",
      ml: {
        title: "മൾട്ടിഗ്രെയിൻ ഹെൽത്ത് മിക്സ്",
        tags: ["ഹെൽത്ത് ഡ്രിങ്ക്", "കുട്ടികൾക്കും മുതിർന്നവർക്കും"],
        serving: "ഒരു തവണ 30 g പൊടി",
        ingredients: [
          "ഗോതമ്പുപൊടി – 100 g",
          "റാഗിപ്പൊടി – 100 g",
          "ചോളം – 50 g",
          "അണ്ടിപ്പരിപ്പ് – 50 g",
          "ബദാം – 50 g",
          "വാൾനട്ട് – 50 g",
          "സൺഫ്ലവർ സീഡ് – 50 g",
          "പംകിൻ സീഡ് – 50 g",
          "കപ്പലണ്ടി – 50 g",
          "പഞ്ചസാര – 200 g"
        ],
        method: [
          "എല്ലാ ചേരുവകളും നന്നായി ചേർത്ത് സൂക്ഷിക്കുക.",
          "ഇതിൽ നിന്ന് 30 g പാലിലോ വെള്ളത്തിലോ ചേർത്ത് ഉപയോഗിക്കാം."
        ],
        nutrition: [
          ["ഊർജ്ജം (30 g)", "152 kcal"], ["അന്നജം", "12 g"], ["മാംസ്യം", "5.6 g"],
          ["കൊഴുപ്പ്", "9.2 g"], ["നാരുകൾ", "2.1 g"], ["പാലും ചേർത്താൽ ഊർജ്ജം", "270–280 kcal"]
        ],
        notes: [
          "കുട്ടികൾക്കും മുതിർന്നവർക്കും ഹെൽത്ത് ഡ്രിങ്ക് ആയി ഉപയോഗിക്കാം.",
          "പ്രമേഹരോഗികൾക്ക് – ഗോതമ്പുപൊടിയും റാഗിപ്പൊടിയും കൂട്ടിച്ചേർത്ത് ഉപയോഗിക്കാം."
        ]
      },
      en: {
        title: "Multigrain Health Mix",
        tags: ["Health drink", "For children and adults"],
        serving: "30 g of powder per serving",
        ingredients: [
          "Wheat flour – 100 g",
          "Ragi (finger millet) flour – 100 g",
          "Corn (maize) – 50 g",
          "Cashews – 50 g",
          "Almonds – 50 g",
          "Walnuts – 50 g",
          "Sunflower seeds – 50 g",
          "Pumpkin seeds – 50 g",
          "Peanuts – 50 g",
          "Sugar – 200 g"
        ],
        method: [
          "Mix all the ingredients well and store.",
          "Use 30 g of the mix in milk or water."
        ],
        nutrition: [
          ["Energy (30 g)", "152 kcal"], ["Carbohydrate", "12 g"], ["Protein", "5.6 g"],
          ["Fat", "9.2 g"], ["Fibre", "2.1 g"], ["Energy with milk", "270–280 kcal"]
        ],
        notes: [
          "Can be used as a health drink for children and adults.",
          "For people with diabetes – use a mix of only wheat flour and ragi flour."
        ]
      }
    },
    {
      id: "mixed-dal-dosa",
      image: "images/08-mixed-dal-dosa.jpg",
      ml: {
        title: "മിക്സഡ് ദാൽ ദോശ",
        tags: ["പ്രഭാതഭക്ഷണം", "പയർവർഗ്ഗങ്ങൾ"],
        serving: "ഒരു ദോശയ്ക്ക് (ഇടത്തരം)",
        ingredients: [
          "പരിപ്പ് – 100 g",
          "കടലപ്പരിപ്പ് – 100 g",
          "കറുത്ത ഉഴുന്ന് (തൊലി കളയാത്തത്) – 100 g",
          "ഉണക്കപ്പയർ – 100 g",
          "ചെറുപയർ – 100 g",
          "കടല – 100 g",
          "അരി – 180 g",
          "കുരുമുളക് – 15 g",
          "മുളക് – 4 എണ്ണം",
          "കറിവേപ്പില – 2 തണ്ട്",
          "ഉപ്പ് – ആവശ്യത്തിന്"
        ],
        method: ["വെള്ളം ചേർത്ത് അരച്ച് ദോശ ഉണ്ടാക്കാം."],
        nutrition: [
          ["ഊർജ്ജം", "188 kcal"], ["മാംസ്യം", "9.5 g"], ["അന്നജം", "33 g"],
          ["നാരുകൾ", "6 g"], ["കൊഴുപ്പ്", "2.3 g"]
        ],
        notes: []
      },
      en: {
        title: "Mixed Dal Dosa",
        tags: ["Breakfast", "Pulses"],
        serving: "Per dosa (medium)",
        ingredients: [
          "Toor dal (parippu) – 100 g",
          "Chana dal (kadala parippu) – 100 g",
          "Whole black urad dal (with skin) – 100 g",
          "Dried cowpeas (unakka payar) – 100 g",
          "Green gram – 100 g",
          "Chickpeas (kadala) – 100 g",
          "Rice – 180 g",
          "Black pepper – 15 g",
          "Chillies – 4",
          "Curry leaves – 2 sprigs",
          "Salt – as needed"
        ],
        method: ["Grind with water into a batter and make dosas."],
        nutrition: [
          ["Energy", "188 kcal"], ["Protein", "9.5 g"], ["Carbohydrate", "33 g"],
          ["Fibre", "6 g"], ["Fat", "2.3 g"]
        ],
        notes: []
      }
    },
    {
      id: "barley-soup",
      image: "images/09-barley-soup.jpg",
      ml: {
        title: "ബാർലി വെജിറ്റബിൾ സൂപ്പ്",
        tags: ["സൂപ്പ്", "കുറഞ്ഞ കലോറി"],
        serving: "2 പേർക്ക് · തയ്യാറാക്കാൻ 10 മിനിറ്റ് · പാകം ചെയ്യാൻ 20 മിനിറ്റ് · ആകെ 30 മിനിറ്റ്",
        ingredients: [
          "ബാർലി – 2 ടേബിൾസ്പൂൺ, കഴുകിയത്",
          "ചെറുപരിപ്പ് (മൂങ്ങ് ദാൽ) – 2 ടേബിൾസ്പൂൺ, കഴുകിയത്",
          "കാരറ്റ് – 1, ചെറുതായി അരിഞ്ഞത് (ഏകദേശം അര കപ്പ്)",
          "സവാള – 1, ചെറുതായി അരിഞ്ഞത് (ഏകദേശം അര കപ്പ്)",
          "കാബേജ് – 1 കപ്പ്, നീളത്തിൽ അരിഞ്ഞത്"
        ],
        method: [
          "ബാർലിയും ചെറുപരിപ്പും നന്നായി കഴുകി 10 മിനിറ്റ് കുതിർക്കുക.",
          "ഒരു പാത്രത്തിൽ സവാളയും കാരറ്റും 2–3 മിനിറ്റ് വഴറ്റുക.",
          "കാബേജ്, ബാർലി, ചെറുപരിപ്പ്, 3 കപ്പ് വെള്ളം എന്നിവ ചേർക്കുക. ഉപ്പും കുരുമുളകും ചേർക്കുക.",
          "ബാർലിയും പരിപ്പും വേവുന്നതുവരെ 18–20 മിനിറ്റ് ചെറുതീയിൽ തിളപ്പിക്കുക.",
          "മല്ലിയില പോലുള്ള ഇലകൾ ചേർത്ത് ചൂടോടെ വിളമ്പുക."
        ],
        nutrition: [
          ["ഊർജ്ജം", "210 kcal"], ["മാംസ്യം", "7 g"], ["അന്നജം", "36 g"],
          ["നാരുകൾ", "6 g"], ["കൊഴുപ്പ്", "2 g"], ["സോഡിയം", "320 mg"]
        ],
        notes: [
          "നാരുകൾ കൂടുതൽ, കൊഴുപ്പ് കുറവ്, സസ്യ പ്രോട്ടീൻ.",
          "കൂടുതൽ രുചിക്ക് നാരങ്ങാനീരും ഇലകളും ചേർക്കാം. സോഡിയം കുറയ്ക്കാൻ ഉപ്പ് കുറച്ച് ഉപയോഗിക്കുക."
        ]
      },
      en: {
        title: "Barley Vegetable Soup",
        tags: ["Soup", "Low calorie"],
        serving: "Serves 2 · Prep 10 min · Cook 20 min · Total 30 min",
        ingredients: [
          "Barley – 2 tbsp, rinsed",
          "Moong dal – 2 tbsp, rinsed",
          "Carrot – 1, finely chopped (about ½ cup)",
          "Onion – 1, finely chopped (about ½ cup)",
          "Cabbage – 1 cup, shredded"
        ],
        method: [
          "Rinse barley and moong dal thoroughly; soak for 10 minutes.",
          "In a pot, sauté onion and carrot for 2–3 minutes until softened.",
          "Add cabbage, barley, moong dal and 3 cups water. Season with salt and pepper.",
          "Simmer for 18–20 minutes until barley and dal are tender.",
          "Serve hot with fresh herbs like coriander or parsley."
        ],
        nutrition: [
          ["Energy", "210 kcal"], ["Protein", "7 g"], ["Carbohydrate", "36 g"],
          ["Fibre", "6 g"], ["Fat", "2 g"], ["Sodium", "320 mg"]
        ],
        notes: [
          "High fibre, low fat, plant protein.",
          "Add lemon juice and fresh herbs for extra flavour. Use less salt for a lower-sodium option."
        ]
      }
    },
    {
      id: "ragi-smoothie",
      image: "images/10-ragi-smoothie.jpg",
      ml: {
        title: "റാഗി സ്മൂത്തി",
        tags: ["പാനീയം", "കാൽസ്യം കൂടുതൽ"],
        serving: "ഒരാൾക്ക്",
        ingredients: [
          "റാഗി – 2 ടേബിൾസ്പൂൺ",
          "പാൽ – 1 കപ്പ്",
          "ഈന്തപ്പഴം – 4 എണ്ണം (കുരു കളഞ്ഞത്)",
          "ബദാം – 4 എണ്ണം",
          "ചെറിയ പഴം – 1"
        ],
        method: ["എല്ലാ ചേരുവകളും നന്നായി അടിച്ചെടുത്ത് തണുപ്പിച്ച് വിളമ്പുക."],
        nutrition: [["ഊർജ്ജം", "408 kcal"], ["മാംസ്യം", "11 g"]],
        notes: [
          "നാരുകൾ ധാരാളം; ഏറെ നേരം വിശപ്പ് തോന്നില്ല.",
          "ഊർജ്ജത്തിനും എല്ലുകളുടെ ആരോഗ്യത്തിനും നല്ലത്; കാൽസ്യം സമൃദ്ധം."
        ]
      },
      en: {
        title: "Ragi Smoothie",
        tags: ["Drink", "Calcium rich"],
        serving: "1 person",
        ingredients: [
          "Ragi – 2 tbsp",
          "Milk – 1 cup",
          "Dates – 4 (pitted)",
          "Almonds (badam) – 4",
          "Small banana – 1"
        ],
        method: ["Blend all ingredients until smooth and serve chilled."],
        nutrition: [["Energy", "408 kcal"], ["Protein", "11 g"]],
        notes: [
          "Rich in fibre and keeps you full longer.",
          "Great for energy and bone health; calcium rich."
        ]
      }
    }
  ]
};
