(function () {
  window.VL = window.VL || {};
  window.VL.RECIPES = (window.VL.RECIPES || []).concat([
    // ===================== PETITS-DÉJEUNERS (22) =====================
    {
      id: 'gaufres-sarrasin-yaourt-grec',
      title: 'Gaufres légères au sarrasin, yaourt grec & myrtilles',
      subtitle: 'Croustillantes dehors, moelleuses dedans et naturellement sans gluten',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 8,
      cookTime: 8,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 335, protein: 19, carbs: 42, fat: 9, fiber: 7 },
      tags: ['Riche en protéines', 'Sans gluten', 'IG bas', 'Satiété +'],
      flavorProfile: ['Gourmand', 'Fruité', 'Réconfortant'],
      ingredients: [
        { name: 'Farine de sarrasin', qty: 80, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Yaourt grec 0 %', qty: 180, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Œufs', qty: 2, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Lait d’amande sans sucre', qty: 80, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Myrtilles fraîches', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Levure chimique sans gluten', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Extrait de vanille', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Mélangez dans un saladier la farine de sarrasin, la levure chimique, les œufs, la moitié du yaourt grec, le lait d’amande et la vanille jusqu’à obtenir une pâte lisse.',
        'Faites chauffer votre gaufrier légèrement huilé au pinceau et versez une louche de pâte par empreinte.',
        'Laissez cuire 4 minutes jusqu’à ce que les gaufres soient bien dorées et se détachent facilement.',
        'Servez chaudes garnies du reste de yaourt grec bien frais et des myrtilles.'
      ],
      tip: 'Le sarrasin est riche en fibres solubles et en rutine : il ralentit l’absorption des glucides et évite les fringales de fin de matinée.'
    },
    {
      id: 'porridge-sale-avoine-epinards-oeuf',
      title: 'Porridge salé d’avoine aux épinards & œuf mollet',
      subtitle: 'Un bol chaud ultra-réconfortant qui change du porridge sucré',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 5,
      cookTime: 10,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 345, protein: 18, carbs: 39, fat: 12, fiber: 8 },
      tags: ['Riche en protéines', 'Satiété +', 'IG bas'],
      flavorProfile: ['Salé', 'Réconfortant', 'Herbacé'],
      ingredients: [
        { name: 'Flocons d’avoine complets', qty: 45, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Bouillon de légumes léger', qty: 220, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Jeunes pousses d’épinards', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Levure maltée', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Graines de tournesol', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Poivre noir concassé', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites cuire l’œuf 6 minutes dans une petite casserole d’eau frémissante, puis rafraîchissez-le sous l’eau froide et écalez-le.',
        'Portez le bouillon de légumes à frémissement avec les flocons d’avoine et laissez mijoter 6 minutes en remuant.',
        'Incorporez les épinards lavés et la levure maltée hors du feu jusqu’à ce que les feuilles tombent doucement.',
        'Versez dans un bol, déposez l’œuf mollet fendu en deux, parsemez de graines de tournesol et poivrez généreusement.'
      ],
      tip: 'Les bêta-glucanes de l’avoine forment un gel rassasiant dans l’estomac, idéal pour un petit-déjeuner salé à longue tenue.'
    },
    {
      id: 'bowl-cottage-cheese-figues-noix',
      title: 'Bowl cottage cheese, figues fraîches & éclats de noix',
      subtitle: 'Crémeux, croquant et prêt en cinq minutes chrono',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 5,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 315, protein: 24, carbs: 26, fat: 12, fiber: 6 },
      tags: ['Riche en protéines', 'Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Frais', 'Fruité', 'Sucré léger'],
      ingredients: [
        { name: 'Cottage cheese nature', qty: 180, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Figues fraîches', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Cerneaux de noix', qty: 15, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Graines de lin moulues', qty: 1, unit: 'c. à soupe', aisle: 'Graines & Oléagineux' },
        { name: 'Cannelle de Ceylan', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Feuilles de menthe fraîche', qty: 4, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Déposez le cottage cheese dans un bol et saupoudrez-le de cannelle.',
        'Lavez les figues, coupez-les en quartiers et disposez-les en rosace sur le fromage.',
        'Concassez grossièrement les cerneaux de noix et parsemez-les avec les graines de lin moulues et la menthe ciselée.'
      ],
      tip: 'Le cottage cheese est riche en caséine, une protéine à digestion lente qui prolonge la satiété pendant plusieurs heures.'
    },
    {
      id: 'socca-herbes-fromage-frais',
      title: 'Crêpe protéinée aux pois chiches (socca), herbes & fromage frais',
      subtitle: 'L’inspiration niçoise légère, riche en protéines végétales et dorée à la poêle',
      category: 'petit-dejeuner',
      image: './assets/images/galette-tartine.jpg',
      prepTime: 6,
      cookTime: 8,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 325, protein: 17, carbs: 35, fat: 12, fiber: 8 },
      tags: ['Riche en protéines', 'Sans gluten', 'IG bas', 'Satiété +'],
      flavorProfile: ['Salé', 'Herbacé', 'Méditerranéen'],
      ingredients: [
        { name: 'Farine de pois chiches', qty: 55, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Eau tiède', qty: 120, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Huile d’olive vierge extra', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Fromage frais allégé', qty: 50, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Roquette fraîche', qty: 30, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Ciboulette fraîche', qty: 0.25, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Cumin moulu', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Fouettez la farine de pois chiches avec l’eau tiède, le cumin, une pincée de sel et la moitié de la ciboulette ciselée.',
        'Chauffez l’huile d’olive dans une poêle antiadhésive et versez la pâte en une fine galette.',
        'Faites cuire 4 minutes sur feu moyen jusqu’à ce que les bords dorent, puis retournez et poursuivez 3 minutes.',
        'Tartinez de fromage frais, ajoutez la roquette et le reste de ciboulette, puis pliez en deux avant de savourer.'
      ],
      tip: 'La farine de pois chiches affiche un index glycémique très bas (environ 35) et plus de 20 g de protéines aux 100 g.'
    },
    {
      id: 'toast-ricotta-fraises-basilic',
      title: 'Tartine de pain complet, ricotta fouettée, fraises & basilic',
      subtitle: 'Un mariage printanier tout en fraîcheur entre douceur fruitée et note aromatique',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-toast.jpg',
      prepTime: 6,
      cookTime: 2,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 295, protein: 14, carbs: 38, fat: 9, fiber: 7 },
      tags: ['Express', 'IG bas'],
      flavorProfile: ['Frais', 'Fruité', 'Herbacé'],
      ingredients: [
        { name: 'Pain complet au levain', qty: 60, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Ricotta', qty: 70, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Fraises fraîches', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Basilic frais', qty: 6, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Graines de chia', qty: 1, unit: 'c. à café', aisle: 'Graines & Oléagineux' },
        { name: 'Zeste de citron bio', qty: 1, unit: 'pincée', aisle: 'Fruits & Légumes' }
      ],
      steps: [
        'Faites griller la tranche de pain complet au levain pour qu’elle soit bien croustillante.',
        'Détendez la ricotta à la fourchette avec le zeste de citron finement râpé.',
        'Étalez la ricotta sur le pain tiède, disposez les fraises équeutées et tranchées en lamelles.',
        'Terminez par les feuilles de basilic ciselées et les graines de chia.'
      ],
      tip: 'La ricotta est l’un des fromages frais les plus légers en calories tout en offrant une belle onctuosité qui remplace avantageusement le beurre.'
    },
    {
      id: 'chia-pudding-matcha-framboise',
      title: 'Chia pudding au thé matcha, lait d’amande & framboises',
      subtitle: 'Énergie douce à la japonaise, riche en antioxydants et fibres rassasiantes',
      category: 'petit-dejeuner',
      image: './assets/images/collation-chia.jpg',
      prepTime: 5,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 255, protein: 11, carbs: 24, fat: 12, fiber: 12 },
      tags: ['Vegan', 'Sans gluten', 'IG bas', 'Batch cooking'],
      flavorProfile: ['Frais', 'Asiatique', 'Fruité'],
      ingredients: [
        { name: 'Graines de chia', qty: 25, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Lait d’amande sans sucre enrichi en calcium', qty: 180, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Yaourt de soja nature', qty: 60, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Thé matcha en poudre', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Framboises fraîches', qty: 70, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Sirop d’érable pur', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Délayez soigneusement le thé matcha dans 2 cuillères à soupe de lait d’amande pour éviter les grumeaux.',
        'Ajoutez le reste du lait d’amande, le sirop d’érable et les graines de chia, puis fouettez énergiquement.',
        'Placez au réfrigérateur au moins 4 heures (ou toute la nuit) en remuant une fois après 15 minutes.',
        'Au moment de servir, déposez le yaourt de soja et les framboises sur le dessus.'
      ],
      tip: 'La L-théanine du matcha libère une vigilance calme sans nervosité, tandis que les 12 g de fibres du chia calent durablement.'
    },
    {
      id: 'mug-cake-avoine-myrtilles-minute',
      title: 'Mug cake express avoine, skyr & myrtilles fondantes',
      subtitle: 'Un gâteau chaud individuel prêt en 2 minutes, sans beurre ni sucre raffiné',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 3,
      cookTime: 2,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 305, protein: 19, carbs: 41, fat: 7, fiber: 7 },
      tags: ['Riche en protéines', 'Express', 'Satiété +'],
      flavorProfile: ['Gourmand', 'Fruité', 'Réconfortant'],
      ingredients: [
        { name: 'Flocons d’avoine mixés en farine', qty: 40, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Skyr nature 0 %', qty: 70, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Compote de pomme sans sucre ajouté', qty: 40, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Myrtilles fraîches ou surgelées', qty: 50, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Levure chimique', qty: 0.5, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Extrait de vanille', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Dans un grand mug, fouettez l’œuf avec le skyr, la compote de pomme et la vanille.',
        'Ajoutez les flocons d’avoine mixés et la levure chimique, puis mélangez jusqu’à obtenir une pâte homogène.',
        'Incorporez délicatement les myrtilles sans les écraser.',
        'Faites cuire 1 min 45 à 2 min au micro-ondes à 800 W (le dessus doit rester légèrement moelleux) et laissez tiédir 1 minute.'
      ],
      tip: 'La compote de pomme remplace intégralement le beurre et le sucre tout en donnant une texture aérienne pour un petit-déjeuner très raisonnable.'
    },
    {
      id: 'oeufs-cocotte-epinards-tomates',
      title: 'Œufs cocotte légers aux épinards & tomates cerises',
      subtitle: 'Des jaunes coulants nichés sur une fondue de légumes parfumée aux herbes',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-omelette.jpg',
      prepTime: 8,
      cookTime: 12,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 275, protein: 19, carbs: 14, fat: 15, fiber: 5 },
      tags: ['Riche en protéines', 'Sans gluten', 'IG bas'],
      flavorProfile: ['Salé', 'Réconfortant', 'Méditerranéen'],
      ingredients: [
        { name: 'Œufs', qty: 2, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Épinards frais', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Tomates cerises', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Fromage blanc 0 %', qty: 2, unit: 'c. à soupe', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Ail', qty: 0.5, unit: 'gousse', aisle: 'Fruits & Légumes' },
        { name: 'Origan séché', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Préchauffez le four à 180 °C. Faites revenir rapidement les épinards, les tomates cerises coupées en deux et l’ail haché dans l’huile d’olive pendant 3 minutes.',
        'Répartissez les légumes au fond d’un ramequin, ajoutez le fromage blanc et saupoudrez d’origan.',
        'Cassez les deux œufs par-dessus sans percer les jaunes, salez et poivrez.',
        'Enfournez 10 à 12 minutes au bain-marie jusqu’à ce que le blanc soit pris et le jaune encore coulant.'
      ],
      tip: 'Remplacer la crème fraîche par du fromage blanc 0 % divise les lipides par trois sans perdre l’onctuosité de l’œuf cocotte.'
    },
    {
      id: 'bol-quinoa-chaud-poire-cardamome',
      title: 'Bol de quinoa chaud à la poire, cardamome & amandes',
      subtitle: 'Une alternative parfumée au porridge classique, naturellement riche en protéines',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 5,
      cookTime: 15,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 340, protein: 13, carbs: 49, fat: 10, fiber: 9 },
      tags: ['Vegan', 'Sans gluten', 'Satiété +', 'IG bas'],
      flavorProfile: ['Épicé', 'Fruité', 'Réconfortant'],
      ingredients: [
        { name: 'Quinoa blond rincé', qty: 45, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Lait de soja sans sucre', qty: 180, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Poire mûre', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Amandes effilées', qty: 12, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Cardamome moulue', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Cannelle moulue', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Rincez bien le quinoa sous l’eau froide puis versez-le dans une casserole avec le lait de soja, la cardamome et la cannelle.',
        'Portez à frémissement, couvrez et laissez cuire 12 à 14 minutes à feu doux jusqu’à absorption presque complète.',
        'Pendant ce temps, coupez la poire en dés en gardant la peau si elle est bio et faites torréfier les amandes 2 minutes à sec.',
        'Versez le quinoa chaud dans un bol, ajoutez les dés de poire et parsemez d’amandes grillées.'
      ],
      tip: 'Le quinoa contient tous les acides aminés essentiels : associé au lait de soja, il offre un petit-déjeuner 100 % végétal très rassasiant.'
    },
    {
      id: 'tartine-puree-amande-pomme-chanvre',
      title: 'Tartine purée d’amande, lamelles de pomme & graines de chanvre',
      subtitle: 'Le croquant acidulé de la pomme sur une purée d’amande complète onctueuse',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-toast.jpg',
      prepTime: 5,
      cookTime: 2,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 330, protein: 12, carbs: 39, fat: 14, fiber: 8 },
      tags: ['Vegan', 'Express', 'IG bas', 'Satiété +'],
      flavorProfile: ['Fruité', 'Gourmand', 'Sucré léger'],
      ingredients: [
        { name: 'Pain de seigle complet', qty: 65, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Purée d’amande complète 100 %', qty: 15, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Pomme croquante', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Graines de chanvre décortiquées', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Cannelle moulue', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites toaster la tranche de pain de seigle complet jusqu’à ce qu’elle soit légèrement dorée.',
        'Étalez uniformément la purée d’amande complète sur le pain tiède.',
        'Disposez de fines lamelles de pomme en éventail, puis parsemez de graines de chanvre et de cannelle.'
      ],
      tip: 'Les bonnes graisses de l’amande combinées à la pectine de la pomme freinent la vidange gastrique et coupent l’envie de grignoter.'
    },
    {
      id: 'granola-leger-skyr-fruits-rouges',
      title: 'Granola maison sans sucre raffiné, skyr & fruits rouges',
      subtitle: 'Des pépites d’avoine dorées à la compote pour un crunch ultra-léger',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 10,
      cookTime: 22,
      difficulty: 'Facile',
      servings: 4,
      nutrition: { kcal: 320, protein: 21, carbs: 38, fat: 9, fiber: 8 },
      tags: ['Riche en protéines', 'Batch cooking', 'IG bas', 'Satiété +'],
      flavorProfile: ['Gourmand', 'Fruité', 'Frais'],
      ingredients: [
        { name: 'Flocons d’avoine', qty: 140, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Compote de pomme sans sucre ajouté', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Graines de courge', qty: 35, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Noisettes concassées', qty: 30, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Cannelle moulue', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Skyr nature 0 %', qty: 600, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Fruits rouges mélangés', qty: 280, unit: 'g', aisle: 'Fruits & Légumes' }
      ],
      steps: [
        'Préchauffez le four à 160 °C. Mélangez les flocons d’avoine, la compote de pomme, les graines de courge, les noisettes et la cannelle.',
        'Étalez en couche fine sur une plaque tapissée de papier cuisson et enfournez 20 à 22 minutes en remuant à mi-cuisson.',
        'Laissez refroidir complètement à l’air libre pour que le granola devienne bien croustillant.',
        'Servez une portion sur 150 g de skyr frais accompagné des fruits rouges ; conservez le reste dans un bocal hermétique.'
      ],
      tip: 'Préparer son granola à la compote plutôt qu’à l’huile et au sucre réduit les calories de près de 40 % par rapport aux versions industrielles.'
    },
    {
      id: 'smoothie-proteine-cacao-banane-tofu',
      title: 'Smoothie protéiné cacao cru, banane & tofu soyeux',
      subtitle: 'Une texture milkshake ultra-veloutée et 100 % végétale pour les matins pressés',
      category: 'petit-dejeuner',
      image: './assets/images/collation-chia.jpg',
      prepTime: 5,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 295, protein: 16, carbs: 36, fat: 9, fiber: 7 },
      tags: ['Vegan', 'Sans gluten', 'Riche en protéines', 'Express'],
      flavorProfile: ['Gourmand', 'Sucré léger', 'Frais'],
      ingredients: [
        { name: 'Tofu soyeux', qty: 120, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Banane bien mûre', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Lait de soja sans sucre', qty: 150, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Cacao cru en poudre non sucré', qty: 15, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Graines de lin moulues', qty: 1, unit: 'c. à soupe', aisle: 'Graines & Oléagineux' },
        { name: 'Extrait de vanille', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Épluchez la banane et coupez-la en rondelles (idéalement préalablement glacées pour un effet milkshake).',
        'Placez le tofu soyeux, le lait de soja, la banane, le cacao cru, les graines de lin et la vanille dans un blender.',
        'Mixez 45 secondes à pleine puissance jusqu’à obtenir une boisson lisse et mousseuse, puis versez dans un grand verre.'
      ],
      tip: 'Le tofu soyeux a un goût totalement neutre : il apporte de l’onctuosité et des protéines complètes sans recourir aux poudres industrielles.'
    },
    {
      id: 'pain-perdu-leger-complet-cannelle',
      title: 'Pain perdu léger au pain complet, cannelle & pomme poêlée',
      subtitle: 'Toute la nostalgie du pain perdu dans une version dorée sans excès de sucre',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-toast.jpg',
      prepTime: 5,
      cookTime: 8,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 330, protein: 15, carbs: 46, fat: 9, fiber: 8 },
      tags: ['IG bas', 'Satiété +'],
      flavorProfile: ['Réconfortant', 'Épicé', 'Sucré léger'],
      ingredients: [
        { name: 'Pain complet tranché rassis', qty: 65, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Lait demi-écrémé ou végétal', qty: 60, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Pomme', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Cannelle moulue', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Huile de coco ou colza', qty: 0.5, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Coupez la pomme en dés et faites-la revenir 4 minutes dans une poêle antiadhésive avec une pincée de cannelle et 1 cuillère à soupe d’eau, puis réservez.',
        'Battez l’œuf avec le lait et le reste de cannelle dans une assiette creuse.',
        'Imbibez brièvement le pain complet des deux côtés puis faites-le dorer 2 minutes par face dans la poêle légèrement graissée.',
        'Servez chaud surmonté des dés de pomme fondants.'
      ],
      tip: 'La cannelle rehausse naturellement la perception du goût sucré, ce qui permet de se passer totalement de sucre ajouté.'
    },
    {
      id: 'shakshuka-express-matin',
      title: 'Shakshuka express du matin au poivron rouge & cumin',
      subtitle: 'Une poêlée méditerranéenne chaude et parfumée qui réveille les papilles',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-omelette.jpg',
      prepTime: 6,
      cookTime: 10,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 285, protein: 18, carbs: 19, fat: 15, fiber: 5 },
      tags: ['Riche en protéines', 'Sans gluten', 'IG bas', 'Express'],
      flavorProfile: ['Salé', 'Épicé', 'Méditerranéen'],
      ingredients: [
        { name: 'Œufs', qty: 2, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Tomates concassées nature', qty: 180, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Poivron rouge', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Feta émiettée', qty: 20, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Cumin moulu', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Paprika doux', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Coriandre fraîche', qty: 0.25, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Coupez le demi-poivron en petits dés et faites-le revenir 3 minutes dans l’huile d’olive avec le cumin et le paprika.',
        'Versez les tomates concassées, salez légèrement et laissez mijoter 3 minutes à découvert.',
        'Creusez deux puits dans la sauce, cassez-y les œufs, couvrez et laissez cuire 4 minutes à feu doux.',
        'Parsemez de feta émiettée et de coriandre fraîche avant de servir directement dans la poêle.'
      ],
      tip: 'Intégrer des légumes dès le petit-déjeuner augmente immédiatement le volume de l’assiette pour très peu de calories.'
    },
    {
      id: 'crepes-vertes-epinards-fromage-frais',
      title: 'Crêpes vertes aux épinards, fromage frais & ciboulette',
      subtitle: 'Des crêpes émeraude ultra-souples et légères, riches en chlorophylle',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 6,
      cookTime: 6,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 290, protein: 18, carbs: 30, fat: 10, fiber: 6 },
      tags: ['Riche en protéines', 'Express', 'IG bas'],
      flavorProfile: ['Salé', 'Frais', 'Herbacé'],
      ingredients: [
        { name: 'Jeunes pousses d’épinards', qty: 50, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Farine d’avoine ou blé complet', qty: 35, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Lait demi-écrémé ou soja', qty: 90, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Fromage frais nature léger', qty: 60, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Ciboulette ciselée', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Mixez ensemble les épinards crus, l’œuf, la farine, le lait et une pincée de sel jusqu’à obtenir une pâte vert vif bien fluide.',
        'Faites chauffer une poêle antiadhésive et réalisez deux fines crêpes (environ 1 min 30 par face).',
        'Tartinez les crêpes tièdes de fromage frais mélangé à la ciboulette et au poivre, puis roulez-les.'
      ],
      tip: 'Mixer les épinards crus directement dans la pâte préserve leur vitamine C et leur couleur éclatante sans altérer le goût.'
    },
    {
      id: 'porridge-sarrasin-myrtilles-citron',
      title: 'Porridge crémeux aux flocons de sarrasin, myrtilles & zeste de citron',
      subtitle: 'Doux, acidulé et digeste pour démarrer la journée en légèreté',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 4,
      cookTime: 6,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 290, protein: 13, carbs: 43, fat: 7, fiber: 8 },
      tags: ['Vegan', 'Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Frais', 'Fruité', 'Réconfortant'],
      ingredients: [
        { name: 'Flocons de sarrasin', qty: 45, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Lait de soja vanille sans sucre', qty: 200, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Myrtilles fraîches', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Citron jaune bio (zeste)', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Graines de courge', qty: 10, unit: 'g', aisle: 'Graines & Oléagineux' }
      ],
      steps: [
        'Versez les flocons de sarrasin et le lait de soja dans une petite casserole et faites chauffer 5 minutes à feu doux en remuant.',
        'Hors du feu, incorporez la moitié des myrtilles et le zeste de citron râpé.',
        'Transférez dans un bol, ajoutez le reste des myrtilles et parsemez de graines de courge.'
      ],
      tip: 'Les flocons de sarrasin cuisent en cinq minutes et conviennent parfaitement aux estomacs sensibles tout en apportant du magnésium.'
    },
    {
      id: 'muffins-sales-courgette-feta',
      title: 'Muffins salés moelleux à la courgette râpée & feta',
      subtitle: 'Prêts à l’avance pour des petits-déjeuners nomades zéro stress',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-omelette.jpg',
      prepTime: 10,
      cookTime: 22,
      difficulty: 'Facile',
      servings: 4,
      nutrition: { kcal: 250, protein: 13, carbs: 26, fat: 10, fiber: 4 },
      tags: ['Batch cooking', 'IG bas', 'Satiété +'],
      flavorProfile: ['Salé', 'Méditerranéen', 'Herbacé'],
      ingredients: [
        { name: 'Courgette moyenne', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Œufs', qty: 3, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Farine de blé semi-complète T80', qty: 120, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Yaourt nature 0 %', qty: 100, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Feta AOP', qty: 80, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Levure chimique', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Menthe ou basilic frais', qty: 0.25, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Préchauffez le four à 180 °C. Râpez la courgette et pressez-la légèrement dans un torchon propre pour retirer l’excès d’eau.',
        'Fouettez les œufs, le yaourt et l’huile d’olive, puis ajoutez la farine et la levure chimique.',
        'Incorporez la courgette râpée, la feta émiettée, les herbes ciselées et du poivre.',
        'Répartissez dans 8 moules à muffins (2 muffins par portion) et enfournez 20 à 22 minutes jusqu’à belle coloration dorée.'
      ],
      tip: 'Cuisinés le dimanche, ces muffins se conservent 4 jours au frais et évitent de craquer pour une viennoiserie en semaine.'
    },
    {
      id: 'toast-houmous-tomates-graines-courge',
      title: 'Toast de seigle au houmous, tomates cerises & graines de courge',
      subtitle: 'Une tartine 100 % végétale savoureuse, colorée et pleine de fibres',
      category: 'petit-dejeuner',
      image: './assets/images/galette-tartine.jpg',
      prepTime: 5,
      cookTime: 2,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 310, protein: 12, carbs: 39, fat: 11, fiber: 9 },
      tags: ['Vegan', 'Express', 'IG bas', 'Satiété +'],
      flavorProfile: ['Salé', 'Méditerranéen', 'Frais'],
      ingredients: [
        { name: 'Pain de seigle intégral', qty: 65, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Houmous léger', qty: 50, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Tomates cerises multicolores', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Graines de courge grillées', qty: 12, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Zaatar ou origan', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Jus de citron', qty: 1, unit: 'c. à café', aisle: 'Fruits & Légumes' }
      ],
      steps: [
        'Faites griller le pain de seigle puis tartinez-le généreusement de houmous.',
        'Coupez les tomates cerises en deux et disposez-les face coupée vers le haut.',
        'Arrosez d’un filet de jus de citron, saupoudrez de zaatar et parsemez de graines de courge.'
      ],
      tip: 'L’association céréale complète (seigle) et légumineuse (pois chiche du houmous) fournit des protéines végétales complémentaires dès le réveil.'
    },
    {
      id: 'bowl-yaourt-grec-grenade-pistache',
      title: 'Bowl yaourt grec, graines de grenade & pistaches torréfiées',
      subtitle: 'Des rubis croquants sur une crème fraîche inspirée des petits-déjeuners levantins',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 5,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 295, protein: 21, carbs: 29, fat: 10, fiber: 6 },
      tags: ['Riche en protéines', 'Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Frais', 'Fruité', 'Méditerranéen'],
      ingredients: [
        { name: 'Yaourt grec 0 %', qty: 200, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Graines de grenade fraîche', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Pistaches décortiquées non salées', qty: 15, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Graines de sésame doré', qty: 1, unit: 'c. à café', aisle: 'Graines & Oléagineux' },
        { name: 'Eau de fleur d’oranger', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Miel d’acacia', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Mélangez le yaourt grec avec l’eau de fleur d’oranger dans un bol.',
        'Répartissez les graines de grenade par-dessus pour apporter fraîcheur et croquant.',
        'Concassez les pistaches, parsemez-les avec le sésame doré et terminez par un très fin filet de miel d’acacia.'
      ],
      tip: 'Le miel d’acacia possède un index glycémique plus modéré que le sucre blanc : une seule cuillère à café suffit à sublimer ce bol protéiné.'
    },
    {
      id: 'galette-avoine-salee-tomates-herbes',
      title: 'Galette d’avoine salée aux tomates séchées & herbes de Provence',
      subtitle: 'Dorée à la poêle en quelques minutes pour un matin gourmand et rassasiant',
      category: 'petit-dejeuner',
      image: './assets/images/galette-tartine.jpg',
      prepTime: 5,
      cookTime: 6,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 325, protein: 16, carbs: 37, fat: 12, fiber: 7 },
      tags: ['Riche en protéines', 'Express', 'Satiété +', 'IG bas'],
      flavorProfile: ['Salé', 'Méditerranéen', 'Herbacé'],
      ingredients: [
        { name: 'Flocons d’avoine fins', qty: 45, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Fromage blanc 0 %', qty: 50, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Tomates séchées égouttées', qty: 20, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Herbes de Provence', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Roquette', qty: 30, unit: 'g', aisle: 'Fruits & Légumes' }
      ],
      steps: [
        'Hachez finement les tomates séchées puis mélangez-les avec les flocons d’avoine, l’œuf, le fromage blanc, les herbes de Provence et du poivre.',
        'Laissez gonfler 2 minutes le temps de chauffer une poêle antiadhésive à feu moyen.',
        'Étalez la préparation en une galette régulière et faites cuire 3 minutes de chaque côté jusqu’à ce qu’elle soit bien dorée.',
        'Servez aussitôt avec une poignée de roquette fraîche.'
      ],
      tip: 'Cette galette remplace avantageusement le pain blanc : elle est plus riche en protéines, en fibres et demande une mastication qui favorise la satiété.'
    },
    {
      id: 'omelette-roulee-poivrons-basilic',
      title: 'Omelette roulée légère aux poivrons doux & basilic frais',
      subtitle: 'Fine, colorée et délicatement parfumée pour un plein de protéines sans lourdeur',
      category: 'petit-dejeuner',
      image: './assets/images/petit-dej-omelette.jpg',
      prepTime: 6,
      cookTime: 7,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 260, protein: 19, carbs: 10, fat: 16, fiber: 3 },
      tags: ['Riche en protéines', 'Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Salé', 'Herbacé', 'Frais'],
      ingredients: [
        { name: 'Œufs', qty: 2, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Blanc d’œuf', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Poivron jaune ou rouge', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Chèvre frais', qty: 25, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Basilic frais', qty: 8, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Taillez le poivron en très petits dés et faites-le attendrir 3 minutes dans l’huile d’olive.',
        'Battez les œufs et le blanc d’œuf avec sel, poivre et la moitié du basilic ciselé.',
        'Versez sur les poivrons en fine couche et laissez prendre 3 minutes à feu doux.',
        'Émiettez le chèvre frais et le reste de basilic au centre, puis roulez délicatement l’omelette avant de la trancher en tronçons.'
      ],
      tip: 'Ajouter un blanc d’œuf supplémentaire booste l’apport protéique pour seulement 17 kcal, sans ajouter de matières grasses.'
    },
    {
      id: 'pudding-tapioca-leger-mangue-citron-vert',
      title: 'Perles de tapioca légères au lait de coco, mangue & citron vert',
      subtitle: 'Un voyage exotique tout en douceur, préparé la veille pour un matin zen',
      category: 'petit-dejeuner',
      image: './assets/images/collation-chia.jpg',
      prepTime: 6,
      cookTime: 14,
      difficulty: 'Moyen',
      servings: 2,
      nutrition: { kcal: 270, protein: 7, carbs: 44, fat: 7, fiber: 4 },
      tags: ['Vegan', 'Sans gluten', 'Batch cooking'],
      flavorProfile: ['Fruité', 'Frais', 'Asiatique'],
      ingredients: [
        { name: 'Perles du Japon (tapioca)', qty: 60, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Lait de coco léger', qty: 200, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Lait de soja sans sucre', qty: 200, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Mangue fraîche bien mûre', qty: 160, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Citron vert bio (zeste et jus)', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Extrait de vanille', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Portez à frémissement le lait de coco léger, le lait de soja et la vanille dans une casserole.',
        'Versez les perles de tapioca en pluie et laissez cuire 12 à 14 minutes à feu doux en remuant régulièrement jusqu’à ce qu’elles deviennent translucides.',
        'Répartissez dans deux verrines et laissez refroidir au moins 2 heures au frais.',
        'Au moment de déguster, déposez la mangue coupée en petits dés arrosée de jus et de zeste de citron vert.'
      ],
      tip: 'Couper le lait de coco léger avec du lait de soja réduit nettement les graisses saturées tout en ajoutant des protéines végétales.'
    },

    // ===================== COLLATIONS & DOUCEURS (16) =====================
    {
      id: 'nice-cream-mangue-passion-express',
      title: 'Nice cream express mangue, fruit de la passion & menthe',
      subtitle: 'Une crème glacée minute 100 % fruits, sans sorbetière ni sucre ajouté',
      category: 'collations-douceurs',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 5,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 135, protein: 4, carbs: 28, fat: 1, fiber: 5 },
      tags: ['Vegan', 'Sans gluten', 'Express'],
      flavorProfile: ['Frais', 'Fruité', 'Sucré léger'],
      ingredients: [
        { name: 'Mangue en cubes surgelée', qty: 220, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Yaourt de soja nature', qty: 80, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Fruits de la passion', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Citron vert (jus)', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Feuilles de menthe fraîche', qty: 6, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Placez les cubes de mangue surgelée, le yaourt de soja et le jus de citron vert dans un robot lame en S.',
        'Mixez par impulsions puis en continu jusqu’à obtenir une texture de glace italienne bien lisse.',
        'Répartissez dans deux bols, nappez de pulpe de fruit de la passion et décorez de menthe fraîche.'
      ],
      tip: 'Cette glace minute contient quatre fois moins de calories qu’une glace classique et conserve toutes les fibres du fruit entier.'
    },
    {
      id: 'cookies-legers-avoine-banane-chocolat',
      title: 'Cookies moelleux avoine, banane & pépites de chocolat noir 70 %',
      subtitle: 'Seulement quatre ingrédients de base pour une pause sucrée ultra-saine',
      category: 'collations-douceurs',
      image: './assets/images/collation-chia.jpg',
      prepTime: 6,
      cookTime: 14,
      difficulty: 'Facile',
      servings: 4,
      nutrition: { kcal: 165, protein: 5, carbs: 26, fat: 5, fiber: 4 },
      tags: ['Vegan', 'Batch cooking', 'IG bas'],
      flavorProfile: ['Gourmand', 'Sucré léger', 'Réconfortant'],
      ingredients: [
        { name: 'Bananes bien mûres', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Flocons d’avoine', qty: 100, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Pépites de chocolat noir 70 %', qty: 30, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Cannelle moulue', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Fleur de sel', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Préchauffez le four à 180 °C et chemisez une plaque de papier cuisson.',
        'Écrasez finement les bananes à la fourchette dans un saladier, puis mélangez avec les flocons d’avoine, la cannelle et la fleur de sel.',
        'Incorporez les pépites de chocolat noir, formez 8 palets aplatis sur la plaque (2 cookies par portion).',
        'Enfournez 13 à 14 minutes jusqu’à ce que les bords soient légèrement dorés, puis laissez tiédir sur une grille.'
      ],
      tip: 'Sans beurre ni sucre ajouté, ces cookies calent bien à 16 h grâce aux flocons d’avoine et satisfont l’envie de chocolat.'
    },
    {
      id: 'tzatziki-leger-batonnets-poivron',
      title: 'Tzatziki léger au yaourt grec & bâtonnets de poivron croquants',
      subtitle: 'Une collation salée fraîche, croquante et riche en protéines',
      category: 'collations-douceurs',
      image: './assets/images/salade-mediterraneenne.jpg',
      prepTime: 7,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 120, protein: 11, carbs: 11, fat: 3, fiber: 3 },
      tags: ['Riche en protéines', 'Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Salé', 'Frais', 'Méditerranéen'],
      ingredients: [
        { name: 'Yaourt grec 0 %', qty: 200, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Concombre', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Poivron rouge ou jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Ail', qty: 0.5, unit: 'gousse', aisle: 'Fruits & Légumes' },
        { name: 'Aneth ou menthe fraîche', qty: 0.25, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Jus de citron', qty: 1, unit: 'c. à soupe', aisle: 'Fruits & Légumes' }
      ],
      steps: [
        'Râpez le demi-concombre et pressez-le fortement entre vos mains pour éliminer son eau de végétation.',
        'Mélangez le yaourt grec, le concombre égoutté, l’ail finement râpé, le jus de citron, l’huile d’olive et les herbes ciselées.',
        'Coupez le poivron en bâtonnets réguliers et servez bien frais pour tremper dans le tzatziki.'
      ],
      tip: 'Croquer des légumes crus à la collation stimule la mastication et envoie plus vite le signal de satiété au cerveau.'
    },
    {
      id: 'pommes-au-four-cannelle-amandes',
      title: 'Pommes fondantes au four, cannelle & amandes effilées',
      subtitle: 'Un dessert chaud parfumé qui embaume toute la cuisine pour moins de 160 kcal',
      category: 'collations-douceurs',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 6,
      cookTime: 25,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 155, protein: 3, carbs: 24, fat: 5, fiber: 5 },
      tags: ['Vegan', 'Sans gluten', 'IG bas'],
      flavorProfile: ['Réconfortant', 'Épicé', 'Fruité'],
      ingredients: [
        { name: 'Pommes type Reine des Reinettes', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Amandes effilées', qty: 16, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Cannelle moulue', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Vanille en poudre', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Eau', qty: 40, unit: 'ml', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Préchauffez le four à 180 °C. Évidez le cœur des pommes sans percer le fond.',
        'Mélangez la cannelle, la vanille et la moitié des amandes effilées, puis garnissez le centre des pommes.',
        'Déposez-les dans un plat avec un fond d’eau et enfournez 25 minutes jusqu’à ce qu’elles soient bien tendres.',
        'Parsemez du reste d’amandes effilées 5 minutes avant la fin de la cuisson pour les faire dorer.'
      ],
      tip: 'La cuisson douce concentre la pectine de la pomme, une fibre soluble qui agit comme un coupe-faim naturel en fin de repas.'
    },
    {
      id: 'panna-cotta-vegetale-coco-framboise',
      title: 'Panna cotta légère au lait de coco & coulis de framboise',
      subtitle: 'Un entremets soyeux et délicat, pris naturellement à l’agar-agar',
      category: 'collations-douceurs',
      image: './assets/images/collation-chia.jpg',
      prepTime: 8,
      cookTime: 5,
      difficulty: 'Facile',
      servings: 4,
      nutrition: { kcal: 140, protein: 4, carbs: 14, fat: 7, fiber: 3 },
      tags: ['Vegan', 'Sans gluten', 'Batch cooking', 'IG bas'],
      flavorProfile: ['Frais', 'Fruité', 'Sucré léger'],
      ingredients: [
        { name: 'Lait de coco léger', qty: 250, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Lait de soja vanille sans sucre', qty: 200, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Agar-agar en poudre', qty: 2, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Sirop d’agave', qty: 1, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' },
        { name: 'Framboises fraîches ou surgelées', qty: 160, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Jus de citron', qty: 1, unit: 'c. à café', aisle: 'Fruits & Légumes' }
      ],
      steps: [
        'Délayez l’agar-agar dans le lait de coco léger et le lait de soja froids avec le sirop d’agave.',
        'Portez à ébullition et maintenez un léger bouillon pendant 1 minute en fouettant sans cesse.',
        'Versez dans 4 verrines et laissez prendre au réfrigérateur au moins 3 heures.',
        'Écrasez les framboises à la fourchette avec le jus de citron et déposez ce coulis minute sur les panna cotta avant de servir.'
      ],
      tip: 'L’agar-agar est une algue riche en fibres sans aucune calorie : elle permet de créer des desserts bluffants sans crème entière.'
    },
    {
      id: 'pois-chiches-grilles-paprika-fume',
      title: 'Pois chiches grillés ultra-croustillants au paprika fumé',
      subtitle: 'L’alternative saine et protéinée aux biscuits apéritifs et chips',
      category: 'collations-douceurs',
      image: './assets/images/salade-mediterraneenne.jpg',
      prepTime: 5,
      cookTime: 25,
      difficulty: 'Facile',
      servings: 4,
      nutrition: { kcal: 145, protein: 7, carbs: 19, fat: 4, fiber: 6 },
      tags: ['Vegan', 'Sans gluten', 'Batch cooking', 'IG bas'],
      flavorProfile: ['Salé', 'Épicé', 'Méditerranéen'],
      ingredients: [
        { name: 'Pois chiches cuits égouttés', qty: 260, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' },
        { name: 'Paprika fumé', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Cumin moulu', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Ail en poudre', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Fleur de sel', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Préchauffez le four à 200 °C. Rincez les pois chiches et séchez-les très soigneusement dans un torchon propre.',
        'Mélangez-les dans un bol avec l’huile d’olive, le paprika fumé, le cumin et l’ail en poudre.',
        'Étalez en une seule couche sur une plaque et enfournez 25 minutes en secouant la plaque à mi-cuisson.',
        'Saupoudrez de fleur de sel à la sortie du four et laissez refroidir pour un croquant maximal.'
      ],
      tip: 'Bien sécher les pois chiches avant cuisson est le secret pour obtenir un croustillant irrésistible avec très peu d’huile.'
    },
    {
      id: 'yaourt-glace-myrtilles-citron',
      title: 'Yaourt glacé express aux myrtilles & zeste de citron',
      subtitle: 'Frais, violet intense et bourré de protéines pour les envies de glace',
      category: 'collations-douceurs',
      image: './assets/images/collation-chia.jpg',
      prepTime: 5,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 130, protein: 12, carbs: 17, fat: 1, fiber: 3 },
      tags: ['Riche en protéines', 'Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Frais', 'Fruité', 'Sucré léger'],
      ingredients: [
        { name: 'Skyr ou yaourt grec 0 %', qty: 220, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Myrtilles surgelées', qty: 150, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Citron jaune bio (zeste et jus)', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Miel liquide', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Placez le skyr bien froid, les myrtilles surgelées, le jus de citron et le miel dans le bol d’un mixeur.',
        'Mixez 30 à 45 secondes jusqu’à obtention d’une crème glacée violette bien ferme.',
        'Servez immédiatement dans deux coupes et râpez le zeste de citron bio sur le dessus.'
      ],
      tip: 'Avec 12 g de protéines pour seulement 130 kcal, ce frozen yogurt maison soutient la récupération après une séance de sport.'
    },
    {
      id: 'muffins-legers-courgette-chocolat-noir',
      title: 'Muffins fondants courgette & chocolat noir sans beurre',
      subtitle: 'Un moelleux incroyable grâce à la courgette invisible qui allège la pâte',
      category: 'collations-douceurs',
      image: './assets/images/collation-chia.jpg',
      prepTime: 10,
      cookTime: 20,
      difficulty: 'Facile',
      servings: 4,
      nutrition: { kcal: 185, protein: 7, carbs: 24, fat: 7, fiber: 4 },
      tags: ['Batch cooking', 'IG bas'],
      flavorProfile: ['Gourmand', 'Réconfortant', 'Sucré léger'],
      ingredients: [
        { name: 'Courgette finement râpée', qty: 140, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Œufs', qty: 2, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Farine complète ou épeautre', qty: 80, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Cacao amer en poudre', qty: 25, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Chocolat noir 70 % haché', qty: 35, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Sucre de coco', qty: 25, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Levure chimique', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Préchauffez le four à 180 °C. Fouettez les œufs avec le sucre de coco jusqu’à ce que le mélange mousse légèrement.',
        'Ajoutez la courgette finement râpée (sans l’essorer, son eau assure le moelleux), puis la farine, le cacao amer et la levure.',
        'Incorporez les éclats de chocolat noir et répartissez dans 8 caissettes à muffins (2 petits muffins par portion).',
        'Faites cuire 18 à 20 minutes : la pointe d’un couteau doit ressortir tout juste sèche.'
      ],
      tip: 'La courgette râpée remplace 100 % du beurre tout en restant totalement indétectable au goût sous les notes intenses du cacao.'
    },
    {
      id: 'tartelettes-crues-figues-noix',
      title: 'Mini tartelettes crues aux figues fraîches, avoine & noix',
      subtitle: 'Une bouchée pâtissière naturelle sans cuisson et pleine de bons oméga-3',
      category: 'collations-douceurs',
      image: './assets/images/collation-chia.jpg',
      prepTime: 12,
      cookTime: 0,
      difficulty: 'Moyen',
      servings: 4,
      nutrition: { kcal: 195, protein: 7, carbs: 24, fat: 8, fiber: 4 },
      tags: ['Batch cooking', 'IG bas'],
      flavorProfile: ['Fruité', 'Gourmand', 'Frais'],
      ingredients: [
        { name: 'Flocons d’avoine', qty: 60, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Cerneaux de noix', qty: 40, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Dattes Medjool dénoyautées', qty: 4, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Skyr nature 0 %', qty: 160, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Figues fraîches', qty: 4, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Extrait de vanille', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Mixez les flocons d’avoine, les noix et les dattes jusqu’à obtenir une pâte collante qui se tient entre les doigts.',
        'Tassez cette pâte au fond et sur les bords de 4 petits moules à tartelettes chemisés, puis placez 15 minutes au frais.',
        'Garnissez chaque fond de skyr parfumé à la vanille et disposez les tranches de figues fraîches par-dessus.'
      ],
      tip: 'Préparer les fonds à l’avance et les garnir au dernier moment permet de garder une base ferme et un dessert prêt en deux minutes.'
    },
    {
      id: 'creme-dessert-cafe-tofu-soyeux',
      title: 'Crème dessert veloutée au café & tofu soyeux',
      subtitle: 'La pause café façon liégeois léger, bluffante de finesse et riche en protéines',
      category: 'collations-douceurs',
      image: './assets/images/collation-chia.jpg',
      prepTime: 5,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 125, protein: 9, carbs: 11, fat: 5, fiber: 2 },
      tags: ['Vegan', 'Sans gluten', 'Riche en protéines', 'Express'],
      flavorProfile: ['Gourmand', 'Sucré léger', 'Frais'],
      ingredients: [
        { name: 'Tofu soyeux bien égoutté', qty: 240, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Expresso fort refroidi', qty: 40, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Sirop d’érable', qty: 1, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' },
        { name: 'Cacao amer en poudre', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Extrait de vanille', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Placez le tofu soyeux, l’expresso froid, le sirop d’érable et la vanille dans un blender.',
        'Mixez longuement jusqu’à ce que la crème devienne parfaitement lisse et brillante.',
        'Répartissez dans deux petits pots, placez 30 minutes au frais et saupoudrez d’un voile de cacao amer avant de déguster.'
      ],
      tip: 'Bien plus riche en protéines et trois fois moins sucrée qu’une crème dessert du commerce, cette verrine ne fait pas grimper la glycémie.'
    },
    {
      id: 'brochettes-melon-feta-menthe',
      title: 'Brochettes fraîcheur melon charentais, feta & menthe',
      subtitle: 'Le duo sucré-salé estival ultra-hydratant pour une pause légère',
      category: 'collations-douceurs',
      image: './assets/images/salade-mediterraneenne.jpg',
      prepTime: 6,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 135, protein: 7, carbs: 15, fat: 5, fiber: 2 },
      tags: ['Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Frais', 'Fruité', 'Méditerranéen'],
      ingredients: [
        { name: 'Melon charentais', qty: 300, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Feta AOP', qty: 50, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Feuilles de menthe fraîche', qty: 12, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Citron vert (zeste)', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Poivre noir du moulin', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Coupez la chair du melon et la feta en cubes de taille équivalente.',
        'Montez les brochettes en alternant un cube de melon, une feuille de menthe pliée et un cube de feta.',
        'Disposez sur une assiette fraîche, ajoutez un peu de zeste de citron vert et un tour de moulin à poivre.'
      ],
      tip: 'Composé à plus de 90 % d’eau, le melon hydrate tout en apportant du bêta-carotène ; la feta ralentit l’absorption de ses sucres naturels.'
    },
    {
      id: 'compotee-rhubarbe-fraises-skyr',
      title: 'Compotée acidulée rhubarbe-fraises sur lit de skyr',
      subtitle: 'L’équilibre parfait entre vivacité fruitée et nuage lacté ultra-protéiné',
      category: 'collations-douceurs',
      image: './assets/images/collation-chia.jpg',
      prepTime: 8,
      cookTime: 12,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 145, protein: 14, carbs: 20, fat: 1, fiber: 4 },
      tags: ['Riche en protéines', 'Sans gluten', 'IG bas', 'Batch cooking'],
      flavorProfile: ['Fruité', 'Frais', 'Sucré léger'],
      ingredients: [
        { name: 'Rhubarbe fraîche en tronçons', qty: 160, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Fraises fraîches', qty: 140, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Skyr nature 0 %', qty: 240, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Sirop d’érable', qty: 2, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Extrait de vanille', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites compoter la rhubarbe lavée et coupée en tronçons avec 2 cuillères à soupe d’eau et la vanille pendant 8 minutes à couvert.',
        'Ajoutez les fraises équeutées et coupées en quartiers ainsi que le sirop d’érable, puis poursuivez 4 minutes à feu doux.',
        'Laissez refroidir complètement, puis dressez dans deux verrines sur un lit généreux de skyr frais.'
      ],
      tip: 'La rhubarbe est l’un des végétaux les moins caloriques (environ 20 kcal aux 100 g) et apporte de précieuses fibres douces.'
    },
    {
      id: 'bouchees-coco-citron-sans-cuisson',
      title: 'Bouchées énergétiques noix de coco, amande & citron sans cuisson',
      subtitle: 'Des billes acidulées et parfumées prêtes en dix minutes pour tenir toute l’après-midi',
      category: 'collations-douceurs',
      image: './assets/images/collation-chia.jpg',
      prepTime: 10,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 4,
      nutrition: { kcal: 175, protein: 5, carbs: 14, fat: 11, fiber: 4 },
      tags: ['Vegan', 'Sans gluten', 'Batch cooking', 'IG bas'],
      flavorProfile: ['Frais', 'Fruité', 'Gourmand'],
      ingredients: [
        { name: 'Poudre d’amande', qty: 65, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Noix de coco râpée non sucrée', qty: 45, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Dattes dénoyautées', qty: 4, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Citron jaune bio (zeste et jus)', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Graines de chia', qty: 1, unit: 'c. à soupe', aisle: 'Graines & Oléagineux' }
      ],
      steps: [
        'Mixez les dattes avec le jus et le zeste du citron jusqu’à obtenir une purée souple.',
        'Ajoutez la poudre d’amande, les trois quarts de la noix de coco râpée et les graines de chia, puis mixez brièvement.',
        'Façonnez 8 petites boules entre vos paumes (2 bouchées par portion) et roulez-les dans le reste de noix de coco râpée.',
        'Placez 20 minutes au réfrigérateur pour qu’elles raffermissent.'
      ],
      tip: 'Conservez ces bouchées au frais dans une boîte hermétique : deux billes suffisent à couper net une envie de sucre à 17 h.'
    },
    {
      id: 'crumble-leger-poire-avoine',
      title: 'Mini crumble léger aux poires fondantes & flocons d’avoine',
      subtitle: 'Tout le plaisir d’un crumble doré au four avec deux fois moins de matières grasses',
      category: 'collations-douceurs',
      image: './assets/images/petit-dej-bowl.jpg',
      prepTime: 8,
      cookTime: 20,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 190, protein: 5, carbs: 32, fat: 5, fiber: 6 },
      tags: ['Vegan', 'IG bas'],
      flavorProfile: ['Réconfortant', 'Fruité', 'Gourmand'],
      ingredients: [
        { name: 'Poires mûres', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Flocons d’avoine', qty: 40, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Poudre d’amande', qty: 15, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Compote de pomme sans sucre ajouté', qty: 2, unit: 'c. à soupe', aisle: 'Fruits & Légumes' },
        { name: 'Cannelle moulue', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Préchauffez le four à 180 °C. Coupez les poires en dés et répartissez-les dans deux ramequins avec la moitié de la cannelle.',
        'Sablez du bout des doigts les flocons d’avoine, la poudre d’amande, la compote de pomme et le reste de cannelle.',
        'Émiettez cette pâte sur les poires et enfournez 18 à 20 minutes jusqu’à ce que le dessus soit bien doré et croustillant.'
      ],
      tip: 'La compote de pomme lie parfaitement les flocons d’avoine pour former un crumble croustillant sans beurre ni margarine.'
    },
    {
      id: 'edamame-vapeur-fleur-de-sel-sesame',
      title: 'Edamame vapeur à la fleur de sel & sésame grillé',
      subtitle: 'La collation salée japonaise championne des protéines végétales',
      category: 'collations-douceurs',
      image: './assets/images/salade-mediterraneenne.jpg',
      prepTime: 2,
      cookTime: 5,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 145, protein: 12, carbs: 11, fat: 6, fiber: 5 },
      tags: ['Vegan', 'Sans gluten', 'Riche en protéines', 'Express'],
      flavorProfile: ['Salé', 'Asiatique', 'Frais'],
      ingredients: [
        { name: 'Fèves d’edamame écossées surgelées', qty: 200, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Graines de sésame grillé', qty: 1, unit: 'c. à soupe', aisle: 'Graines & Oléagineux' },
        { name: 'Huile de sésame toasté', qty: 0.5, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Fleur de sel', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Zeste de citron vert', qty: 0.5, unit: 'pièce', aisle: 'Fruits & Légumes' }
      ],
      steps: [
        'Faites cuire les edamame 4 à 5 minutes à la vapeur ou dans une casserole d’eau bouillante, puis égouttez-les.',
        'Versez dans un bol et enrobez-les aussitôt d’huile de sésame toasté et de zeste de citron vert.',
        'Parsemez de graines de sésame grillé et de fleur de sel, puis dégustez tiède ou frais.'
      ],
      tip: 'Avec 12 g de protéines complètes et 5 g de fibres par portion, l’edamame est l’un des en-cas les plus rassasiants qui soient.'
    },
    {
      id: 'verrine-avocat-cacao-framboise',
      title: 'Verrine onctueuse avocat, cacao cru & éclats de framboise',
      subtitle: 'Une crème chocolatée bluffante, riche en bons lipides et ultra-veloutée',
      category: 'collations-douceurs',
      image: './assets/images/collation-chia.jpg',
      prepTime: 6,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 185, protein: 4, carbs: 17, fat: 12, fiber: 7 },
      tags: ['Vegan', 'Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Gourmand', 'Fruité', 'Sucré léger'],
      ingredients: [
        { name: 'Avocat bien mûr', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Cacao cru en poudre non sucré', qty: 20, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Lait d’amande sans sucre', qty: 60, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Sirop d’érable', qty: 1, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' },
        { name: 'Framboises fraîches', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Extrait de vanille', qty: 0.5, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Récupérez la chair de l’avocat et placez-la dans un mixeur avec le cacao cru, le lait d’amande, le sirop d’érable et la vanille.',
        'Mixez jusqu’à obtenir une crème chocolatée dense et parfaitement lisse, sans aucun morceau.',
        'Répartissez dans deux verrines, placez 20 minutes au frais et garnissez d’éclats de framboises fraîches.'
      ],
      tip: 'Les acides gras mono-insaturés de l’avocat remplacent la crème et le beurre tout en offrant 7 g de fibres par verrine.'
    }
  ]);
})();
