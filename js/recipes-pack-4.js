(function () {
  window.VL = window.VL || {};
  window.VL.RECIPES = (window.VL.RECIPES || []).concat([
    // ========================
    // SOUPES & VELOUTÉS (14)
    // ========================
    {
      id: 'ramen-vegetarien-miso-tofu-oeuf-mollet',
      title: 'Ramen léger au bouillon miso, tofu doré & œuf mollet',
      subtitle: 'Un bol japonais fumant, riche en protéines et ultra-réconfortant sous 340 kcal.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-verte.jpg',
      prepTime: 10,
      cookTime: 15,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 335, protein: 24, carbs: 34, fat: 10, fiber: 6 },
      tags: ['Riche en protéines', 'Satiété +'],
      flavorProfile: ['Asiatique', 'Réconfortant', 'Salé'],
      ingredients: [
        { name: 'Nouilles soba au sarrasin', qty: 40, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Tofu ferme nature', qty: 90, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Œuf frais', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Pak choï émincé', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Champignons shiitakés', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Pâte de miso blond', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Gingembre frais râpé', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Ciboule ciselée', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites cuire l’œuf 6 minutes dans l’eau frémissante, plongez-le dans l’eau froide puis écalez-le délicatement.',
        'Faites dorer les dés de tofu et les shiitakés émincés 5 minutes à la poêle antiadhésive avec le gingembre.',
        'Portez 350 ml d’eau à frémissement, faites-y cuire les nouilles soba 4 minutes et ajoutez le pak choï lors de la dernière minute.',
        'Hors du feu, délayez la pâte de miso dans le bouillon pour préserver ses ferments, puis dressez avec le tofu, l’œuf coupé en deux et la ciboule.'
      ],
      tip: 'Les nouilles soba affichent un indice glycémique plus bas que les ramen classiques et prolongent la satiété toute la soirée.'
    },
    {
      id: 'veloute-brocoli-courgette-chevre-frais',
      title: 'Velouté velours de brocoli, courgette & chèvre frais',
      subtitle: 'Une crème vert tendre toute en finesse, relevée d’une touche fondante de chèvre frais.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-verte.jpg',
      prepTime: 10,
      cookTime: 18,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 225, protein: 13, carbs: 18, fat: 10, fiber: 7 },
      tags: ['Sans gluten', 'IG bas', 'Batch cooking'],
      flavorProfile: ['Réconfortant', 'Herbacé', 'Frais'],
      ingredients: [
        { name: 'Fleurettes de brocoli', qty: 300, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Courgettes en rondelles', qty: 250, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Oignon jaune', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Fromage de chèvre frais', qty: 80, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Bouillon de légumes léger', qty: 550, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Huile d’olive vierge', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Graines de courge grillées', qty: 1, unit: 'c. à soupe', aisle: 'Graines & Oléagineux' }
      ],
      steps: [
        'Faites revenir l’oignon émincé 3 minutes dans une casserole avec l’huile d’olive.',
        'Ajoutez les courgettes, les fleurettes de brocoli et le bouillon de légumes, puis laissez mijoter 15 minutes à couvert.',
        'Mixez longuement avec la moitié du chèvre frais jusqu’à obtenir une texture aérienne et bien lisse.',
        'Servez chaud avec le reste de chèvre émietté et les graines de courge croquantes.'
      ],
      tip: 'La courgette remplace la pomme de terre pour épaissir le velouté tout en divisant par deux l’apport glucidique.'
    },
    {
      id: 'soupe-thai-tom-kha-champignons-citronnelle',
      title: 'Soupe thaï Tom Kha aux champignons & citronnelle',
      subtitle: 'Un bouillon parfumé au lait de coco léger, citronnelle et citron vert plein de peps.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-verte.jpg',
      prepTime: 10,
      cookTime: 15,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 245, protein: 14, carbs: 19, fat: 12, fiber: 5 },
      tags: ['Vegan', 'Sans gluten', 'Express'],
      flavorProfile: ['Asiatique', 'Épicé', 'Frais'],
      ingredients: [
        { name: 'Champignons de Paris ou pleurotes', qty: 220, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Tofu ferme en cubes', qty: 160, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Lait de coco allégé', qty: 200, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Bouillon de légumes', qty: 450, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Tige de citronnelle écrasée', qty: 1, unit: 'pièce', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Gingembre frais en tranches', qty: 15, unit: 'g', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Jus de citron vert', qty: 2, unit: 'c. à soupe', aisle: 'Fruits & Légumes' },
        { name: 'Coriandre fraîche', qty: 1, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Portez le bouillon de légumes à frémissement avec la citronnelle coupée en tronçons et les tranches de gingembre pendant 6 minutes.',
        'Ajoutez les champignons émincés et les cubes de tofu, puis poursuivez la cuisson 6 minutes à feu doux.',
        'Versez le lait de coco allégé et laissez chauffer 3 minutes sans faire bouillir.',
        'Retirez la citronnelle, ajoutez le jus de citron vert hors du feu et parsemez généreusement de coriandre fraîche.'
      ],
      tip: 'Le lait de coco allégé offre tout le velouté du Tom Kha traditionnel avec près de 60 % de lipides en moins.'
    },
    {
      id: 'veloute-chou-fleur-roti-ail-doux-noisettes',
      title: 'Velouté de chou-fleur rôti à l’ail doux & noisettes',
      subtitle: 'Les notes caramélisées du chou-fleur au four sublimées par des noisettes torréfiées.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-veloute.jpg',
      prepTime: 10,
      cookTime: 25,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 240, protein: 11, carbs: 20, fat: 12, fiber: 7 },
      tags: ['Vegan', 'Sans gluten', 'IG bas', 'Batch cooking'],
      flavorProfile: ['Réconfortant', 'Gourmand', 'Salé'],
      ingredients: [
        { name: 'Chou-fleur en fleurettes', qty: 450, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Ail en chemise', qty: 3, unit: 'gousse', aisle: 'Fruits & Légumes' },
        { name: 'Boisson au soja non sucrée', qty: 150, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Bouillon de légumes', qty: 450, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Noisettes concassées', qty: 20, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' },
        { name: 'Thym séché', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Mélangez les fleurettes de chou-fleur et les gousses d’ail en chemise avec l’huile d’olive et le thym, puis enfournez 20 minutes à 200 °C.',
        'Pressez la pulpe d’ail confit dans une casserole avec le chou-fleur doré et le bouillon de légumes.',
        'Laissez frémir 5 minutes puis mixez finement en ajoutant la boisson au soja jusqu’à consistance soyeuse.',
        'Dressez dans des bols chauds et parsemez de noisettes préalablement torréfiées à sec.'
      ],
      tip: 'Rôtir le chou-fleur concentre sa douceur naturelle et rend la crème fraîche totalement inutile.'
    },
    {
      id: 'soupe-harira-marocaine-lentilles-pois-chiches',
      title: 'Harira marocaine légère aux lentilles & pois chiches',
      subtitle: 'La grande soupe épicée du Maghreb en version végétarienne rassasiante et riche en fibres.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-veloute.jpg',
      prepTime: 12,
      cookTime: 28,
      difficulty: 'Moyen',
      servings: 2,
      nutrition: { kcal: 310, protein: 17, carbs: 44, fat: 6, fiber: 12 },
      tags: ['Vegan', 'Sans gluten', 'Satiété +', 'Batch cooking'],
      flavorProfile: ['Épicé', 'Méditerranéen', 'Réconfortant'],
      ingredients: [
        { name: 'Lentilles vertes sèches rincées', qty: 60, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Pois chiches cuits égouttés', qty: 120, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Tomates concassées', qty: 250, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Céleri branche émincé', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Oignon rouge haché', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Mélange ras-el-hanout et curcuma', qty: 2, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Coriandre et persil plat ciselés', qty: 1, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites suer l’oignon et le céleri 4 minutes dans une cocotte avec l’huile d’olive et les épices.',
        'Ajoutez les tomates concassées, les lentilles vertes et 600 ml d’eau, puis laissez mijoter 20 minutes à feu moyen.',
        'Incorporez les pois chiches cuits et poursuivez la cuisson 5 minutes pour lier naturellement le bouillon.',
        'Ajoutez la coriandre, le persil et un filet de jus de citron juste avant de servir.'
      ],
      tip: 'Le duo lentilles + pois chiches apporte 12 g de fibres par bol, idéal pour couper les fringales du soir.'
    },
    {
      id: 'veloute-tomates-roties-basilic-haricots-blancs',
      title: 'Velouté de tomates rôties, basilic & haricots blancs',
      subtitle: 'L’onctuosité secrète des haricots blancs dans une soupe ensoleillée façon Toscane.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-veloute.jpg',
      prepTime: 10,
      cookTime: 25,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 265, protein: 14, carbs: 34, fat: 7, fiber: 10 },
      tags: ['Vegan', 'Sans gluten', 'IG bas', 'Batch cooking'],
      flavorProfile: ['Méditerranéen', 'Herbacé', 'Réconfortant'],
      ingredients: [
        { name: 'Tomates mûres coupées en quartiers', qty: 500, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Haricots blancs cuits rincés', qty: 160, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Oignon doux', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Ail', qty: 2, unit: 'gousse', aisle: 'Fruits & Légumes' },
        { name: 'Bouillon de légumes', qty: 300, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Huile d’olive vierge', qty: 1, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' },
        { name: 'Feuilles de basilic frais', qty: 12, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Disposez les tomates, l’oignon en quartiers et l’ail sur une plaque, arrosez d’huile d’olive et rôtissez 22 minutes à 200 °C.',
        'Transférez les légumes rôtis et leur jus dans une casserole avec les haricots blancs et le bouillon.',
        'Faites chauffer 3 minutes puis mixez finement avec la majorité du basilic frais.',
        'Ajustez l’assaisonnement en poivre noir et servez garni des dernières feuilles de basilic.'
      ],
      tip: 'Mixer des haricots blancs dans une soupe de tomates apporte crémeux et protéines végétales sans une goutte de crème.'
    },
    {
      id: 'soupe-pho-vegetarienne-herbes-tofu',
      title: 'Soupe Phở végétarienne légère aux herbes & tofu',
      subtitle: 'Un bouillon clair infusé à l’anis étoilé et la cannelle, garni de nouilles de riz et d’herbes.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-verte.jpg',
      prepTime: 12,
      cookTime: 20,
      difficulty: 'Moyen',
      servings: 2,
      nutrition: { kcal: 295, protein: 19, carbs: 38, fat: 7, fiber: 5 },
      tags: ['Vegan', 'Sans gluten', 'Riche en protéines'],
      flavorProfile: ['Asiatique', 'Herbacé', 'Frais'],
      ingredients: [
        { name: 'Nouilles de riz plates sèches', qty: 80, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Tofu ferme tranché', qty: 200, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Champignons shiitakés', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Pousses de soja fraîches', qty: 80, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Sauce tamari sans gluten', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Badiane et bâton de cannelle', qty: 2, unit: 'pièce', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Gingembre frais tranché', qty: 15, unit: 'g', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Basilic thaï et menthe fraîche', qty: 1, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites torréfier à sec la badiane, la cannelle et le gingembre 2 minutes dans une grande casserole.',
        'Versez 850 ml d’eau, ajoutez les shiitakés et le tamari, puis laissez infuser à frémissement 15 minutes.',
        'Pendant ce temps, réhydratez les nouilles de riz selon le paquet et faites saisir les tranches de tofu à sec dans une poêle chaude.',
        'Filtrez le bouillon brûlant sur les nouilles, ajoutez tofu, shiitakés, pousses de soja et herbes fraîches.'
      ],
      tip: 'Un grand bol de bouillon aromatique hydrate et crée un fort volume gastrique pour moins de 300 kcal.'
    },
    {
      id: 'veloute-poireaux-panais-cottage-cheese',
      title: 'Velouté doux de poireaux, panais & cottage cheese',
      subtitle: 'La douceur hivernale du panais associée au fondant protéiné du cottage cheese.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-veloute.jpg',
      prepTime: 10,
      cookTime: 22,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 235, protein: 14, carbs: 26, fat: 7, fiber: 7 },
      tags: ['Sans gluten', 'Satiété +', 'Batch cooking'],
      flavorProfile: ['Réconfortant', 'Gourmand', 'Herbacé'],
      ingredients: [
        { name: 'Blancs de poireaux émincés', qty: 260, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Panais pelés en dés', qty: 220, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Cottage cheese nature', qty: 140, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Bouillon de légumes', qty: 600, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Huile de colza', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Noix de muscade râpée', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Ciboulette fraîche ciselée', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites fondre les poireaux 4 minutes dans une casserole avec l’huile de colza sans les colorer.',
        'Ajoutez les dés de panais et le bouillon, puis faites mijoter 18 minutes jusqu’à ce que le panais soit bien tendre.',
        'Mixez finement avec 100 g de cottage cheese et la pincée de muscade.',
        'Servez chaud avec une cuillerée du cottage cheese restant et la ciboulette fraîche.'
      ],
      tip: 'Le cottage cheese mixé donne un velouté ultra-onctueux tout en boostant la teneur en caséine rassasiante.'
    },
    {
      id: 'soupe-froide-concombre-avocat-yaourt-menthe',
      title: 'Soupe froide concombre, avocat, skyr & menthe',
      subtitle: 'Une pause glacée soyeuse et rafraîchissante, prête en 8 minutes sans cuisson.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-verte.jpg',
      prepTime: 8,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 215, protein: 12, carbs: 14, fat: 12, fiber: 6 },
      tags: ['Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Frais', 'Herbacé', 'Gourmand'],
      ingredients: [
        { name: 'Concombre pelé et épépiné', qty: 350, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Avocat mûr', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Skyr nature 0 %', qty: 180, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Jus de citron jaune', qty: 2, unit: 'c. à soupe', aisle: 'Fruits & Légumes' },
        { name: 'Feuilles de menthe fraîche', qty: 15, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Eau bien fraîche', qty: 120, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Piment d’Espelette', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Coupez grossièrement le concombre et récupérez la chair de l’avocat dans le bol d’un blender.',
        'Ajoutez le skyr, le jus de citron, les feuilles de menthe et l’eau bien fraîche.',
        'Mixez à pleine puissance 1 minute jusqu’à obtenir une crème glacée parfaitement homogène.',
        'Salez légèrement, saupoudrez de piment d’Espelette et dégustez bien frais.'
      ],
      tip: 'Les bons acides gras de l’avocat associés aux protéines du skyr évitent tout coup de fatigue l’après-midi.'
    },
    {
      id: 'veloute-champignons-forestiers-tofu-soyeux',
      title: 'Velouté forestier aux champignons bruns & tofu soyeux',
      subtitle: 'Toute l’intensité boisée des sous-bois dans une crème 100 % végétale légère.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-veloute.jpg',
      prepTime: 10,
      cookTime: 16,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 210, protein: 14, carbs: 16, fat: 9, fiber: 6 },
      tags: ['Vegan', 'Sans gluten', 'IG bas'],
      flavorProfile: ['Réconfortant', 'Salé', 'Gourmand'],
      ingredients: [
        { name: 'Champignons bruns et pleurotes', qty: 400, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Tofu soyeux', qty: 180, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Échalotes ciselées', qty: 2, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Ail haché', qty: 1, unit: 'gousse', aisle: 'Fruits & Légumes' },
        { name: 'Bouillon de légumes', qty: 450, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' },
        { name: 'Persil plat ciselé', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites revenir les échalotes, l’ail et les champignons émincés 8 minutes à feu vif dans l’huile d’olive pour bien évaporer leur eau.',
        'Réservez quelques lamelles dorées pour le dressage, puis versez le bouillon et laissez frémir 8 minutes.',
        'Mixez longuement avec le tofu soyeux pour obtenir une texture veloutée digne d’une crème entière.',
        'Dressez avec les lamelles réservées, du poivre concassé et le persil frais.'
      ],
      tip: 'Le tofu soyeux remplace la crème liquide avec 4 fois moins de calories et un bel apport en protéines végétales.'
    },
    {
      id: 'soupe-mexicaine-haricots-noirs-citron-vert',
      title: 'Soupe mexicaine aux haricots noirs & citron vert',
      subtitle: 'Un bol généreux, fumé au paprika et réveillé par la fraîcheur du citron vert.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-veloute.jpg',
      prepTime: 10,
      cookTime: 18,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 295, protein: 16, carbs: 42, fat: 6, fiber: 13 },
      tags: ['Vegan', 'Sans gluten', 'Satiété +', 'Batch cooking'],
      flavorProfile: ['Épicé', 'Réconfortant', 'Frais'],
      ingredients: [
        { name: 'Haricots noirs cuits rincés', qty: 260, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Maïs doux égoutté', qty: 80, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Poivron rouge en dés', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Tomates concassées', qty: 200, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Oignon rouge émincé', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Cumin et paprika fumé', qty: 2, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Jus de citron vert', qty: 2, unit: 'c. à soupe', aisle: 'Fruits & Légumes' },
        { name: 'Coriandre fraîche', qty: 1, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites revenir l’oignon et le poivron rouge 5 minutes avec un fond d’eau et les épices.',
        'Ajoutez les tomates concassées, les haricots noirs, le maïs et 450 ml d’eau, puis laissez mijoter 12 minutes.',
        'Mixez rapidement un tiers de la soupe au mixeur plongeant pour l’épaissir tout en gardant des grains entiers.',
        'Hors du feu, arrosez de jus de citron vert et parsemez de coriandre fraîche.'
      ],
      tip: 'Les haricots noirs sont parmi les légumineuses les plus riches en fibres solubles, parfaites pour stabiliser la glycémie.'
    },
    {
      id: 'veloute-asperges-vertes-graines-chanvre',
      title: 'Velouté printanier d’asperges vertes & graines de chanvre',
      subtitle: 'Une crème végétale délicate enrichie en oméga-3 et protéines complètes de chanvre.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-verte.jpg',
      prepTime: 10,
      cookTime: 15,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 220, protein: 12, carbs: 18, fat: 10, fiber: 7 },
      tags: ['Vegan', 'Sans gluten', 'Express', 'IG bas'],
      flavorProfile: ['Frais', 'Herbacé', 'Réconfortant'],
      ingredients: [
        { name: 'Asperges vertes parées', qty: 400, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Petits pois surgelés', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Échalote émincée', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Graines de chanvre décortiquées', qty: 30, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Bouillon de légumes', qty: 500, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Zeste et jus de citron', qty: 1, unit: 'c. à soupe', aisle: 'Fruits & Légumes' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Coupez les pointes d’asperges pour les garder entières et tronçonnez les tiges.',
        'Faites suer l’échalote 2 minutes dans l’huile d’olive, ajoutez les tiges d’asperges, les petits pois et le bouillon, puis cuisez 10 minutes.',
        'Blanchissez les pointes d’asperges 3 minutes dans le bouillon, retirez-les, puis mixez le velouté avec les deux tiers des graines de chanvre.',
        'Ajoutez le jus de citron, disposez les pointes croquantes et saupoudrez du reste de chanvre.'
      ],
      tip: 'Les graines de chanvre apportent des protéines complètes et un léger goût de noisette sans alourdir le bol.'
    },
    {
      id: 'soupe-pistou-legumes-ete-haricots-rouges',
      title: 'Soupe au pistou légère aux légumes d’été & haricots rouges',
      subtitle: 'Un grand classique provençal gorgé de légumes croquants et d’un pistou vif au basilic.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-verte.jpg',
      prepTime: 15,
      cookTime: 20,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 275, protein: 14, carbs: 35, fat: 8, fiber: 11 },
      tags: ['Vegan', 'Sans gluten', 'Satiété +', 'Batch cooking'],
      flavorProfile: ['Méditerranéen', 'Herbacé', 'Frais'],
      ingredients: [
        { name: 'Courgette en petits dés', qty: 160, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Haricots verts coupés', qty: 120, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Carotte en brunoise', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Haricots rouges cuits rincés', qty: 180, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Tomate fraîche concassée', qty: 1, unit: 'pièce', aisle: 'Fruits & Légumes' },
        { name: 'Basilic frais', qty: 1, unit: 'bouquet', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Ail', qty: 1, unit: 'gousse', aisle: 'Fruits & Légumes' },
        { name: 'Huile d’olive vierge', qty: 1, unit: 'c. à soupe', aisle: 'Épicerie & Céréales' }
      ],
      steps: [
        'Portez 650 ml d’eau salée à ébullition avec les dés de carotte et les haricots verts pendant 10 minutes.',
        'Ajoutez les courgettes, la tomate et les haricots rouges, puis laissez frémir encore 10 minutes.',
        'Mixez le basilic frais, la gousse d’ail, l’huile d’olive et 2 cuillères à soupe de bouillon pour obtenir un pistou léger.',
        'Servez la soupe bien chaude et déposez une généreuse cuillerée de pistou au centre de chaque assiette.'
      ],
      tip: 'Diluer le pistou avec un peu de bouillon divise par trois la quantité d’huile nécessaire sans rien perdre en parfum.'
    },
    {
      id: 'veloute-patate-douce-lentilles-corail-coco',
      title: 'Velouté de patate douce, lentilles corail & coco léger',
      subtitle: 'Un nuage doré aux épices douces qui cale durablement sans pic glycémique.',
      category: 'soupes-veloutes',
      image: './assets/images/soupe-veloute.jpg',
      prepTime: 10,
      cookTime: 20,
      difficulty: 'Facile',
      servings: 2,
      nutrition: { kcal: 315, protein: 15, carbs: 44, fat: 8, fiber: 10 },
      tags: ['Vegan', 'Sans gluten', 'Satiété +', 'Batch cooking'],
      flavorProfile: ['Réconfortant', 'Épicé', 'Gourmand'],
      ingredients: [
        { name: 'Patate douce pelée en dés', qty: 240, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Lentilles corail sèches rincées', qty: 80, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Carotte en rondelles', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Lait de coco allégé', qty: 120, unit: 'ml', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Bouillon de légumes', qty: 550, unit: 'ml', aisle: 'Épicerie & Céréales' },
        { name: 'Curry doux en poudre', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Graines de sésame doré', qty: 1, unit: 'c. à café', aisle: 'Graines & Oléagineux' }
      ],
      steps: [
        'Mettez la patate douce, la carotte, les lentilles corail, le curry et le bouillon dans une grande casserole.',
        'Portez à ébullition puis laissez mijoter 18 minutes à couvert jusqu’à ce que tout fonde.',
        'Ajoutez le lait de coco allégé et mixez longuement jusqu’à obtenir une crème soyeuse.',
        'Servez bien chaud parsemé de graines de sésame doré et d’un tour de moulin à poivre.'
      ],
      tip: 'Les lentilles corail abaissent l’index glycémique de la patate douce tout en rendant ce velouté complet en protéines.'
    },

    // ========================
    // WRAPS & TARTINES (12)
    // ========================
    {
      id: 'wrap-asiatique-tofu-croustillant-sesame',
      title: 'Wrap asiatique au tofu croustillant & sauce yaourt-sésame',
      subtitle: 'Du croquant, du frais et du tofu laqué roulés dans une galette complète prête à emporter.',
      category: 'wraps-tartines',
      image: './assets/images/wrap-tartine.jpg',
      prepTime: 12,
      cookTime: 8,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 385, protein: 24, carbs: 40, fat: 13, fiber: 8 },
      tags: ['Riche en protéines', 'Satiété +'],
      flavorProfile: ['Asiatique', 'Frais', 'Salé'],
      ingredients: [
        { name: 'Tortilla de blé complet', qty: 1, unit: 'pièce', aisle: 'Épicerie & Céréales' },
        { name: 'Tofu ferme en bâtonnets', qty: 120, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Carotte râpée', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Chou rouge émincé finement', qty: 50, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Yaourt grec 0 %', qty: 2, unit: 'c. à soupe', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Sauce soja réduite en sel', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Huile de sésame grillé', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Coriandre fraîche', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites dorer les bâtonnets de tofu 7 minutes à la poêle bien chaude, puis déglacez avec la sauce soja hors du feu.',
        'Mélangez le yaourt grec avec l’huile de sésame grillé et quelques gouttes d’eau pour obtenir une sauce nappante.',
        'Étalez la sauce au centre de la tortilla, ajoutez la carotte, le chou rouge, le tofu doré et la coriandre.',
        'Repliez les bords, roulez fermement et coupez en biais avant de déguster.'
      ],
      tip: 'Remplacer la mayonnaise au sésame par du yaourt grec 0 % économise environ 140 kcal tout en ajoutant des protéines.'
    },
    {
      id: 'tartine-chevre-frais-betterave-rotie-noix',
      title: 'Tartine de seigle au chèvre frais, betterave rôtie & noix',
      subtitle: 'L’équilibre sucré-salé chic et coloré sur pain de seigle complet à index glycémique bas.',
      category: 'wraps-tartines',
      image: './assets/images/petit-dej-toast.jpg',
      prepTime: 8,
      cookTime: 3,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 345, protein: 15, carbs: 36, fat: 15, fiber: 8 },
      tags: ['Express', 'IG bas', 'Satiété +'],
      flavorProfile: ['Frais', 'Gourmand', 'Salé'],
      ingredients: [
        { name: 'Pain de seigle complet', qty: 70, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Fromage de chèvre frais', qty: 60, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Betterave cuite en fines lamelles', qty: 100, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Roquette fraîche', qty: 30, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Cerneaux de noix concassés', qty: 15, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Vinaigre balsamique', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites toaster les tranches de pain de seigle jusqu’à ce qu’elles soient bien croustillantes.',
        'Tartinez généreusement de chèvre frais poivré, puis déposez une belle poignée de roquette.',
        'Disposez harmonieusement les lamelles de betterave, parsemez de noix concassées et arrosez d’un filet de vinaigre balsamique.'
      ],
      tip: 'Le pain de seigle complet et la betterave apportent des fibres prébiotiques qui limitent les envies de sucre.'
    },
    {
      id: 'pita-complete-aubergines-grillees-tzatziki',
      title: 'Pita complète aux aubergines grillées, pois chiches & tzatziki',
      subtitle: 'Un sandwich chaud-froid aux parfums de Grèce, généreux et parfaitement équilibré.',
      category: 'wraps-tartines',
      image: './assets/images/wrap-tartine.jpg',
      prepTime: 10,
      cookTime: 12,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 390, protein: 18, carbs: 50, fat: 12, fiber: 11 },
      tags: ['Satiété +', 'IG bas'],
      flavorProfile: ['Méditerranéen', 'Frais', 'Gourmand'],
      ingredients: [
        { name: 'Pain pita complet', qty: 1, unit: 'pièce', aisle: 'Épicerie & Céréales' },
        { name: 'Aubergine en petits dés', qty: 150, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Pois chiches cuits rincés', qty: 80, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Yaourt grec 0 %', qty: 60, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Concombre râpé et essoré', qty: 50, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Origan séché et aneth frais', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites griller les dés d’aubergine et les pois chiches 10 minutes à la poêle avec l’huile d’olive et l’origan jusqu’à belle coloration.',
        'Préparez le tzatziki express en mêlant yaourt grec, concombre bien essoré, aneth et une pincée de sel.',
        'Réchauffez la pita complète 2 minutes au grille-pain puis ouvrez-la en poche.',
        'Garnissez de tzatziki frais puis du mélange chaud aubergines-pois chiches.'
      ],
      tip: 'Bien essorer le concombre évite de détremper la pita et concentre la fraîcheur du tzatziki.'
    },
    {
      id: 'rouleaux-printemps-tofu-mangue-menthe',
      title: 'Rouleaux de printemps frais au tofu mariné, mangue & menthe',
      subtitle: 'Des rouleaux translucides, croquants et fruités, ultra-légers pour un déjeuner lumineux.',
      category: 'wraps-tartines',
      image: './assets/images/wrap-tartine.jpg',
      prepTime: 15,
      cookTime: 5,
      difficulty: 'Moyen',
      servings: 1,
      nutrition: { kcal: 325, protein: 18, carbs: 44, fat: 8, fiber: 7 },
      tags: ['Vegan', 'Sans gluten', 'IG bas'],
      flavorProfile: ['Asiatique', 'Frais', 'Herbacé'],
      ingredients: [
        { name: 'Galettes de riz', qty: 3, unit: 'pièce', aisle: 'Épicerie & Céréales' },
        { name: 'Vermicelles de riz secs', qty: 25, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Tofu ferme en lanières', qty: 110, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Mangue mûre en bâtonnets', qty: 70, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Concombre en bâtonnets', qty: 70, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Feuilles de menthe et coriandre', qty: 12, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Sauce tamari sans gluten', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Jus de citron vert', qty: 1, unit: 'c. à soupe', aisle: 'Fruits & Légumes' }
      ],
      steps: [
        'Réhydratez les vermicelles de riz 4 minutes dans l’eau bouillante puis rincez-les à l’eau froide.',
        'Faites revenir les lanières de tofu 4 minutes à sec avec la moitié du tamari.',
        'Humidifiez chaque galette de riz 10 secondes dans l’eau tiède, garnissez de vermicelles, tofu, mangue, concombre et herbes, puis roulez bien serré.',
        'Servez avec une sauce légère mêlant le reste de tamari, le citron vert et un trait d’eau.'
      ],
      tip: 'Les feuilles de riz apportent moins de 110 kcal pour trois rouleaux, laissant toute la place aux crudités et au tofu.'
    },
    {
      id: 'galette-sarrasin-poireaux-fondants-chevre-noix',
      title: 'Galette de sarrasin aux poireaux fondants, chèvre & noix',
      subtitle: 'La crêperie bretonne en version minceur, croustillante sur les bords et fondante au cœur.',
      category: 'wraps-tartines',
      image: './assets/images/galette-tartine.jpg',
      prepTime: 8,
      cookTime: 14,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 375, protein: 18, carbs: 38, fat: 16, fiber: 8 },
      tags: ['Sans gluten', 'Satiété +'],
      flavorProfile: ['Réconfortant', 'Gourmand', 'Salé'],
      ingredients: [
        { name: 'Galette 100 % blé noir', qty: 1, unit: 'pièce', aisle: 'Épicerie & Céréales' },
        { name: 'Blanc de poireau finement émincé', qty: 150, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Fromage de chèvre frais', qty: 50, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Œuf frais', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Cerneaux de noix concassés', qty: 12, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Thym frais', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites étuver le poireau émincé 10 minutes à couvert avec l’huile d’olive, le thym et 2 cuillères à soupe d’eau.',
        'Posez la galette de sarrasin dans une grande poêle chaude, cassez l’œuf au centre et étalez le blanc.',
        'Répartissez la fondue de poireaux et le chèvre émietté autour du jaune.',
        'Repliez les quatre côtés dès que le blanc est pris, parsemez de noix et servez aussitôt.'
      ],
      tip: 'Naturellement sans gluten, le sarrasin contient de la rutine et des fibres qui rassasient mieux que la farine blanche.'
    },
    {
      id: 'club-sandwich-leger-oeuf-mimosa-skyr',
      title: 'Club sandwich complet à l’œuf mimosa au skyr & crudités',
      subtitle: 'Toute la gourmandise d’un œuf mimosa sans mayonnaise, entre deux tranches complètes grillées.',
      category: 'wraps-tartines',
      image: './assets/images/petit-dej-toast.jpg',
      prepTime: 10,
      cookTime: 10,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 365, protein: 24, carbs: 38, fat: 12, fiber: 8 },
      tags: ['Riche en protéines', 'Satiété +'],
      flavorProfile: ['Frais', 'Gourmand', 'Salé'],
      ingredients: [
        { name: 'Pain complet tranché', qty: 2, unit: 'pièce', aisle: 'Épicerie & Céréales' },
        { name: 'Œufs frais', qty: 2, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Skyr nature 0 %', qty: 2, unit: 'c. à soupe', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Moutarde douce', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Tomate en rondelles', qty: 70, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Feuilles de laitue croquante', qty: 3, unit: 'feuille', aisle: 'Fruits & Légumes' },
        { name: 'Ciboulette ciselée', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites cuire les œufs 9 minutes dans l’eau bouillante, refroidissez-les puis écalez-les.',
        'Écrasez les œufs durs à la fourchette avec le skyr, la moutarde, la ciboulette, sel et poivre.',
        'Toastez légèrement les tranches de pain complet, garnissez de laitue, de rondelles de tomate et de la crème d’œuf mimosa.',
        'Refermez, pressez délicatement et tranchez en deux triangles nets.'
      ],
      tip: 'Avec 24 g de protéines pour 365 kcal, ce club sandwich soutient la masse musculaire pendant une perte de poids.'
    },
    {
      id: 'wrap-mexicain-haricots-rouges-avocat-mais',
      title: 'Wrap mexicain aux haricots rouges, avocat, maïs & coriandre',
      subtitle: 'Un burrito frais et coloré, 100 % végétal et ultra-riche en fibres rassasiantes.',
      category: 'wraps-tartines',
      image: './assets/images/wrap-tartine.jpg',
      prepTime: 10,
      cookTime: 0,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 395, protein: 16, carbs: 48, fat: 15, fiber: 12 },
      tags: ['Vegan', 'Express', 'Satiété +'],
      flavorProfile: ['Épicé', 'Frais', 'Gourmand'],
      ingredients: [
        { name: 'Tortilla complète', qty: 1, unit: 'pièce', aisle: 'Épicerie & Céréales' },
        { name: 'Haricots rouges cuits rincés', qty: 110, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Avocat mûr', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Maïs doux égoutté', qty: 40, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Tomates cerises coupées en dés', qty: 70, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Jus de citron vert', qty: 1, unit: 'c. à soupe', aisle: 'Fruits & Légumes' },
        { name: 'Cumin en poudre et piment doux', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Coriandre fraîche ciselée', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Écrasez grossièrement l’avocat à la fourchette avec le jus de citron vert et une pincée de sel.',
        'Mélangez les haricots rouges, le maïs, les tomates cerises, le cumin et la coriandre.',
        'Tartinez le guacamole express sur la tortilla, ajoutez la garniture bien égouttée et roulez en burrito bien serré.'
      ],
      tip: 'Ce wrap délivre 12 g de fibres en une seule portion, soit près de 40 % des besoins journaliers.'
    },
    {
      id: 'tartine-ricotta-courgettes-grillees-citron',
      title: 'Tartine au levain, ricotta fouettée, courgettes & citron',
      subtitle: 'Un nuage de ricotta citronnée surmonté de rubans de courgettes grillées à la menthe.',
      category: 'wraps-tartines',
      image: './assets/images/petit-dej-toast.jpg',
      prepTime: 8,
      cookTime: 6,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 320, protein: 15, carbs: 34, fat: 13, fiber: 6 },
      tags: ['Express', 'IG bas'],
      flavorProfile: ['Méditerranéen', 'Frais', 'Herbacé'],
      ingredients: [
        { name: 'Pain complet au levain', qty: 65, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Ricotta fraîche', qty: 90, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Courgette en fines lamelles', qty: 130, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Zeste et jus de citron bio', qty: 1, unit: 'c. à café', aisle: 'Fruits & Légumes' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Pignons de pin ou graines de tournesol', qty: 1, unit: 'c. à café', aisle: 'Graines & Oléagineux' },
        { name: 'Feuilles de menthe fraîche', qty: 6, unit: 'feuille', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites griller les lamelles de courgette 5 minutes dans une poêle-gril badigeonnée d’huile d’olive.',
        'Fouettez la ricotta avec le zeste et le jus de citron, sel et poivre noir.',
        'Étalez la ricotta sur le pain au levain toasté, disposez les courgettes tièdes, la menthe ciselée et les graines torréfiées.'
      ],
      tip: 'La fermentation au levain améliore la digestibilité du pain et abaisse sa réponse glycémique.'
    },
    {
      id: 'panini-complet-mozzarella-tomates-pesto',
      title: 'Panini complet grillé mozzarella légère, tomates & pesto',
      subtitle: 'Croustillant dehors, filant dedans : le plaisir bistrot allégé en 10 minutes chrono.',
      category: 'wraps-tartines',
      image: './assets/images/wrap-tartine.jpg',
      prepTime: 6,
      cookTime: 6,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 380, protein: 21, carbs: 40, fat: 14, fiber: 7 },
      tags: ['Riche en protéines', 'Express'],
      flavorProfile: ['Méditerranéen', 'Gourmand', 'Herbacé'],
      ingredients: [
        { name: 'Petit pain ciabatta complet', qty: 75, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Mozzarella allégée égouttée', qty: 75, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Tomate cœur de bœuf en tranches', qty: 90, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Roquette fraîche', qty: 25, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Pesto de basilic léger', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Origan séché', qty: 1, unit: 'pincée', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Ouvrez le pain complet en deux dans la longueur et tartinez l’intérieur d’une fine couche de pesto.',
        'Garnissez de tranches de tomate, de mozzarella coupée finement et d’une pincée d’origan.',
        'Faites griller 5 minutes dans un appareil à panini ou sous un poids dans une poêle chaude jusqu’à ce que le fromage fonde.',
        'Glissez la roquette fraîche à l’intérieur juste avant de déguster.'
      ],
      tip: 'La mozzarella allégée fond tout aussi bien que la version classique tout en réduisant les graisses saturées de moitié.'
    },
    {
      id: 'lettuce-wraps-tofu-epice-cacahuetes',
      title: 'Lettuce wraps croquants au tofu épicé & cacahuètes',
      subtitle: 'Des barquettes de laitue ultra-légères garnies de tofu parfumé au gingembre et piment doux.',
      category: 'wraps-tartines',
      image: './assets/images/wrap-tartine.jpg',
      prepTime: 10,
      cookTime: 8,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 310, protein: 23, carbs: 18, fat: 16, fiber: 6 },
      tags: ['Vegan', 'Sans gluten', 'Riche en protéines', 'IG bas'],
      flavorProfile: ['Asiatique', 'Épicé', 'Frais'],
      ingredients: [
        { name: 'Grandes feuilles de laitue sucrine ou romaine', qty: 6, unit: 'feuille', aisle: 'Fruits & Légumes' },
        { name: 'Tofu ferme émietté', qty: 140, unit: 'g', aisle: 'Protéines végétales & Œufs' },
        { name: 'Carotte en tout petits dés', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Champignons de Paris hachés', qty: 70, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Cacahuètes grillées non salées concassées', qty: 15, unit: 'g', aisle: 'Graines & Oléagineux' },
        { name: 'Sauce tamari sans gluten', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Gingembre frais râpé et piment doux', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' },
        { name: 'Ciboule émincée', qty: 1, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites sauter le tofu émietté, les dés de carotte et les champignons 7 minutes à feu vif avec le gingembre et le piment.',
        'Déglacez avec la sauce tamari et poursuivez la cuisson 1 minute jusqu’à obtenir une garniture bien dorée.',
        'Garnissez chaque feuille de laitue lavée et essorée avec la poêlée chaude, la ciboule et les cacahuètes concassées.',
        'Dégustez aussitôt avec les doigts pour profiter du contraste chaud-froid.'
      ],
      tip: 'Remplacer la galette de blé par des feuilles de sucrine offre un dîner très pauvre en glucides et ultra-protéiné.'
    },
    {
      id: 'tartine-champignons-ail-persil-oeuf-poche',
      title: 'Tartine campagnarde aux champignons à l’ail & œuf poché',
      subtitle: 'Des champignons dorés en persillade couronnés d’un œuf poché au jaune coulant.',
      category: 'wraps-tartines',
      image: './assets/images/galette-tartine.jpg',
      prepTime: 8,
      cookTime: 10,
      difficulty: 'Moyen',
      servings: 1,
      nutrition: { kcal: 355, protein: 19, carbs: 36, fat: 14, fiber: 7 },
      tags: ['Riche en protéines', 'Satiété +'],
      flavorProfile: ['Réconfortant', 'Gourmand', 'Herbacé'],
      ingredients: [
        { name: 'Pain de campagne complet', qty: 70, unit: 'g', aisle: 'Épicerie & Céréales' },
        { name: 'Champignons bruns émincés', qty: 160, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Œuf frais', qty: 1, unit: 'pièce', aisle: 'Protéines végétales & Œufs' },
        { name: 'Fromage frais nature léger', qty: 40, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Ail haché', qty: 1, unit: 'gousse', aisle: 'Fruits & Légumes' },
        { name: 'Huile d’olive', qty: 1, unit: 'c. à café', aisle: 'Épicerie & Céréales' },
        { name: 'Persil plat ciselé', qty: 2, unit: 'c. à soupe', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Faites saisir les champignons à feu vif 6 minutes dans l’huile d’olive, puis ajoutez l’ail et le persil en fin de cuisson.',
        'Pochez l’œuf 3 minutes dans une casserole d’eau frémissante légèrement vinaigrée, puis égouttez-le sur papier absorbant.',
        'Faites griller le pain complet et tartinez-le de fromage frais légèrement poivré.',
        'Empilez les champignons chauds, déposez l’œuf poché au sommet et servez immédiatement.'
      ],
      tip: 'Le jaune coulant de l’œuf poché joue le rôle de sauce onctueuse naturelle sans aucun ajout de beurre.'
    },
    {
      id: 'quesadilla-patate-douce-epinards-feta',
      title: 'Quesadilla dorée à la patate douce, épinards & feta',
      subtitle: 'Une galette toastée irrésistible mariant purée de patate douce épicée et feta salée.',
      category: 'wraps-tartines',
      image: './assets/images/wrap-tartine.jpg',
      prepTime: 10,
      cookTime: 12,
      difficulty: 'Facile',
      servings: 1,
      nutrition: { kcal: 405, protein: 18, carbs: 48, fat: 15, fiber: 9 },
      tags: ['Satiété +', 'IG bas'],
      flavorProfile: ['Gourmand', 'Réconfortant', 'Salé'],
      ingredients: [
        { name: 'Tortilla complète', qty: 1, unit: 'pièce', aisle: 'Épicerie & Céréales' },
        { name: 'Patate douce cuite vapeur', qty: 110, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Jeunes pousses d’épinards', qty: 60, unit: 'g', aisle: 'Fruits & Légumes' },
        { name: 'Feta émiettée', qty: 45, unit: 'g', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Yaourt grec 0 %', qty: 2, unit: 'c. à soupe', aisle: 'Produits laitiers & Alternatives' },
        { name: 'Paprika fumé et cumin', qty: 1, unit: 'c. à café', aisle: 'Épices, Herbes & Condiments' }
      ],
      steps: [
        'Écrasez la patate douce cuite à la fourchette avec le paprika fumé, le cumin et une pincée de poivre.',
        'Étalez cette purée sur une moitié de la tortilla complète, ajoutez les pousses d’épinards et la feta émiettée.',
        'Repliez la tortilla en demi-lune et faites-la dorer à sec 3 minutes de chaque côté dans une poêle chaude.',
        'Découpez en trois parts triangulaires et servez avec le yaourt grec en sauce fraîche.'
      ],
      tip: 'La purée de patate douce sert de liant fondant dans la quesadilla, ce qui évite de surcharger en fromage râpé.'
    }
  ]);
})();
