window.VL = window.VL || {};

const CATEGORIES = [
  { id: 'petit-dejeuner', label: 'Petits-déjeuners', icon: '🌅', color: '#D9822B', description: 'Énergie durable sans pic glycémique' },
  { id: 'salades-bowls', label: 'Salades & Bowls', icon: '🥗', color: '#2F7D57', description: 'Fraîcheur, fibres et protéines complètes' },
  { id: 'plats-chauds', label: 'Plats chauds', icon: '🍲', color: '#C85A32', description: 'Réconfortants, riches en goût et légers' },
  { id: 'soupes-veloutes', label: 'Soupes & Veloutés', icon: '🥣', color: '#4E8752', description: 'Rassasiants, hydratants et peu caloriques' },
  { id: 'wraps-tartines', label: 'Wraps & Tartines', icon: '🌯', color: '#8A6B3F', description: 'Rapides, nomades et équilibrés' },
  { id: 'collations-douceurs', label: 'Collations & Douceurs', icon: '🫐', color: '#8C4B6E', description: 'Plaisirs sains sans sucre raffiné' }
];

const AISLE_ORDER = [
  'Fruits & Légumes',
  'Protéines végétales & Œufs',
  'Produits laitiers & Alternatives',
  'Épicerie & Céréales',
  'Graines & Oléagineux',
  'Épices, Herbes & Condiments'
];

const RECIPES = [
  // ===================== PETITS-DÉJEUNERS (8) =====================
  {
    id: 'bowl-skyr-framboises-chia',
    title: 'Bowl skyr, framboises & graines de chia',
    subtitle: 'Ultra-protéiné et frais pour tenir jusqu’au déjeuner sans fringale',
    category: 'petit-dejeuner',
    image: './assets/images/petit-dej-bowl.jpg',
    prepTime: 5,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 310, protein: 24, carbs: 32, fat: 8, fiber: 9 },
    tags: ['Riche en protéines', 'Express', 'Sans gluten', 'IG bas'],
    flavorProfile: ['Frais', 'Sucré léger', 'Fruité'],
    ingredients: [
      { name: 'Skyr nature 0 %', qty: 180, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Framboises fraîches', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Myrtilles', qty: 40, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Flocons d’avoine', qty: 25, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Graines de chia', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Amandes effilées', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Cannelle moulue', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Déposez le skyr bien frais dans un bol et lissez-le à la cuillère avec une pincée de cannelle.',
      'Ajoutez les flocons d’avoine et les graines de chia sur une moitié du bol.',
      'Disposez les framboises et les myrtilles lavées, puis parsemez d’amandes effilées.',
      'Dégustez aussitôt pour garder le croquant, ou laissez reposer 10 min pour un effet plus onctueux.'
    ],
    tip: 'Le skyr apporte presque deux fois plus de protéines qu’un yaourt classique pour très peu de calories : parfait pour préserver la masse musculaire.'
  },
  {
    id: 'tartine-avocat-oeuf-mollet',
    title: 'Tartine avocat, œuf mollet & graines de chanvre',
    subtitle: 'Le classique petit-déjeuner salé riche en bons lipides et protéines',
    category: 'petit-dejeuner',
    image: './assets/images/petit-dej-toast.jpg',
    prepTime: 6,
    cookTime: 6,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 360, protein: 16, carbs: 28, fat: 20, fiber: 8 },
    tags: ['Satiété +', 'IG bas', 'Express'],
    flavorProfile: ['Salé', 'Gourmand', 'Frais'],
    ingredients: [
      { name: 'Pain complet au levain', qty: 60, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Avocat mûr', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
      { name: 'Graines de chanvre décortiquées', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Citron jaune', qty: 0.25, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Piment d’Espelette', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Plongez l’œuf dans une casserole d’eau frémissante pendant exactement 6 minutes, puis passez-le sous l’eau froide.',
      'Faites griller la tranche de pain complet au levain jusqu’à ce qu’elle soit dorée.',
      'Écrasez le demi-avocat à la fourchette avec le jus de citron, un peu de sel et de poivre.',
      'Tartinez le pain, déposez l’œuf mollet écalé, incisez-le légèrement et parsemez de graines de chanvre et de piment d’Espelette.'
    ],
    tip: 'Un petit-déjeuner salé stabilise la glycémie toute la matinée et évite le coup de fatigue de 11 h.'
  },
  {
    id: 'porridge-avoine-pomme-cannelle',
    title: 'Porridge protéiné pomme rôtie & cannelle',
    subtitle: 'Doux, chaud et rassasiant grâce aux fibres solubles de l’avoine',
    category: 'petit-dejeuner',
    image: './assets/images/petit-dej-bowl.jpg',
    prepTime: 5,
    cookTime: 8,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 340, protein: 18, carbs: 46, fat: 8, fiber: 8 },
    tags: ['Satiété +', 'Riche en protéines'],
    flavorProfile: ['Réconfortant', 'Sucré léger', 'Épicé'],
    ingredients: [
      { name: 'Flocons d’avoine', qty: 45, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Lait de soja nature', qty: 200, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Pomme', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Skyr nature 0 %', qty: 80, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Noix', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Cannelle moulue', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Coupez la pomme en petits dés en gardant la peau (riche en fibres).',
      'Faites chauffer les flocons d’avoine avec le lait de soja, la moitié des dés de pomme et la cannelle pendant 6 minutes à feu doux.',
      'Hors du feu, incorporez le skyr pour obtenir une texture ultra-crémeuse et enrichie en protéines.',
      'Servez dans un bol avec le reste des pommes et les noix concassées.'
    ],
    tip: 'La cannelle apporte une note naturellement sucrée sans aucune calorie et aide à réguler la glycémie.'
  },
  {
    id: 'pancakes-banane-avoine-skyr',
    title: 'Pancakes légers banane, avoine & fromage blanc',
    subtitle: 'Moelleux sans farine blanche ni sucre ajouté, prêts en 10 minutes',
    category: 'petit-dejeuner',
    image: './assets/images/petit-dej-bowl.jpg',
    prepTime: 5,
    cookTime: 6,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 330, protein: 19, carbs: 44, fat: 8, fiber: 6 },
    tags: ['Riche en protéines', 'Express'],
    flavorProfile: ['Gourmand', 'Sucré léger'],
    ingredients: [
      { name: 'Banane bien mûre', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
      { name: 'Flocons d’avoine', qty: 40, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Fromage blanc 0 %', qty: 100, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Myrtilles', qty: 40, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Levure chimique', qty: 0.5, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
    ],
    steps: [
      'Mixez les flocons d’avoine, la demi-banane, l’œuf, la moitié du fromage blanc et la levure jusqu’à obtenir une pâte lisse.',
      'Faites chauffer une poêle antiadhésive à feu moyen et déposez des petites louches de pâte.',
      'Cuisez 2 minutes par face jusqu’à l’apparition de petites bulles et une belle couleur dorée.',
      'Empilez les pancakes et servez avec le reste du fromage blanc et les myrtilles.'
    ],
    tip: 'Une demi-banane bien mûre suffit pour sucrer naturellement toute la préparation.'
  },
  {
    id: 'brouillade-tofu-epinards-curcuma',
    title: 'Brouillade de tofu aux épinards & curcuma',
    subtitle: 'Alternative 100 % végétale aux œufs brouillés, riche en fer et protéines',
    category: 'petit-dejeuner',
    image: './assets/images/petit-dej-toast.jpg',
    prepTime: 5,
    cookTime: 8,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 290, protein: 21, carbs: 24, fat: 11, fiber: 6 },
    tags: ['Vegan', 'Riche en protéines', 'IG bas'],
    flavorProfile: ['Salé', 'Épicé', 'Réconfortant'],
    ingredients: [
      { name: 'Tofu ferme nature', qty: 140, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Épinards frais', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Tomates cerises', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Pain complet au levain', qty: 45, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Curcuma moulu', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Levure maltée', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Émiettez grossièrement le tofu à la main dans un bol.',
      'Faites chauffer l’huile d’olive dans une poêle et faites revenir le tofu avec le curcuma, le poivre et la levure maltée pendant 4 minutes.',
      'Ajoutez les tomates cerises coupées en deux et les épinards frais ; remuez 2 minutes jusqu’à ce que les épinards tombent.',
      'Servez chaud sur la tranche de pain complet grillé.'
    ],
    tip: 'Ajoutez toujours une pincée de poivre noir avec le curcuma pour multiplier son absorption.'
  },
  {
    id: 'smoothie-bowl-vert-kiwi-amandes',
    title: 'Smoothie bowl vert épinards, kiwi & amandes',
    subtitle: 'Un concentré de vitamines, chlorophylle et fraîcheur matinale',
    category: 'petit-dejeuner',
    image: './assets/images/petit-dej-bowl.jpg',
    prepTime: 6,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 285, protein: 15, carbs: 35, fat: 9, fiber: 8 },
    tags: ['Express', 'Sans gluten', 'Vegan'],
    flavorProfile: ['Frais', 'Fruité', 'Sucré léger'],
    ingredients: [
      { name: 'Épinards frais', qty: 40, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Kiwi', qty: 1.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Banane congelée', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Yaourt de soja nature', qty: 150, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Graines de courge', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Amandes effilées', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' }
    ],
    steps: [
      'Mixez les épinards lavés, 1 kiwi pelé, la demi-banane congelée et le yaourt de soja jusqu’à obtenir une crème épaisse vert vif.',
      'Versez dans un bol bien froid.',
      'Décorez avec la moitié de kiwi restante en rondelles, les graines de courge et les amandes effilées.'
    ],
    tip: 'Manger son smoothie à la cuillère avec des toppings croquants active la mastication et augmente nettement la satiété.'
  },
  {
    id: 'overnight-oats-mangue-coco-lin',
    title: 'Overnight oats mangue, coco légère & graines de lin',
    subtitle: 'Préparé la veille en 3 minutes pour un matin 100 % zen',
    category: 'petit-dejeuner',
    image: './assets/images/petit-dej-bowl.jpg',
    prepTime: 5,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 325, protein: 14, carbs: 43, fat: 10, fiber: 9 },
    tags: ['Vegan', 'Batch cooking', 'Express'],
    flavorProfile: ['Fruité', 'Frais', 'Sucré léger'],
    ingredients: [
      { name: 'Flocons d’avoine', qty: 40, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Lait de soja nature', qty: 150, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Mangue', qty: 90, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Graines de lin moulues', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Graines de chia', qty: 8, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Noix de coco râpée', qty: 5, unit: 'g', aisle: 'Épicerie & Céréales' }
    ],
    steps: [
      'La veille au soir, mélangez dans un bocal les flocons d’avoine, les graines de chia, les graines de lin et le lait de soja.',
      'Placez au réfrigérateur toute la nuit.',
      'Le matin, remuez, ajoutez les dés de mangue fraîche et saupoudrez de noix de coco râpée.'
    ],
    tip: 'L’avoine trempée à froid développe de l’amidon résistant, excellent pour le microbiote et l’index glycémique bas.'
  },
  {
    id: 'omelette-champignons-ciboulette',
    title: 'Omelette légère aux champignons & ciboulette',
    subtitle: 'Ultra-protéinée, moelleuse et prête en moins de 10 minutes',
    category: 'petit-dejeuner',
    image: './assets/images/petit-dej-omelette.jpg',
    prepTime: 4,
    cookTime: 6,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 315, protein: 25, carbs: 20, fat: 14, fiber: 5 },
    tags: ['Riche en protéines', 'Express', 'IG bas'],
    flavorProfile: ['Salé', 'Réconfortant'],
    ingredients: [
      { name: 'Œuf', qty: 2, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
      { name: 'Blanc d’œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
      { name: 'Champignons de Paris', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Pain complet au levain', qty: 40, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Ciboulette fraîche', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Émincez finement les champignons et faites-les dorer 4 minutes à la poêle avec l’huile d’olive.',
      'Battez les 2 œufs entiers avec le blanc supplémentaire, du poivre et la ciboulette ciselée.',
      'Versez dans la poêle et laissez cuire 2 à 3 minutes à feu moyen-doux en ramenant les bords.',
      'Pliez l’omelette baveuse et servez avec une tranche de pain complet toasté.'
    ],
    tip: 'Ajouter un blanc d’œuf supplémentaire booste les protéines sans ajouter de lipides.'
  },

  // ===================== SALADES & BOWLS (10) =====================
  {
    id: 'buddha-bowl-quinoa-pois-chiches',
    title: 'Buddha bowl quinoa, pois chiches rôtis & tahini',
    subtitle: 'Un bol arc-en-ciel croquant, complet et terriblement rassasiant',
    category: 'salades-bowls',
    image: './assets/images/bowl-buddha.jpg',
    prepTime: 12,
    cookTime: 18,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 440, protein: 19, carbs: 50, fat: 17, fiber: 12 },
    tags: ['Vegan', 'Sans gluten', 'Satiété +', 'Batch cooking'],
    flavorProfile: ['Méditerranéen', 'Frais', 'Gourmand'],
    ingredients: [
      { name: 'Quinoa', qty: 110, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Pois chiches cuits', qty: 240, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Avocat mûr', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Chou rouge', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Carotte', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Edamame écossés', qty: 80, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Tahini (purée de sésame)', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Paprika fumé', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Rincez et faites cuire le quinoa 12 minutes dans 2 fois son volume d’eau salée, puis laissez tiédir.',
      'Séchez les pois chiches, enrobez-les de paprika fumé et enfournez 18 min à 200 °C (ou à la poêle 8 min) pour les rendre croustillants.',
      'Émincez finement le chou rouge, râpez les carottes et tranchez l’avocat.',
      'Délayez le tahini avec le jus de citron et 2 à 3 c. à soupe d’eau tiède pour obtenir une sauce fluide.',
      'Assemblez harmonieusement chaque ingrédient dans les bols et arrosez de sauce tahini.'
    ],
    tip: 'L’association quinoa + pois chiches fournit tous les acides aminés essentiels et 12 g de fibres par portion.'
  },
  {
    id: 'salade-grecque-lentilles-feta',
    title: 'Salade grecque aux lentilles vertes & feta',
    subtitle: 'Toute la fraîcheur méditerranéenne enrichie en protéines végétales',
    category: 'salades-bowls',
    image: './assets/images/salade-mediterraneenne.jpg',
    prepTime: 10,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 395, protein: 20, carbs: 36, fat: 18, fiber: 10 },
    tags: ['Sans gluten', 'Riche en protéines', 'IG bas', 'Express'],
    flavorProfile: ['Méditerranéen', 'Frais', 'Salé'],
    ingredients: [
      { name: 'Lentilles vertes cuites', qty: 260, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Tomates cerises', qty: 200, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Concombre', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Feta', qty: 80, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Oignon rouge', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Olives noires', qty: 40, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Huile d’olive', qty: 1.5, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron jaune', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Origan séché', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Rincez et égouttez soigneusement les lentilles vertes cuites.',
      'Coupez les tomates cerises en deux, le concombre en demi-rondelles et émincez l’oignon rouge très finement.',
      'Mélangez l’huile d’olive, le jus de citron, l’origan, le sel et le poivre au fond du saladier.',
      'Ajoutez tous les légumes, les lentilles, les olives et la feta émiettée, puis mélangez délicatement.'
    ],
    tip: 'Les lentilles vertes ont un index glycémique très bas (25), idéal pour éviter le stockage.'
  },
  {
    id: 'poke-bowl-tofu-edamame-mangue',
    title: 'Poke bowl tofu mariné, edamame & mangue',
    subtitle: 'Un équilibre sucré-salé ultra frais d’inspiration japonaise',
    category: 'salades-bowls',
    image: './assets/images/bowl-buddha.jpg',
    prepTime: 15,
    cookTime: 12,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 420, protein: 22, carbs: 52, fat: 13, fiber: 8 },
    tags: ['Vegan', 'Riche en protéines', 'Satiété +'],
    flavorProfile: ['Asiatique', 'Frais', 'Sucré-salé'],
    ingredients: [
      { name: 'Riz complet', qty: 100, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Tofu ferme nature', qty: 200, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Edamame écossés', qty: 120, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Mangue', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Concombre', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Radis roses', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Sauce soja réduite en sel', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Vinaigre de riz', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Graines de sésame', qty: 1, unit: 'c. à soupe', aisle: 'Graines & Oléagineux' }
    ],
    steps: [
      'Faites cuire le riz complet selon les indications du paquet et assaisonnez-le tiède avec le vinaigre de riz.',
      'Coupez le tofu en dés et faites-le dorer 8 minutes à la poêle avec la moitié de la sauce soja.',
      'Tranchez finement le concombre et les radis, coupez la mangue en cubes.',
      'Garnissez deux bols avec le riz, le tofu laqué, les edamame, la mangue et les crudités. Parsemez de sésame et du reste de sauce soja.'
    ],
    tip: 'Le duo tofu + edamame garantit 22 g de protéines végétales très digestes.'
  },
  {
    id: 'salade-courgettes-grillees-halloumi-menthe',
    title: 'Salade tiède courgettes grillées, halloumi & menthe',
    subtitle: 'Du fromage doré ultra savoureux adouci par la fraîcheur de la menthe',
    category: 'salades-bowls',
    image: './assets/images/salade-mediterraneenne.jpg',
    prepTime: 10,
    cookTime: 10,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 410, protein: 21, carbs: 26, fat: 24, fiber: 7 },
    tags: ['Sans gluten', 'Riche en protéines', 'IG bas'],
    flavorProfile: ['Méditerranéen', 'Gourmand', 'Frais'],
    ingredients: [
      { name: 'Courgette', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Halloumi', qty: 140, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Roquette', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Pois chiches cuits', qty: 140, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Menthe fraîche', qty: 1, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Coupez les courgettes en fines lamelles et faites-les griller 5 minutes dans une poêle bien chaude avec la moitié de l’huile.',
      'Coupez l’halloumi en tranches et faites-le dorer à sec 2 minutes de chaque côté jusqu’à obtenir une croûte dorée.',
      'Disposez la roquette, les pois chiches, les courgettes tièdes et l’halloumi dans les assiettes.',
      'Arrosez du jus de citron, du reste d’huile d’olive et parsemez généreusement de menthe ciselée.'
    ],
    tip: 'L’halloumi étant naturellement salé et savoureux, inutile d’ajouter du sel : le citron suffit à sublimer le plat.'
  },
  {
    id: 'taboule-chou-fleur-herbes-pois-chiches',
    title: 'Taboulé léger de chou-fleur aux herbes & pois chiches',
    subtitle: 'Ultra-léger en glucides mais débordant de fraîcheur libanaise',
    category: 'salades-bowls',
    image: './assets/images/salade-mediterraneenne.jpg',
    prepTime: 12,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 320, protein: 13, carbs: 33, fat: 14, fiber: 11 },
    tags: ['Vegan', 'Sans gluten', 'IG bas', 'Express'],
    flavorProfile: ['Méditerranéen', 'Frais', 'Herbacé'],
    ingredients: [
      { name: 'Chou-fleur', qty: 300, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Pois chiches cuits', qty: 200, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Tomates cerises', qty: 150, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Concombre', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Persil plat frais', qty: 1, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Menthe fraîche', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Huile d’olive', qty: 1.5, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Mixez les fleurettes de chou-fleur cru par courtes impulsions jusqu’à obtenir une semoule fine.',
      'Coupez les tomates et le concombre en tout petits dés, puis hachez généreusement le persil et la menthe.',
      'Mélangez la semoule de chou-fleur, les pois chiches, les légumes et les herbes.',
      'Assaisonnez avec le jus de citron, l’huile d’olive, le sel et le poivre. Laissez reposer 15 minutes au frais.'
    ],
    tip: 'Remplacer la semoule de blé par du chou-fleur cru divise par deux les calories tout en doublant l’apport en vitamine C.'
  },
  {
    id: 'bowl-mexicain-haricots-noirs-salsa',
    title: 'Bowl mexicain haricots noirs, maïs & salsa fraîche',
    subtitle: 'Coloré, relevé juste ce qu’il faut et riche en protéines végétales',
    category: 'salades-bowls',
    image: './assets/images/bowl-buddha.jpg',
    prepTime: 12,
    cookTime: 10,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 430, protein: 18, carbs: 58, fat: 12, fiber: 14 },
    tags: ['Vegan', 'Sans gluten', 'Satiété +'],
    flavorProfile: ['Épicé', 'Frais', 'Gourmand'],
    ingredients: [
      { name: 'Haricots noirs cuits', qty: 260, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Riz complet', qty: 90, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Maïs doux', qty: 100, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Tomates', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Avocat mûr', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Citron vert', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Coriandre fraîche', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Cumin moulu', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites cuire le riz complet. Réchauffez les haricots noirs et le maïs 5 minutes à la poêle avec le cumin.',
      'Préparez la salsa en coupant les tomates en petits dés avec la coriandre ciselée et la moitié du jus de citron vert.',
      'Répartissez le riz, les haricots épicés, la salsa et des tranches d’avocat dans deux bols.',
      'Arrosez du reste de jus de citron vert et dégustez aussitôt.'
    ],
    tip: 'Avec 14 g de fibres par bol, ce plat assure une satiété remarquable pendant plus de 5 heures.'
  },
  {
    id: 'salade-fenouil-pomme-cottage-noix',
    title: 'Salade croquante fenouil, pomme verte & cottage cheese',
    subtitle: 'Ultra-fraîche, digestive et surprenante par son croquant',
    category: 'salades-bowls',
    image: './assets/images/salade-mediterraneenne.jpg',
    prepTime: 10,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 340, protein: 18, carbs: 26, fat: 17, fiber: 7 },
    tags: ['Sans gluten', 'Express', 'Riche en protéines'],
    flavorProfile: ['Frais', 'Sucré-salé'],
    ingredients: [
      { name: 'Fenouil', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Pomme verte', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Cottage cheese', qty: 120, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Roquette', qty: 50, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Noix', qty: 15, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Citron jaune', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Émincez très finement le fenouil et la demi-pomme verte (à la mandoline ou au couteau).',
      'Disposez la roquette, le fenouil et la pomme dans une grande assiette.',
      'Ajoutez le cottage cheese au centre et parsemez de noix concassées.',
      'Arrosez de jus de citron, d’huile d’olive et donnez un tour de moulin à poivre.'
    ],
    tip: 'Le fenouil est un allié minceur naturel : très peu calorique, drainant et excellent pour la digestion.'
  },
  {
    id: 'salade-lentilles-corail-patate-douce',
    title: 'Salade tiède lentilles corail, patate douce & roquette',
    subtitle: 'Douceur rôtie au four et peps acidulé dans une assiette complète',
    category: 'salades-bowls',
    image: './assets/images/salade-mediterraneenne.jpg',
    prepTime: 10,
    cookTime: 22,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 415, protein: 17, carbs: 58, fat: 11, fiber: 11 },
    tags: ['Vegan', 'Sans gluten', 'Batch cooking', 'Satiété +'],
    flavorProfile: ['Réconfortant', 'Épicé', 'Frais'],
    ingredients: [
      { name: 'Patate douce', qty: 300, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Lentilles corail sèches', qty: 120, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Roquette', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Graines de courge', qty: 20, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Huile d’olive', qty: 1.5, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Vinaigre balsamique', qty: 1.5, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Cumin moulu', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Coupez la patate douce en cubes, mélangez avec 1 c. à soupe d’huile et le cumin, puis rôtissez 22 min à 200 °C.',
      'Faites cuire les lentilles corail 8 minutes dans l’eau bouillante pour qu’elles restent légèrement fermes, puis égouttez.',
      'Mélangez la roquette, les lentilles tièdes et les cubes de patate douce rôtis.',
      'Arrosez de vinaigre balsamique, du filet d’huile restant et parsemez de graines de courge.'
    ],
    tip: 'La patate douce offre une énergie douce grâce à son index glycémique modéré et sa richesse en bêta-carotène.'
  },
  {
    id: 'bowl-nordique-sarrasin-betterave-oeuf',
    title: 'Bowl nordique sarrasin, betterave & œuf poché',
    subtitle: 'Saveurs scandinaves terreuses, aneth frais et jaune coulant',
    category: 'salades-bowls',
    image: './assets/images/bowl-buddha.jpg',
    prepTime: 10,
    cookTime: 12,
    difficulty: 'Moyen',
    servings: 2,
    nutrition: { kcal: 390, protein: 16, carbs: 46, fat: 14, fiber: 9 },
    tags: ['Sans gluten', 'IG bas', 'Satiété +'],
    flavorProfile: ['Frais', 'Herbacé', 'Salé'],
    ingredients: [
      { name: 'Graines de sarrasin (kasha)', qty: 110, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Betterave cuite', qty: 200, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Œuf', qty: 2, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
      { name: 'Concombre', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Fromage blanc 0 %', qty: 80, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Aneth frais', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron jaune', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' }
    ],
    steps: [
      'Faites cuire le sarrasin 10 minutes dans l’eau bouillante salée, puis égouttez.',
      'Coupez la betterave en dés et le concombre en rubans.',
      'Préparez la sauce nordique en mélangeant le fromage blanc, l’aneth ciselé, le jus de citron, sel et poivre.',
      'Faites pocher les œufs 3 minutes dans l’eau frémissante vinaigrée (ou cuisez-les mollets 6 min).',
      'Montez les bols avec le sarrasin, la betterave, le concombre, la sauce et l’œuf au centre.'
    ],
    tip: 'Le sarrasin est sans gluten, riche en protéines végétales et exceptionnellement rassasiant.'
  },
  {
    id: 'salade-italienne-haricots-blancs-basilic',
    title: 'Salade toscane haricots blancs, tomates & basilic',
    subtitle: 'Simplicité italienne ultra-fondante prête en 8 minutes chrono',
    category: 'salades-bowls',
    image: './assets/images/salade-mediterraneenne.jpg',
    prepTime: 8,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 365, protein: 16, carbs: 42, fat: 13, fiber: 11 },
    tags: ['Vegan', 'Sans gluten', 'Express', 'IG bas'],
    flavorProfile: ['Méditerranéen', 'Frais', 'Herbacé'],
    ingredients: [
      { name: 'Haricots blancs cannellini cuits', qty: 300, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Tomates cerises', qty: 200, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Roquette', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Oignon rouge', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Basilic frais', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile d’olive', qty: 1.5, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Vinaigre balsamique', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Rincez et égouttez les haricots blancs.',
      'Coupez les tomates cerises en deux et émincez l’oignon rouge en fines lamelles.',
      'Mélangez haricots, tomates, oignon, roquette et feuilles de basilic déchirées.',
      'Assaisonnez avec l’huile d’olive, le vinaigre balsamique, sel et poivre fraîchement moulu.'
    ],
    tip: 'Les haricots blancs sont parmi les légumineuses les plus rassasiantes à calorie égale.'
  },

  // ===================== PLATS CHAUDS (12) =====================
  {
    id: 'dahl-lentilles-corail-coco-epinards',
    title: 'Dahl de lentilles corail au coco léger & épinards',
    subtitle: 'Onctueux, parfumé aux épices douces et ultra-réconfortant',
    category: 'plats-chauds',
    image: './assets/images/plat-curry.jpg',
    prepTime: 8,
    cookTime: 20,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 410, protein: 21, carbs: 54, fat: 11, fiber: 13 },
    tags: ['Vegan', 'Sans gluten', 'Riche en protéines', 'Batch cooking'],
    flavorProfile: ['Épicé', 'Réconfortant', 'Indien'],
    ingredients: [
      { name: 'Lentilles corail sèches', qty: 160, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Tomates concassées', qty: 200, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Lait de coco allégé', qty: 150, unit: 'ml', aisle: 'Épicerie & Céréales' },
      { name: 'Épinards frais', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Oignon jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Ail', qty: 2, unit: 'gousse', aisle: 'Fruits & Légumes' },
      { name: 'Curry doux en poudre', qty: 1.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Gingembre frais', qty: 15, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Coriandre fraîche', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Émincez l’oignon, l’ail et râpez le gingembre. Faites-les revenir 3 minutes dans une casserole avec un fond d’eau ou 1 c. à café d’huile et le curry.',
      'Ajoutez les lentilles corail rincées, les tomates concassées, le lait de coco léger et 250 ml d’eau.',
      'Laissez mijoter à couvert 15 minutes en remuant de temps en temps jusqu’à ce que le dahl devienne crémeux.',
      'Incorporez les épinards frais 2 minutes hors du feu et parsemez de coriandre ciselée.'
    ],
    tip: 'Utiliser du lait de coco allégé divise les graisses saturées par deux tout en conservant toute l’onctuosité du dahl.'
  },
  {
    id: 'wok-tofu-croustillant-brocoli-gingembre',
    title: 'Wok de tofu croustillant, brocoli & gingembre',
    subtitle: 'Sauté express haute-protéines aux légumes encore croquants',
    category: 'plats-chauds',
    image: './assets/images/plat-wok.jpg',
    prepTime: 10,
    cookTime: 12,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 395, protein: 24, carbs: 34, fat: 16, fiber: 8 },
    tags: ['Vegan', 'Riche en protéines', 'Express'],
    flavorProfile: ['Asiatique', 'Salé', 'Épicé'],
    ingredients: [
      { name: 'Tofu ferme nature', qty: 260, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Brocoli', qty: 300, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Poivron rouge', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Edamame écossés', qty: 80, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Sauce soja réduite en sel', qty: 2.5, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Gingembre frais', qty: 15, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Ail', qty: 2, unit: 'gousse', aisle: 'Fruits & Légumes' },
      { name: 'Huile de sésame', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Graines de sésame', qty: 1, unit: 'c. à soupe', aisle: 'Graines & Oléagineux' }
    ],
    steps: [
      'Pressez le tofu dans un torchon propre, coupez-le en cubes et faites-le dorer 6 minutes dans un wok avec l’huile de sésame.',
      'Réservez le tofu. Dans le même wok, faites sauter les fleurettes de brocoli et le poivron émincé avec 3 c. à soupe d’eau pendant 5 minutes.',
      'Ajoutez l’ail, le gingembre râpé, les edamame, le tofu et la sauce soja.',
      'Faites sauter 2 minutes à feu vif pour bien laquer, puis servez parsemé de graines de sésame.'
    ],
    tip: 'Presser le tofu avant cuisson élimine l’excès d’eau et le rend doré et croustillant avec très peu d’huile.'
  },
  {
    id: 'shakshuka-verte-epinards-petits-pois-feta',
    title: 'Shakshuka verte aux épinards, petits pois & feta',
    subtitle: 'Poêlée printanière aux œufs coulants, fraîche et protéinée',
    category: 'plats-chauds',
    image: './assets/images/plat-four.jpg',
    prepTime: 8,
    cookTime: 14,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 370, protein: 22, carbs: 24, fat: 20, fiber: 8 },
    tags: ['Sans gluten', 'Riche en protéines', 'IG bas'],
    flavorProfile: ['Méditerranéen', 'Herbacé', 'Réconfortant'],
    ingredients: [
      { name: 'Œuf', qty: 4, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
      { name: 'Épinards frais', qty: 200, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Courgette', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Petits pois surgelés', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Feta', qty: 60, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Oignon jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Ail', qty: 2, unit: 'gousse', aisle: 'Fruits & Légumes' },
      { name: 'Cumin moulu', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites revenir l’oignon émincé, l’ail et la courgette en dés 5 minutes dans une grande poêle avec l’huile d’olive et le cumin.',
      'Ajoutez les petits pois et les épinards avec 50 ml d’eau, puis laissez fondre 4 minutes.',
      'Creusez 4 petits puits dans les légumes et cassez un œuf dans chacun.',
      'Émiettez la feta par-dessus, couvrez et laissez cuire 4 à 5 minutes jusqu’à ce que les blancs soient pris mais les jaunes encore coulants.'
    ],
    tip: 'Une assiette pauvre en glucides rapides, parfaite pour un dîner léger et profondément rassasiant.'
  },
  {
    id: 'curry-pois-chiches-chou-fleur-tomate',
    title: 'Curry doux pois chiches, chou-fleur & tomates',
    subtitle: 'Un grand plat mijoté parfumé qui réchauffe sans alourdir',
    category: 'plats-chauds',
    image: './assets/images/plat-curry.jpg',
    prepTime: 10,
    cookTime: 22,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 385, protein: 16, carbs: 52, fat: 11, fiber: 13 },
    tags: ['Vegan', 'Sans gluten', 'Batch cooking', 'Satiété +'],
    flavorProfile: ['Indien', 'Épicé', 'Réconfortant'],
    ingredients: [
      { name: 'Pois chiches cuits', qty: 260, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Chou-fleur', qty: 350, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Tomates concassées', qty: 250, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Yaourt de soja nature', qty: 80, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Oignon jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Garam masala', qty: 1.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Coriandre fraîche', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Détaillez le chou-fleur en petites fleurettes et émincez l’oignon.',
      'Faites revenir l’oignon 4 minutes avec l’huile d’olive et le garam masala.',
      'Ajoutez le chou-fleur, les pois chiches, les tomates concassées et 100 ml d’eau. Couvrez et laissez mijoter 18 minutes.',
      'Hors du feu, incorporez le yaourt de soja pour l’onctuosité et servez avec de la coriandre fraîche.'
    ],
    tip: 'Le yaourt végétal hors du feu remplace avantageusement la crème entière pour une sauce veloutée ultra-légère.'
  },
  {
    id: 'poelee-tempeh-laque-haricots-verts',
    title: 'Poêlée de tempeh laqué, haricots verts & riz complet',
    subtitle: 'Champion des protéines végétales fermentées pour la digestion',
    category: 'plats-chauds',
    image: './assets/images/plat-wok.jpg',
    prepTime: 10,
    cookTime: 15,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 445, protein: 25, carbs: 46, fat: 16, fiber: 10 },
    tags: ['Vegan', 'Riche en protéines', 'Satiété +'],
    flavorProfile: ['Asiatique', 'Salé', 'Gourmand'],
    ingredients: [
      { name: 'Tempeh nature', qty: 200, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Haricots verts', qty: 250, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Riz complet', qty: 90, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Sauce soja réduite en sel', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Sirop d’érable', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
      { name: 'Ail', qty: 2, unit: 'gousse', aisle: 'Fruits & Légumes' },
      { name: 'Huile de sésame', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites cuire le riz complet et blanchissez les haricots verts 6 minutes à la vapeur ou à l’eau bouillante.',
      'Tranchez le tempeh en bâtonnets et faites-le dorer 5 minutes à la poêle dans l’huile de sésame.',
      'Ajoutez l’ail haché, les haricots verts, la sauce soja et le sirop d’érable.',
      'Faites caraméliser 2 minutes à feu vif et servez sur le riz complet.'
    ],
    tip: 'Le tempeh est un soja fermenté qui apporte près de 20 g de protéines pour 100 g ainsi que des probiotiques bénéfiques.'
  },
  {
    id: 'aubergines-roties-miso-quinoa',
    title: 'Aubergines fondantes rôties au miso blanc & quinoa',
    subtitle: 'Texture confite et saveur umami irrésistible pour moins de 380 kcal',
    category: 'plats-chauds',
    image: './assets/images/plat-four.jpg',
    prepTime: 8,
    cookTime: 25,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 375, protein: 14, carbs: 50, fat: 12, fiber: 11 },
    tags: ['Vegan', 'Sans gluten', 'Satiété +'],
    flavorProfile: ['Asiatique', 'Gourmand', 'Réconfortant'],
    ingredients: [
      { name: 'Aubergine', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Quinoa', qty: 100, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Pâte miso blanc', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Vinaigre de riz', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile de sésame', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Oignon nouveau', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Graines de sésame', qty: 1, unit: 'c. à soupe', aisle: 'Graines & Oléagineux' }
    ],
    steps: [
      'Coupez les aubergines en deux dans la longueur et quadrillez la chair au couteau sans percer la peau.',
      'Mélangez le miso blanc, le vinaigre de riz, l’huile de sésame et 2 c. à soupe d’eau tiède.',
      'Badigeonnez généreusement la chair des aubergines et enfournez 25 minutes à 200 °C jusqu’à ce qu’elles soient fondantes et caramélisées.',
      'Pendant ce temps, cuisez le quinoa. Servez les aubergines sur le quinoa avec l’oignon nouveau ciselé et le sésame.'
    ],
    tip: 'Rôtir l’aubergine au four plutôt qu’à la poêle évite qu’elle n’absorbe trop d’huile.'
  },
  {
    id: 'chili-sin-carne-haricots-rouges',
    title: 'Chili sin carne aux haricots rouges & poivrons',
    subtitle: 'Un grand classique convivial, riche en fibres et parfait en meal prep',
    category: 'plats-chauds',
    image: './assets/images/plat-curry.jpg',
    prepTime: 10,
    cookTime: 25,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 405, protein: 20, carbs: 58, fat: 8, fiber: 16 },
    tags: ['Vegan', 'Sans gluten', 'Batch cooking', 'Riche en protéines'],
    flavorProfile: ['Épicé', 'Réconfortant'],
    ingredients: [
      { name: 'Haricots rouges cuits', qty: 300, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Tomates concassées', qty: 300, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Poivron rouge', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Maïs doux', qty: 80, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Oignon jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Ail', qty: 2, unit: 'gousse', aisle: 'Fruits & Légumes' },
      { name: 'Cumin moulu', qty: 1.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Paprika fumé', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites revenir l’oignon, l’ail et le poivron en dés 5 minutes dans l’huile d’olive avec le cumin et le paprika.',
      'Ajoutez les tomates concassées, les haricots rouges rincés et le maïs.',
      'Laissez mijoter à feu doux 20 minutes à découvert pour faire épaissir la sauce.',
      'Rectifiez l’assaisonnement et servez bien chaud (délicieux avec un trait de citron vert).'
    ],
    tip: '16 g de fibres par assiette : un véritable champion de la satiété durable.'
  },
  {
    id: 'courgettes-farcies-quinoa-ricotta',
    title: 'Courgettes farcies au quinoa, ricotta & basilic',
    subtitle: 'Légères, fondantes et gratinées juste comme il faut',
    category: 'plats-chauds',
    image: './assets/images/plat-four.jpg',
    prepTime: 12,
    cookTime: 25,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 360, protein: 18, carbs: 36, fat: 15, fiber: 7 },
    tags: ['Sans gluten', 'IG bas'],
    flavorProfile: ['Méditerranéen', 'Réconfortant', 'Herbacé'],
    ingredients: [
      { name: 'Courgette', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Quinoa', qty: 80, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Ricotta', qty: 150, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Tomates cerises', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Parmesan râpé', qty: 20, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Basilic frais', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Ail', qty: 1, unit: 'gousse', aisle: 'Fruits & Légumes' }
    ],
    steps: [
      'Faites cuire le quinoa 12 minutes. Coupez les courgettes en deux dans la longueur et évidez délicatement le centre à la cuillère.',
      'Hachez la chair de courgette et faites-la revenir 4 minutes avec l’ail et les tomates cerises coupées en deux.',
      'Mélangez hors du feu avec le quinoa, la ricotta, le basilic ciselé, sel et poivre.',
      'Garnissez les demi-courgettes, saupoudrez de parmesan et enfournez 25 minutes à 190 °C.'
    ],
    tip: 'La ricotta est l’un des fromages les plus légers (environ 150 kcal/100 g) tout en offrant une texture très crémeuse.'
  },
  {
    id: 'pates-lentilles-corail-pesto-brocoli',
    title: 'Pâtes de lentilles corail au pesto de brocoli & citron',
    subtitle: 'Le plaisir des pâtes version hyper-protéinée et pleine de légumes verts',
    category: 'plats-chauds',
    image: './assets/images/plat-wok.jpg',
    prepTime: 8,
    cookTime: 10,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 420, protein: 24, carbs: 50, fat: 12, fiber: 11 },
    tags: ['Sans gluten', 'Riche en protéines', 'Express'],
    flavorProfile: ['Méditerranéen', 'Frais', 'Gourmand'],
    ingredients: [
      { name: 'Pâtes de lentilles corail', qty: 140, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Brocoli', qty: 250, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Parmesan râpé', qty: 25, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Basilic frais', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron jaune', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Ail', qty: 1, unit: 'gousse', aisle: 'Fruits & Légumes' },
      { name: 'Huile d’olive', qty: 1.5, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites cuire les fleurettes de brocoli 6 minutes dans une grande casserole d’eau bouillante salée, puis retirez-les à l’écumoire.',
      'Faites cuire les pâtes de lentilles corail dans la même eau pendant 7 minutes (gardez une demi-louche d’eau de cuisson).',
      'Mixez le brocoli cuit avec le basilic, l’ail, le parmesan, le jus et le zeste du citron, l’huile d’olive et 3 c. à soupe d’eau de cuisson.',
      'Enrobez les pâtes chaudes avec ce pesto vert velouté et servez immédiatement.'
    ],
    tip: 'Les pâtes aux légumineuses contiennent jusqu’à 25 g de protéines pour 100 g et évitent le pic glycémique des pâtes blanches.'
  },
  {
    id: 'gratin-leger-chou-fleur-pois-chiches',
    title: 'Gratin doré chou-fleur, pois chiches & levure maltée',
    subtitle: 'Une béchamel végétale ultra-légère au parfum fromager sans excès',
    category: 'plats-chauds',
    image: './assets/images/plat-four.jpg',
    prepTime: 10,
    cookTime: 22,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 350, protein: 17, carbs: 42, fat: 11, fiber: 10 },
    tags: ['Vegan', 'Batch cooking', 'Satiété +'],
    flavorProfile: ['Réconfortant', 'Gourmand'],
    ingredients: [
      { name: 'Chou-fleur', qty: 400, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Pois chiches cuits', qty: 200, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Lait de soja nature', qty: 250, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Fécule de maïs', qty: 1.5, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' },
      { name: 'Levure maltée', qty: 3, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Moutarde à l’ancienne', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Noix de muscade', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites cuire les fleurettes de chou-fleur 8 minutes à la vapeur pour qu’elles restent tendres mais fermes.',
      'Délayez la fécule de maïs dans le lait de soja froid, puis faites épaissir 4 minutes sur feu moyen en fouettant.',
      'Hors du feu, ajoutez la moutarde, la muscade, 2 c. à soupe de levure maltée, sel et poivre.',
      'Disposez le chou-fleur et les pois chiches dans un plat, nappez de sauce, saupoudrez du reste de levure maltée et gratinez 15 min à 200 °C.'
    ],
    tip: 'La levure maltée apporte des vitamines B, des protéines et une note fromagère gratinée pour presque zéro matière grasse.'
  },
  {
    id: 'risotto-sarrasin-champignons-persil',
    title: 'Risotto crémeux de sarrasin aux champignons forestiers',
    subtitle: 'Toute la gourmandise d’un risotto en version IG bas et sans gluten',
    category: 'plats-chauds',
    image: './assets/images/plat-curry.jpg',
    prepTime: 10,
    cookTime: 18,
    difficulty: 'Moyen',
    servings: 2,
    nutrition: { kcal: 395, protein: 15, carbs: 50, fat: 13, fiber: 9 },
    tags: ['Sans gluten', 'IG bas', 'Satiété +'],
    flavorProfile: ['Réconfortant', 'Gourmand', 'Herbacé'],
    ingredients: [
      { name: 'Graines de sarrasin (kasha)', qty: 130, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Champignons de Paris', qty: 250, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Oignon jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Bouillon de légumes', qty: 450, unit: 'ml', aisle: 'Épicerie & Céréales' },
      { name: 'Parmesan râpé', qty: 25, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Persil plat frais', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Émincez l’oignon et les champignons. Faites-les dorer 6 minutes dans l’huile d’olive.',
      'Ajoutez le sarrasin et nacrez-le 1 minute en remuant.',
      'Versez le bouillon chaud louche par louche pendant 14 minutes jusqu’à absorption complète et texture crémeuse.',
      'Incorporez le parmesan et le persil frais ciselé hors du feu, poivrez généreusement et servez.'
    ],
    tip: 'Le sarrasin remplace le riz blanc arborio avec un index glycémique presque divisé par deux.'
  },
  {
    id: 'pad-thai-leger-konjac-tofu-cacahuetes',
    title: 'Pad thaï léger aux nouilles de konjac & tofu',
    subtitle: 'Un grand bol parfumé d’inspiration thaïe pour seulement 340 kcal',
    category: 'plats-chauds',
    image: './assets/images/plat-wok.jpg',
    prepTime: 10,
    cookTime: 10,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 340, protein: 21, carbs: 26, fat: 16, fiber: 9 },
    tags: ['Vegan', 'Sans gluten', 'Express', 'IG bas'],
    flavorProfile: ['Asiatique', 'Épicé', 'Sucré-salé'],
    ingredients: [
      { name: 'Nouilles de konjac', qty: 300, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Tofu ferme nature', qty: 220, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Carotte', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Pousses de soja', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Cacahuètes non salées', qty: 25, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Sauce soja réduite en sel', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron vert', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Coriandre fraîche', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Rincez abondamment les nouilles de konjac à l’eau chaude puis égouttez-les bien.',
      'Faites dorer les dés de tofu 5 minutes à la poêle, ajoutez les carottes en julienne et les pousses de soja.',
      'Ajoutez les nouilles de konjac, la sauce soja et le jus de citron vert ; faites sauter 3 minutes à feu vif.',
      'Servez garni de cacahuètes concassées et de coriandre fraîche.'
    ],
    tip: 'Les nouilles de konjac sont composées de fibres solubles (glucomannane) : quasi zéro calorie et un effet coupe-faim naturel.'
  },

  // ===================== SOUPES & VELOUTÉS (6) =====================
  {
    id: 'veloute-butternut-gingembre-courge',
    title: 'Velouté de butternut rôti, gingembre & graines de courge',
    subtitle: 'Velouté d’or parfumé au gingembre frais, doux et réconfortant',
    category: 'soupes-veloutes',
    image: './assets/images/soupe-veloute.jpg',
    prepTime: 10,
    cookTime: 25,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 275, protein: 10, carbs: 36, fat: 10, fiber: 8 },
    tags: ['Vegan', 'Sans gluten', 'Batch cooking'],
    flavorProfile: ['Réconfortant', 'Épicé', 'Sucré léger'],
    ingredients: [
      { name: 'Courge butternut', qty: 500, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Oignon jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Gingembre frais', qty: 15, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Lait de coco allégé', qty: 100, unit: 'ml', aisle: 'Épicerie & Céréales' },
      { name: 'Bouillon de légumes', qty: 450, unit: 'ml', aisle: 'Épicerie & Céréales' },
      { name: 'Graines de courge', qty: 20, unit: 'g', aisle: 'Graines & Oléagineux' }
    ],
    steps: [
      'Épluchez et coupez la courge butternut en cubes. Émincez l’oignon et râpez le gingembre.',
      'Placez tous les légumes dans une casserole avec le bouillon de légumes et faites cuire 20 minutes à frémissement.',
      'Mixez finement avec le lait de coco léger jusqu’à obtenir une texture soyeuse.',
      'Servez bien chaud parsemé de graines de courge légèrement grillées à sec.'
    ],
    tip: 'Ajouter des graines de courge sur un velouté apporte du croquant, du zinc et des protéines pour prolonger la satiété.'
  },
  {
    id: 'veloute-emeraude-petits-pois-menthe-skyr',
    title: 'Velouté émeraude petits pois, courgette & menthe',
    subtitle: 'Une couleur vibrante et un apport surprenant de 17 g de protéines',
    category: 'soupes-veloutes',
    image: './assets/images/soupe-verte.jpg',
    prepTime: 6,
    cookTime: 14,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 260, protein: 17, carbs: 30, fat: 6, fiber: 10 },
    tags: ['Sans gluten', 'Riche en protéines', 'Express'],
    flavorProfile: ['Frais', 'Herbacé'],
    ingredients: [
      { name: 'Petits pois surgelés', qty: 300, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Courgette', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Bouillon de légumes', qty: 450, unit: 'ml', aisle: 'Épicerie & Céréales' },
      { name: 'Skyr nature 0 %', qty: 100, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Menthe fraîche', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Pistaches non salées', qty: 15, unit: 'g', aisle: 'Graines & Oléagineux' }
    ],
    steps: [
      'Coupez la courgette en rondelles et faites-la cuire 10 minutes avec les petits pois dans le bouillon de légumes.',
      'Ajoutez les feuilles de menthe fraîche et mixez immédiatement pour garder un vert éclatant.',
      'Répartissez dans deux bols, ajoutez une belle cuillère de skyr au centre et parsemez de pistaches concassées.'
    ],
    tip: 'Les petits pois sont de véritables légumineuses riches en protéines végétales et en fibres.'
  },
  {
    id: 'soupe-minestrone-haricots-blancs',
    title: 'Minestrone complet aux haricots blancs & légumes verts',
    subtitle: 'Une soupe-repas italienne généreuse en morceaux qui cale vraiment',
    category: 'soupes-veloutes',
    image: './assets/images/soupe-veloute.jpg',
    prepTime: 10,
    cookTime: 22,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 310, protein: 15, carbs: 44, fat: 7, fiber: 12 },
    tags: ['Vegan', 'Sans gluten', 'Batch cooking', 'Satiété +'],
    flavorProfile: ['Méditerranéen', 'Réconfortant', 'Herbacé'],
    ingredients: [
      { name: 'Haricots blancs cannellini cuits', qty: 240, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Carotte', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Courgette', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Tomates concassées', qty: 200, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Épinards frais', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Bouillon de légumes', qty: 600, unit: 'ml', aisle: 'Épicerie & Céréales' },
      { name: 'Basilic frais', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Coupez les carottes et la courgette en petits dés réguliers.',
      'Faites-les revenir 4 minutes dans l’huile d’olive, puis ajoutez les tomates concassées et le bouillon.',
      'Laissez mijoter 15 minutes, puis ajoutez les haricots blancs rincés et les épinards frais pour 3 minutes.',
      'Servez chaud parsemé de basilic frais et de poivre concassé.'
    ],
    tip: 'Une soupe avec morceaux demande plus de mastication qu’une soupe mixée et rassasie plus longtemps.'
  },
  {
    id: 'veloute-lentilles-corail-carottes-cumin',
    title: 'Velouté de lentilles corail, carottes & cumin citronné',
    subtitle: 'Inspiré de la chorba orientale, velouté, protéiné et parfumé',
    category: 'soupes-veloutes',
    image: './assets/images/soupe-veloute.jpg',
    prepTime: 8,
    cookTime: 20,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 320, protein: 18, carbs: 48, fat: 5, fiber: 12 },
    tags: ['Vegan', 'Sans gluten', 'Riche en protéines', 'Batch cooking'],
    flavorProfile: ['Épicé', 'Réconfortant', 'Méditerranéen'],
    ingredients: [
      { name: 'Lentilles corail sèches', qty: 140, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Carotte', qty: 3, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Oignon jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Bouillon de légumes', qty: 650, unit: 'ml', aisle: 'Épicerie & Céréales' },
      { name: 'Cumin moulu', qty: 1.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron jaune', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Coriandre fraîche', qty: 0.5, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Émincez l’oignon et coupez les carottes en rondelles.',
      'Mettez les carottes, l’oignon, les lentilles corail rincées, le cumin et le bouillon dans une casserole.',
      'Faites cuire 18 minutes à couvert jusqu’à ce que les carottes soient fondantes.',
      'Mixez finement, ajoutez le jus de citron juste avant de servir et garnissez de coriandre fraîche.'
    ],
    tip: 'La vitamine C du jus de citron booste l’assimilation du fer végétal contenu dans les lentilles.'
  },
  {
    id: 'bouillon-miso-tofu-soyeux-shiitakes',
    title: 'Bouillon miso au tofu soyeux, shiitakés & bok choy',
    subtitle: 'Ultra-léger (230 kcal), réconfortant et riche en probiotiques',
    category: 'soupes-veloutes',
    image: './assets/images/soupe-verte.jpg',
    prepTime: 6,
    cookTime: 10,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 230, protein: 16, carbs: 18, fat: 9, fiber: 5 },
    tags: ['Vegan', 'Sans gluten', 'Express', 'IG bas'],
    flavorProfile: ['Asiatique', 'Réconfortant', 'Salé'],
    ingredients: [
      { name: 'Tofu soyeux', qty: 240, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Champignons shiitakés', qty: 140, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Chou bok choy', qty: 200, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Pâte miso blanc', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Gingembre frais', qty: 10, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Oignon nouveau', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' }
    ],
    steps: [
      'Portez 700 ml d’eau à frémissement avec le gingembre râpé et les shiitakés émincés pendant 6 minutes.',
      'Ajoutez les feuilles de bok choy coupées en deux et laissez cuire 3 minutes.',
      'Coupez le feu ! Délayez la pâte miso dans une louche de bouillon tiède puis versez dans la casserole sans jamais refaire bouillir.',
      'Ajoutez délicatement les dés de tofu soyeux et l’oignon nouveau ciselé avant de servir.'
    ],
    tip: 'Ne jamais faire bouillir le miso afin de préserver toutes ses enzymes et probiotiques vivants.'
  },
  {
    id: 'gaspacho-andalou-concombre-oeuf',
    title: 'Gaspacho andalou ultra-frais & œuf dur émietté',
    subtitle: 'Hydratant, vitaminé et équilibré grâce au topping protéiné',
    category: 'soupes-veloutes',
    image: './assets/images/soupe-veloute.jpg',
    prepTime: 10,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 250, protein: 13, carbs: 18, fat: 14, fiber: 5 },
    tags: ['Sans gluten', 'Express', 'IG bas'],
    flavorProfile: ['Méditerranéen', 'Frais'],
    ingredients: [
      { name: 'Tomates', qty: 500, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Concombre', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Poivron rouge', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Œuf', qty: 2, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
      { name: 'Ail', qty: 0.5, unit: 'gousse', aisle: 'Fruits & Légumes' },
      { name: 'Huile d’olive', qty: 1.5, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Vinaigre de cidre', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites cuire les œufs 9 minutes pour qu’ils soient durs, puis refroidissez et écalez-les.',
      'Mixez les tomates, le concombre pelé, le demi-poivron épépiné, l’ail, l’huile d’olive et le vinaigre jusqu’à obtenir une texture bien lisse.',
      'Placez au frais si besoin, puis servez garni d’œufs durs émiettés et de petits dés de concombre.'
    ],
    tip: 'L’ajout d’un œuf dur transforme un simple gaspacho en véritable repas complet équilibré.'
  },

  // ===================== WRAPS & TARTINES (6) =====================
  {
    id: 'wrap-complet-houmous-crudites-feta',
    title: 'Wrap complet au houmous, crudités croquantes & feta',
    subtitle: 'Idéal pour la pause déjeuner au bureau, prêt en 6 minutes',
    category: 'wraps-tartines',
    image: './assets/images/wrap-tartine.jpg',
    prepTime: 6,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 365, protein: 15, carbs: 42, fat: 14, fiber: 9 },
    tags: ['Express', 'Satiété +'],
    flavorProfile: ['Méditerranéen', 'Frais'],
    ingredients: [
      { name: 'Tortilla de blé complet', qty: 1, unit: 'pièce', aisle: 'Épicerie & Céréales' },
      { name: 'Houmous nature', qty: 50, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Feta', qty: 30, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Chou rouge', qty: 40, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Carotte', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Concombre', qty: 0.25, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Épinards frais', qty: 30, unit: 'g', aisle: 'Fruits & Légumes' }
    ],
    steps: [
      'Étalez le houmous sur toute la surface de la tortilla complète en laissant 2 cm sur les bords.',
      'Garnissez avec les feuilles d’épinards, le chou rouge finement émincé, la carotte râpée et des bâtonnets de concombre.',
      'Émiettez la feta par-dessus et ajoutez un tour de poivre.',
      'Rabattez les côtés puis roulez bien serré et coupez en deux en biais.'
    ],
    tip: 'Le houmous remplace la mayonnaise avec 4 fois moins de calories et un vrai apport en protéines et fibres.'
  },
  {
    id: 'galette-sarrasin-champignons-epinards-oeuf',
    title: 'Galette de sarrasin aux champignons, épinards & œuf',
    subtitle: 'Le charme d’une crêperie bretonne en version légère et protéinée',
    category: 'wraps-tartines',
    image: './assets/images/galette-tartine.jpg',
    prepTime: 6,
    cookTime: 10,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 380, protein: 20, carbs: 36, fat: 16, fiber: 7 },
    tags: ['Sans gluten', 'Riche en protéines', 'IG bas'],
    flavorProfile: ['Salé', 'Réconfortant'],
    ingredients: [
      { name: 'Galette de sarrasin', qty: 1, unit: 'pièce', aisle: 'Épicerie & Céréales' },
      { name: 'Œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
      { name: 'Champignons de Paris', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Épinards frais', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Fromage frais léger', qty: 30, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Ciboulette fraîche', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites revenir les champignons émincés 5 minutes dans l’huile d’olive, puis ajoutez les épinards 1 minute.',
      'Réchauffez la galette de sarrasin dans une grande poêle antiadhésive à feu moyen.',
      'Tartinez le centre de fromage frais, répartissez les légumes en formant un nid et cassez l’œuf au milieu.',
      'Couvrez 3 minutes jusqu’à ce que le blanc soit cuit, repliez les bords en carré et parsemez de ciboulette.'
    ],
    tip: 'Une galette 100 % farine de blé noir (sarrasin) est naturellement sans gluten et très riche en fibres.'
  },
  {
    id: 'tartine-nordique-fromage-frais-radis',
    title: 'Tartines nordiques fromage frais, radis & concombre',
    subtitle: 'Croquant printanier ultra-léger, parfait pour un dîner rapide',
    category: 'wraps-tartines',
    image: './assets/images/petit-dej-toast.jpg',
    prepTime: 6,
    cookTime: 2,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 310, protein: 14, carbs: 36, fat: 11, fiber: 8 },
    tags: ['Express', 'IG bas'],
    flavorProfile: ['Frais', 'Herbacé', 'Salé'],
    ingredients: [
      { name: 'Pain de seigle complet', qty: 70, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Cottage cheese', qty: 100, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Radis roses', qty: 70, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Concombre', qty: 0.25, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Graines de courge', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Ciboulette fraîche', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites légèrement toaster les tranches de pain de seigle.',
      'Mélangez le cottage cheese avec la ciboulette ciselée et du poivre noir.',
      'Tartinez généreusement le pain, disposez les rondelles fines de radis et de concombre en rosace.',
      'Parsemez de graines de courge et savourez aussitôt.'
    ],
    tip: 'Le pain de seigle complet a un effet rassasiant supérieur au pain de blé classique.'
  },
  {
    id: 'wrap-chaud-falafel-four-yaourt-citron',
    title: 'Wrap chaud façon pois chiches épicés & sauce yaourt',
    subtitle: 'Tout le goût d’un wrap falafel sans friture et super léger',
    category: 'wraps-tartines',
    image: './assets/images/wrap-tartine.jpg',
    prepTime: 8,
    cookTime: 10,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 410, protein: 17, carbs: 56, fat: 12, fiber: 11 },
    tags: ['Satiété +', 'Riche en protéines'],
    flavorProfile: ['Méditerranéen', 'Épicé', 'Frais'],
    ingredients: [
      { name: 'Tortilla de blé complet', qty: 1, unit: 'pièce', aisle: 'Épicerie & Céréales' },
      { name: 'Pois chiches cuits', qty: 130, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Skyr nature 0 %', qty: 50, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Chou rouge', qty: 50, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Tomates', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Cumin moulu', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron jaune', qty: 0.25, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Persil plat frais', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites poêler les pois chiches égouttés 6 minutes à feu vif avec le cumin et une goutte d’huile, puis écrasez-les légèrement à la fourchette.',
      'Mélangez le skyr avec le jus de citron, le persil ciselé, sel et poivre pour faire une sauce blanche légère.',
      'Garnissez la tortilla tiède de sauce, de chou rouge, de dés de tomate et de pois chiches épicés.',
      'Roulez fermement et passez éventuellement 1 minute à la poêle pour un effet grillé.'
    ],
    tip: 'Vous retrouvez toutes les saveurs d’un falafel libanais tout en économisant plus de 250 kcal d’huile de friture.'
  },
  {
    id: 'bruschetta-haricots-blancs-tomates-basilic',
    title: 'Bruschetta protéinée aux haricots blancs & tomates',
    subtitle: 'Crème de haricots à l’ail doux sur pain grillé et tomates juteuses',
    category: 'wraps-tartines',
    image: './assets/images/petit-dej-toast.jpg',
    prepTime: 8,
    cookTime: 3,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 345, protein: 15, carbs: 46, fat: 10, fiber: 10 },
    tags: ['Vegan', 'Express', 'Satiété +'],
    flavorProfile: ['Méditerranéen', 'Frais', 'Herbacé'],
    ingredients: [
      { name: 'Pain complet au levain', qty: 65, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Haricots blancs cannellini cuits', qty: 130, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Tomates cerises', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Ail', qty: 0.5, unit: 'gousse', aisle: 'Fruits & Légumes' },
      { name: 'Basilic frais', qty: 4, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Écrasez les haricots blancs rincés à la fourchette avec l’huile d’olive, un filet d’eau, sel et poivre pour obtenir une tartinade crémeuse.',
      'Grillez le pain complet et frottez-le légèrement avec la demi-gousse d’ail.',
      'Étalez la crème de haricots blancs, ajoutez les tomates cerises coupées en quartiers et le basilic ciselé.'
    ],
    tip: 'Une tartinade de haricots blancs est naturellement riche en protéines et bien plus légère que les fromages à tartiner.'
  },
  {
    id: 'quesadilla-haricots-noirs-epinards-mozzarella',
    title: 'Quesadilla légère haricots noirs, épinards & mozzarella',
    subtitle: 'Croustillante dehors, fondante dedans, prête en 8 minutes',
    category: 'wraps-tartines',
    image: './assets/images/wrap-tartine.jpg',
    prepTime: 5,
    cookTime: 6,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 395, protein: 21, carbs: 45, fat: 13, fiber: 10 },
    tags: ['Riche en protéines', 'Express'],
    flavorProfile: ['Épicé', 'Gourmand', 'Réconfortant'],
    ingredients: [
      { name: 'Tortilla de blé complet', qty: 1, unit: 'pièce', aisle: 'Épicerie & Céréales' },
      { name: 'Haricots noirs cuits', qty: 100, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Épinards frais', qty: 50, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Mozzarella allégée', qty: 50, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Cumin moulu', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Tomates', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' }
    ],
    steps: [
      'Écrasez grossièrement les haricots noirs avec le cumin et une pincée de sel.',
      'Garnissez une moitié de la tortilla avec les haricots, les épinards, les dés de tomate et la mozzarella râpée ou émincée.',
      'Repliez la tortilla en demi-lune et faites-la dorer à sec 3 minutes de chaque côté dans une poêle chaude.',
      'Coupez en triangles et dégustez chaud.'
    ],
    tip: 'La mozzarella allégée fond parfaitement tout en réduisant l’apport en graisses saturées.'
  },

  // ===================== COLLATIONS & DOUCEURS (6) =====================
  {
    id: 'pudding-chia-vanille-fruits-rouges',
    title: 'Pudding de chia vanille & coulis de fruits rouges',
    subtitle: 'Dessert léger façon panna cotta, riche en oméga-3 et fibres',
    category: 'collations-douceurs',
    image: './assets/images/collation-chia.jpg',
    prepTime: 5,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 195, protein: 8, carbs: 20, fat: 9, fiber: 9 },
    tags: ['Vegan', 'Sans gluten', 'Batch cooking', 'IG bas'],
    flavorProfile: ['Sucré léger', 'Fruité', 'Frais'],
    ingredients: [
      { name: 'Graines de chia', qty: 40, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Lait de soja nature', qty: 250, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Framboises fraîches', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Extrait de vanille', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
      { name: 'Sirop d’érable', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
      { name: 'Menthe fraîche', qty: 4, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Mélangez les graines de chia, le lait de soja, la vanille et le sirop d’érable dans un bol. Remuez à nouveau après 10 minutes.',
      'Répartissez dans deux verrines et laissez prendre au moins 2 heures au frais (ou toute la nuit).',
      'Écrasez la moitié des framboises à la fourchette pour former un coulis minute sans sucre.',
      'Nappez les verrines de coulis, ajoutez le reste des fruits et une feuille de menthe.'
    ],
    tip: 'Les graines de chia gonflent au contact du liquide et forment un gel doux qui calme immédiatement les envies de sucre.'
  },
  {
    id: 'mousse-chocolat-tofu-soyeux',
    title: 'Mousse au chocolat noir 70 % au tofu soyeux',
    subtitle: 'Bluffante, aérienne, sans beurre ni sucre raffiné pour 180 kcal',
    category: 'collations-douceurs',
    image: './assets/images/collation-chia.jpg',
    prepTime: 8,
    cookTime: 3,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 180, protein: 10, carbs: 14, fat: 9, fiber: 4 },
    tags: ['Vegan', 'Sans gluten', 'IG bas'],
    flavorProfile: ['Gourmand', 'Sucré léger'],
    ingredients: [
      { name: 'Tofu soyeux', qty: 200, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Chocolat noir 70 %', qty: 50, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Sirop d’érable', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
      { name: 'Fleur de sel', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Faites fondre doucement le chocolat noir au bain-marie ou au micro-ondes par tranches de 20 secondes.',
      'Mixez le tofu soyeux bien égoutté avec le chocolat fondu, le sirop d’érable et une micro-pincée de fleur de sel jusqu’à obtenir une crème parfaitement lisse.',
      'Versez dans deux ramequins et réfrigérez au moins 2 heures pour qu’elle prenne une belle tenue.'
    ],
    tip: 'Personne ne devine le tofu soyeux ! Vous gagnez 10 g de protéines et divisez les calories par deux face à une mousse classique.'
  },
  {
    id: 'compote-pomme-poire-skyr-amandes',
    title: 'Pomme-poire rôtie minute, skyr & amandes effilées',
    subtitle: 'Un goûter chaud-froid réconfortant qui coupe net la faim de 16 h',
    category: 'collations-douceurs',
    image: './assets/images/petit-dej-bowl.jpg',
    prepTime: 4,
    cookTime: 6,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 175, protein: 12, carbs: 23, fat: 4, fiber: 5 },
    tags: ['Sans gluten', 'Express', 'Riche en protéines'],
    flavorProfile: ['Réconfortant', 'Fruité', 'Sucré léger'],
    ingredients: [
      { name: 'Pomme', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Poire', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Skyr nature 0 %', qty: 100, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Amandes effilées', qty: 8, unit: 'g', aisle: 'Graines & Oléagineux' },
      { name: 'Cannelle moulue', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
    ],
    steps: [
      'Coupez la demi-pomme et la demi-poire en petits dés.',
      'Faites-les compoter 6 minutes à la poêle avec 2 c. à soupe d’eau et la cannelle jusqu’à ce qu’ils soient tendres.',
      'Servez dans un bol sur le skyr bien frais et parsemez d’amandes effilées.'
    ],
    tip: 'Associer un fruit à une source de protéines (skyr) évite le rebond glycémique de fin d’après-midi.'
  },
  {
    id: 'energy-balls-dattes-cacao-avoine',
    title: 'Energy balls cacao cru, dattes & avoine',
    subtitle: 'Petites bouchées saines sans cuisson à glisser dans son sac',
    category: 'collations-douceurs',
    image: './assets/images/collation-chia.jpg',
    prepTime: 10,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 4,
    nutrition: { kcal: 190, protein: 6, carbs: 27, fat: 7, fiber: 5 },
    tags: ['Vegan', 'Batch cooking', 'Express'],
    flavorProfile: ['Gourmand', 'Sucré léger'],
    ingredients: [
      { name: 'Dattes Medjool dénoyautées', qty: 100, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Flocons d’avoine', qty: 70, unit: 'g', aisle: 'Épicerie & Céréales' },
      { name: 'Purée d’amande complète', qty: 2, unit: 'c. à soupe', aisle: 'Graines & Oléagineux' },
      { name: 'Cacao amer en poudre', qty: 2, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' },
      { name: 'Graines de chia', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' }
    ],
    steps: [
      'Mixez les flocons d’avoine, les dattes, la purée d’amande, le cacao et les graines de chia jusqu’à obtenir une pâte collante (ajoutez 1 c. à soupe d’eau si besoin).',
      'Façonnez 8 petites boules entre vos paumes (soit 2 boules par portion).',
      'Placez 30 minutes au frais avant de déguster. Se conserve 1 semaine dans une boîte hermétique.'
    ],
    tip: 'Parfaites avant une séance de sport ou pour remplacer un biscuit industriel au goûter.'
  },
  {
    id: 'crudites-houmous-betterave-maison',
    title: 'Crudités croquantes & houmous rose de betterave',
    subtitle: 'Collation salée ultra-colorée, antioxydante et rassasiante',
    category: 'collations-douceurs',
    image: './assets/images/salade-mediterraneenne.jpg',
    prepTime: 8,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 2,
    nutrition: { kcal: 165, protein: 7, carbs: 22, fat: 5, fiber: 7 },
    tags: ['Vegan', 'Sans gluten', 'Express', 'IG bas'],
    flavorProfile: ['Salé', 'Frais', 'Méditerranéen'],
    ingredients: [
      { name: 'Pois chiches cuits', qty: 120, unit: 'g', aisle: 'Protéines végétales & Œufs' },
      { name: 'Betterave cuite', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
      { name: 'Tahini (purée de sésame)', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
      { name: 'Citron jaune', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Carotte', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Concombre', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' }
    ],
    steps: [
      'Mixez les pois chiches égouttés, la betterave, le tahini, le jus de citron, une pincée de sel et 2 c. à soupe d’eau jusqu’à obtenir une crème rose vif.',
      'Taillez les carottes et le concombre en bâtonnets réguliers.',
      'Servez le houmous dans un petit bol entouré des bâtonnets croquants.'
    ],
    tip: 'Idéal en apéritif léger ou en collation salée à 17 h pour ne pas arriver affamé au dîner.'
  },
  {
    id: 'verrine-fromage-blanc-kiwi-pistache',
    title: 'Verrine fromage blanc 0 %, kiwi, citron vert & pistaches',
    subtitle: 'Fraîcheur acidulée, croquant et 13 g de protéines pour 160 kcal',
    category: 'collations-douceurs',
    image: './assets/images/collation-chia.jpg',
    prepTime: 4,
    cookTime: 0,
    difficulty: 'Facile',
    servings: 1,
    nutrition: { kcal: 160, protein: 13, carbs: 16, fat: 5, fiber: 4 },
    tags: ['Sans gluten', 'Express', 'Riche en protéines', 'IG bas'],
    flavorProfile: ['Frais', 'Fruité', 'Sucré léger'],
    ingredients: [
      { name: 'Fromage blanc 0 %', qty: 150, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
      { name: 'Kiwi', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Citron vert', qty: 0.25, unit: 'pièce', aisle: 'Fruits & Légumes' },
      { name: 'Pistaches non salées', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' }
    ],
    steps: [
      'Versez le fromage blanc dans une verrine et ajoutez le zeste fin du citron vert.',
      'Pelez et coupez le kiwi en petits dés, puis déposez-les sur le fromage blanc.',
      'Concassez les pistaches et parsemez-les au dernier moment pour conserver tout le croquant.'
    ],
    tip: 'Le kiwi est pauvre en sucre, très riche en vitamine C et favorise une bonne digestion.'
  }
];

window.VL.CATEGORIES = CATEGORIES;
window.VL.AISLE_ORDER = AISLE_ORDER;
window.VL.RECIPES = RECIPES;
