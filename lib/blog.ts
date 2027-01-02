/**
 * Blog — métadonnées des articles (sans le contenu).
 * Ce fichier est importable côté client (landing) : le corps des articles vit dans
 * `content/blog/`, chargé uniquement par la page article.
 */

export { absoluteUrl } from '@/lib/site-url'

export type CategorieArticle = 'Actualités' | 'Terroir' | 'Conseils' | 'Professionnels'

/**
 * Produit présenté en vitrine à la fin de l'article (components/blog/VitrineProduit) :
 * les coffrets de Belles Comtoises (particuliers) ou les gammes pros.
 */
export type ProduitVitrine = 'belles-comtoises' | 'gammes-pro'

export interface ArticleImage {
  src: string
  alt: string
  width: number
  height: number
  /** Cadrage CSS (object-position) quand l'image est recadrée dans une carte */
  cadrage?: string
}

export interface ArticleMeta {
  slug: string
  /** Titre affiché (H1) */
  titre: string
  /** Balise <title> : 60 caractères max, suffixée par « – Cédric Brun » via le template */
  titreSeo: string
  /** Meta description : 150-160 caractères */
  description: string
  /** Résumé affiché sur les cartes */
  extrait: string
  categorie: CategorieArticle
  /** Dates ISO (AAAA-MM-JJ) */
  datePublication: string
  dateMiseAJour?: string
  image: ArticleImage
  /** Image de partage 1200 × 630 (sinon l'image de couverture) */
  ogImage?: string
  tempsLectureMin: number
  motsCles: string[]
  /** Articles liés, par slug */
  liens?: string[]
  /** Vitrine de fin d'article ; par défaut, les gammes pros pour la rubrique Professionnels, les Belles Comtoises sinon */
  produit?: ProduitVitrine
  /** Événement annoncé par l'article (données structurées schema.org/Event) */
  evenement?: {
    nom: string
    /** Date ISO (AAAA-MM-JJ) */
    date: string
    lieu: string
    ville: string
    codePostal: string
  }
}

export const AUTEUR = {
  nom: 'Mélanie et Cédric Brun',
  role: 'Maître Artisan Pâtissier Chocolatier à Charquemont (Doubs)',
} as const

/** Nom de la maison, identique à l'og:siteName du layout racine */
export const SITE_NAME = 'Cédric Brun – Maître Artisan Pâtissier Chocolatier'

const ARTICLES: ArticleMeta[] = [
  {
    slug: 'cadeau-fete-des-grands-meres-chocolat',
    titre: 'Cadeau fête des grands-mères : idées selon l’âge des petits-enfants, gourmandises et erreurs à éviter',
    titreSeo: 'Cadeau fête des grands-mères : idées gourmandes',
    description:
      'Quel cadeau offrir à sa grand-mère pour sa fête ? Idées selon l’âge des petits-enfants, gourmandise à son goût, livraison chez elle et cadeaux à éviter.',
    extrait:
      'Un moment avec elle, une attention des petits-enfants et un petit plaisir à son goût : les idées de cadeau pour la fête des grands-mères, de l’empreinte de main au coffret livré chez elle, comment choisir une gourmandise qui lui ressemble et les cadeaux qui tombent à plat.',
    categorie: 'Conseils',
    datePublication: '2027-01-02',
    image: {
      src: '/images/comtoises/coffret-6-ouvert.jpg',
      alt: 'Réglette de six Belles Comtoises ouverte sur l’herbe : six petites vaches couchées en chocolat noir, au lait, blanc et caramel dans l’étui blanc, couvercle à taches brunes posé en travers',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 5,
    motsCles: ['cadeau fête des grands-mères', 'cadeau fête des grands-mères chocolat', 'idée cadeau mamie', 'cadeau grand-mère gourmand', 'cadeau petit-enfant pour sa grand-mère'],
    liens: ['cadeau-noel-grands-parents-a-distance', 'degustation-chocolat-a-la-maison'],
  },
  {
    slug: 'chocolat-nouvel-an-voeux',
    titre: 'Cadeau de vœux en janvier : quoi offrir pour la nouvelle année, à qui, et comment rattraper un Noël manqué',
    titreSeo: 'Cadeau de vœux en janvier : idées gourmandes à offrir',
    description:
      'Quel cadeau offrir avec ses vœux en janvier ? Idées gourmandes à partager, à qui les offrir, quoi écrire sur la carte et comment rattraper un Noël manqué.',
    extrait:
      'Un cadeau léger, qui se partage et accompagne un « bonne année » : à qui offrir un cadeau de vœux en janvier (retrouvailles, visite aux aînés, reprise au bureau), quelles idées gourmandes choisir, que mettre sur la carte et comment transformer un cadeau de Noël manqué en cadeau de nouvel an.',
    categorie: 'Conseils',
    datePublication: '2026-12-27',
    image: {
      src: '/images/comtoises/coffret-carre-ferme.jpg',
      alt: 'Boîte de Belles Comtoises fermée, posée sur l’herbe : couvercle blanc à grandes taches brunes de robe montbéliarde, noué d’un lien de raphia, étiquette brune à tête de vache',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau de vœux', 'cadeau nouvel an gourmand', 'cadeau début d’année', 'cadeau bonne année', 'rattraper un cadeau de Noël oublié'],
    liens: ['cadeau-noel-derniere-minute-chocolat', 'cadeau-remerciement-gourmand'],
  },
  {
    slug: 'degustation-chocolat-a-la-maison',
    titre: 'Organiser une dégustation de chocolat chez soi : combien en prévoir, dans quel ordre et quels jeux proposer',
    titreSeo: 'Dégustation de chocolat chez soi : le guide pratique',
    description:
      'Comment organiser une dégustation de chocolat à la maison ? Nombre de chocolats, ordre de passage, étapes, fiche de notes et jeux pour une soirée entre amis.',
    extrait:
      'Quatre à six chocolats, servis du plus doux au plus intense, une fiche de notes et de l’eau plate : comment préparer une dégustation de chocolat chez soi, goûter chaque morceau en cinq temps, quelles questions se poser et quels jeux proposer, à l’aveugle ou en famille.',
    categorie: 'Conseils',
    datePublication: '2026-12-26',
    image: {
      src: '/images/comtoises/coffret-20-detail.jpg',
      alt: 'Boîte ouverte de Belles Comtoises posée sur l’herbe : trois colonnes de petites vaches couchées en chocolat, au lait à gauche, blanc et caramel en alternance au centre, noir à droite, couvercle tacheté derrière',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['organiser une dégustation de chocolat chez soi', 'dégustation de chocolat à la maison', 'soirée dégustation chocolat entre amis', 'comment déguster le chocolat', 'fiche de dégustation chocolat'],
    liens: ['difference-chocolat-noir-lait-blanc', 'praline-gianduja-difference'],
  },
  {
    slug: 'lots-tombola-kermesse-gourmands',
    titre: 'Lots de tombola et de kermesse gourmands : composer la pyramide des lots, les trouver et les présenter',
    titreSeo: 'Lots de tombola gourmands : idées pour une association',
    description:
      'Quels lots gourmands pour une tombola, une kermesse ou un loto d’association ? Gros, moyens et petits lots, idées, collecte, conservation et présentation.',
    extrait:
      'Un gros lot qui fait vendre les tickets, des lots moyens, beaucoup de petits lots : comment bâtir la pyramide des lots d’une tombola ou d’une kermesse, cinq idées gourmandes, où trouver les dons, comment garder le chocolat jusqu’au tirage et mettre le stand en valeur.',
    categorie: 'Conseils',
    datePublication: '2026-12-25',
    image: {
      src: '/images/comtoises/coffret-30-ouvert.jpg',
      alt: 'Boîte de trente Belles Comtoises ouverte posée sur l’herbe : cinq colonnes de six petites vaches couchées en chocolat au lait, caramel, blanc et noir, couvercle blanc à grandes taches brunes posé derrière',
      width: 1086,
      height: 1448,
    },
    tempsLectureMin: 6,
    motsCles: ['idée lot tombola gourmand', 'lots kermesse association', 'lot loto association', 'gros lot tombola', 'panier garni tombola'],
    liens: ['cadeau-gourmand-franche-comte', 'comment-conserver-le-chocolat'],
  },
  {
    slug: 'cadeau-franc-comtois-expatrie',
    titre: 'Cadeau pour un Franc-Comtois loin de chez lui : idées qui sentent le pays, colis à plusieurs et livraison',
    titreSeo: 'Cadeau pour un Franc-Comtois loin de chez lui',
    description:
      'Quel cadeau offrir à un Franc-Comtois parti vivre ailleurs ? Ce qui lui manque, sept idées, le colis préparé à plusieurs et ce qui se fait livrer chez lui.',
    extrait:
      'Le comté de « son » fromager, une photo de sa rue, des recettes de famille, des vaches montbéliardes en chocolat : comment faire plaisir à un Franc-Comtois qui vit loin, qui envoie quoi dans la famille, quand l’offrir et que faire s’il vit à l’étranger.',
    categorie: 'Terroir',
    datePublication: '2026-12-24',
    image: {
      src: '/images/comtoises/coffret-20-ouvert-3.jpg',
      alt: 'Boîte de 20 Belles Comtoises ouverte posée sur l’herbe : quatre colonnes de petites vaches en chocolat au lait, caramel, blanc et noir',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau Franc-Comtois loin de chez lui', 'cadeau Franc-Comtois expatrié', 'colis produits franc-comtois', 'cadeau mal du pays', 'cadeau Franche-Comté à distance'],
    liens: ['souvenir-gourmand-franche-comte', 'cadeau-gourmand-franche-comte'],
  },
  {
    slug: 'souvenir-gourmand-franche-comte',
    titre: 'Souvenir à rapporter de Franche-Comté : quoi choisir, comment le transporter et quoi se faire livrer',
    titreSeo: 'Souvenir de Franche-Comté : quoi rapporter',
    description:
      'Quel souvenir rapporter de Franche-Comté ? Comté sous vide, salaisons, bouteilles, chocolats : ce qui voyage bien en voiture ou en avion, et quoi faire livrer.',
    extrait:
      'Comté découpé sous vide, saucisse de Morteau, bouteilles du massif, vaches en chocolat : les souvenirs gourmands du Haut-Doubs classés selon leur facilité de transport, nos conseils pour la voiture et l’avion, et ce qu’il vaut mieux se faire livrer une fois rentré.',
    categorie: 'Terroir',
    datePublication: '2026-12-23',
    image: {
      src: '/images/comtoises/coffret-6-ferme.jpg',
      alt: 'Réglette de Belles Comtoises fermée posée sur l’herbe : boîte longue blanche à grandes taches brunes, nouée de raphia, avec une étiquette à tête de vache',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['souvenir Franche-Comté', 'que rapporter de Franche-Comté', 'souvenir Haut-Doubs', 'souvenir gourmand Doubs', 'transporter du comté'],
    liens: ['cadeau-gourmand-franche-comte', 'envoyer-des-chocolats-par-la-poste'],
  },
  {
    slug: 'cadeau-depart-retraite-agriculteur',
    titre: 'Cadeau de départ à la retraite pour un agriculteur : souvenirs de ferme, cadeau collectif et temps libre',
    titreSeo: 'Cadeau départ retraite agriculteur : nos idées',
    description:
      'Cadeau de départ à la retraite d’un agriculteur ou d’un éleveur : garder une trace de la ferme et du troupeau, faire un cadeau collectif, offrir le temps libre.',
    extrait:
      'Livre photo de la ferme, portrait du troupeau, cloche gravée, voyage jamais fait : quel cadeau offrir à un agriculteur ou un éleveur qui part à la retraite, comment marquer la transmission sans tristesse, qui offre quoi et quels cadeaux éviter.',
    categorie: 'Conseils',
    datePublication: '2026-12-22',
    image: {
      src: '/images/comtoises/coffret-carre-ferme.jpg',
      alt: 'Coffret de Belles Comtoises fermé sur l’herbe : boîte blanche à grandes taches brunes de robe montbéliarde, nouée d’un lien de raphia avec une étiquette à tête de vache',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau départ retraite agriculteur', 'cadeau retraite éleveur', 'cadeau retraite agricole', 'cadeau collectif retraite agriculteur', 'souvenir de ferme cadeau'],
    liens: ['idee-cadeau-agriculteur-eleveur', 'vache-montbeliarde-franche-comte'],
  },
  {
    slug: 'cadeau-anniversaire-gourmand-original',
    titre: 'Cadeau d’anniversaire gourmand original : quoi offrir selon la personne, en groupe ou à distance',
    titreSeo: 'Cadeau anniversaire gourmand original : nos idées',
    description:
      'Cadeau d’anniversaire gourmand original : quoi offrir selon les goûts de la personne, pour une fête en groupe ou à distance, et comment le faire livrer à temps.',
    extrait:
      'Fou de chocolat, amateur de salé, curieux ou nostalgique de sa région : les idées de cadeaux d’anniversaire gourmands selon la personne, les façons de les rendre originaux, le cadeau à partager au bureau ou en famille, et la livraison le bon jour quand on fête à distance.',
    categorie: 'Conseils',
    datePublication: '2026-12-21',
    image: {
      src: '/images/comtoises/coffret-20-ouvert-3.jpg',
      alt: 'Boîte de vingt Belles Comtoises ouverte sur l’herbe : quatre rangées de petites vaches couchées en chocolat, du brun foncé au caramel, au blanc et au noir',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau anniversaire gourmand original', 'idée cadeau anniversaire gourmand', 'cadeau anniversaire chocolat', 'cadeau anniversaire à distance', 'cadeau anniversaire collègue gourmand'],
    liens: ['chocolats-insolites-idees', 'envoyer-des-chocolats-par-la-poste'],
  },
  {
    slug: 'cadeau-remerciement-gourmand',
    titre: 'Cadeau de remerciement original : quoi offrir à un voisin ou un proche qui vous a rendu service',
    titreSeo: 'Cadeau de remerciement original : idées gourmandes',
    description:
      'Cadeau de remerciement original pour un voisin ou un proche qui vous a rendu service : quoi offrir selon le service, quand le remettre et que dire.',
    extrait:
      'Plantes arrosées, cartons portés, chat gardé, nuit d’hébergement : quel cadeau offrir pour dire merci sans mettre l’autre mal à l’aise, comment le proportionner au service rendu, quand le remettre et quoi écrire sur le petit mot qui l’accompagne.',
    categorie: 'Conseils',
    datePublication: '2026-12-20',
    image: {
      src: '/images/comtoises/coffret-6-ferme.jpg',
      alt: 'Réglette de six Belles Comtoises fermée sur l’herbe : étui blanc à grandes taches brunes, noué d’un lien de raphia avec une étiquette à tête de vache',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau de remerciement original', 'cadeau remerciement voisin', 'remercier un service rendu', 'petit cadeau pour dire merci', 'cadeau gourmand remerciement'],
    liens: ['cadeau-invite-repas-de-noel', 'chocolats-insolites-idees'],
  },
  {
    slug: 'cadeau-seminaire-entreprise-gourmand',
    titre: 'Cadeau gourmand pour un séminaire ou un salon : quoi distribuer, où le placer et combien en prévoir',
    titreSeo: 'Cadeau séminaire entreprise : les goodies gourmands',
    description:
      'Cadeau de séminaire d’entreprise ou goodies de salon : quelle douceur distribuer, à quel moment de l’événement, combien en prévoir et comment la conserver.',
    extrait:
      'Accueil du matin, kit du participant, pauses, stand de salon : où glisser une douceur emballée pendant un événement d’entreprise, les repères de quantités par participant, le choix entre objet publicitaire et goodies gourmand, et la logistique jusqu’au jour J.',
    categorie: 'Professionnels',
    datePublication: '2026-12-19',
    image: {
      src: '/images/galerie/poissons-emballes-carton.jpg',
      alt: 'Carton ouvert rempli de petits poissons en chocolat au lait, chacun dans son sachet transparent individuel',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau séminaire entreprise', 'goodies gourmands', 'goodies salon professionnel', 'chocolat événement entreprise', 'kit participant séminaire'],
    liens: ['cadeau-clients-fin-d-annee-chocolat-entreprise', 'mignardise-traiteur-buffet-chocolat'],
  },
  {
    slug: 'chocolat-fin-de-repas-restaurant-addition',
    titre: 'Petite attention avec l’addition au restaurant : que glisser dans le porte-addition, quand et pour qui',
    titreSeo: 'Petite attention avec l’addition au restaurant',
    description:
      'Petite attention avec l’addition au restaurant : quel chocolat glisser dans le porte-addition, à quel moment le remettre, combien en prévoir par table.',
    extrait:
      'Le dernier contact avec le client, c’est la note. Que poser avec l’addition, quel chocolat choisir pour ce moment, quand le remettre selon la façon dont on paie, combien en prévoir par table, et comment l’équipe l’intègre au service sans ralentir l’encaissement.',
    categorie: 'Professionnels',
    datePublication: '2026-12-16',
    image: {
      src: '/images/petits-beurres/presentation.jpg',
      alt: 'Un petit beurre en chocolat au lait posé à côté de son sachet individuel brun marqué « Chocolat », sur une affiche de la maison Cédric Brun',
      width: 1400,
      height: 1979,
      cadrage: 'center',
    },
    tempsLectureMin: 6,
    motsCles: ['attention addition restaurant', 'chocolat avec l’addition', 'porte-addition chocolat', 'douceur fin de repas restaurant', 'chocolat emballé restaurant'],
    liens: ['que-servir-avec-le-cafe-restaurant', 'chocolat-cafe-restaurant-hotel'],
  },
  {
    slug: 'mignardise-traiteur-buffet-chocolat',
    titre: 'Mignardises chocolat pour buffet et cocktail traiteur : où les placer, combien en prévoir, comment les servir',
    titreSeo: 'Mignardises chocolat traiteur : buffet et cocktail',
    description:
      'Mignardises chocolat pour traiteur : où placer le chocolat d’un buffet ou d’un cocktail, combien de pièces prévoir par personne et comment le faire tenir.',
    extrait:
      'Plateau de mignardises, poste café en libre-service, attention de départ : la place du chocolat dans une réception traiteur, les repères de quantités par personne, la tenue sur un buffet qui dure et la présentation du poste café.',
    categorie: 'Professionnels',
    datePublication: '2026-12-15',
    image: {
      src: '/images/orangettes/orangette-hero.jpg',
      alt: 'Deux orangettes enrobées de chocolat noir, l’une dans son sachet transparent, l’autre debout à côté, avec des quartiers d’orange et des éclats de chocolat sur une table en bois',
      width: 766,
      height: 1081,
      cadrage: 'center',
    },
    tempsLectureMin: 6,
    motsCles: ['mignardises chocolat traiteur', 'buffet cocktail chocolat', 'mignardises par personne', 'poste café traiteur', 'chocolat emballé buffet'],
    liens: ['mignardises-cafe-gourmand-restaurant', 'menu-de-fetes-restaurant-attention-clients'],
  },
  {
    slug: 'chocolat-salon-de-the-accompagnement',
    titre: 'Que servir avec le thé dans un salon de thé ? Quel chocolat pour quel thé, présentation et quantités',
    titreSeo: 'Que servir avec le thé au salon de thé ? Les accords',
    description:
      'Que servir avec le thé dans un salon de thé : quelle douceur offrir, quel chocolat pour quel thé, comment la présenter près de la théière et combien en prévoir.',
    extrait:
      'Douceur offerte, formule ou pâtisserie à la part : ce qu’on sert avec une théière, les accords entre familles de thé (noir, Earl Grey, vert, fumé, infusions) et chocolats, la présentation loin de la chaleur et le calcul des quantités par théière.',
    categorie: 'Professionnels',
    datePublication: '2026-12-14',
    image: {
      src: '/images/orangettes/orangette-the.webp',
      alt: 'Tasse en verre gravée « Feuille de Thé » remplie de thé ambré, avec devant elle une orangette enrobée de chocolat noir dans son sachet transparent',
      width: 1535,
      height: 1024,
      cadrage: 'center',
    },
    tempsLectureMin: 6,
    motsCles: ['que servir avec le thé', 'salon de thé douceur', 'accord thé chocolat', 'chocolat avec le thé', 'orangette thé'],
    liens: ['que-servir-avec-le-cafe-restaurant', 'comment-conserver-le-chocolat'],
  },
  {
    slug: 'chocolat-accueil-chambre-d-hotes',
    titre: 'Cadeau de bienvenue en chambre d’hôtes et en gîte : que mettre sur le plateau d’accueil, et combien en prévoir',
    titreSeo: 'Cadeau de bienvenue chambre d’hôtes et gîte : le guide',
    description:
      'Cadeau de bienvenue en chambre d’hôtes ou en gîte : que mettre sur le plateau d’accueil, quel chocolat choisir, combien en prévoir et comment le garder.',
    extrait:
      'Boisson chaude, eau, douceur emballée, produit de la région et mot manuscrit : le plateau d’accueil qui tient seul jusqu’à l’arrivée des voyageurs, la différence entre gîte et chambre d’hôtes, le calcul des quantités par personne et la conservation entre deux locations.',
    categorie: 'Professionnels',
    datePublication: '2026-12-13',
    image: {
      src: '/images/petits-beurres/ambiance.jpg',
      alt: 'Petits beurres en chocolat au lait empilés entre une tasse de thé en verre et une tasse de café noir, un chocolat emballé dans un sachet brun marqué « Chocolat » et des grains de café sur une nappe beige',
      width: 1400,
      height: 417,
      cadrage: 'center',
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau de bienvenue chambre d’hôtes', 'panier d’accueil gîte', 'attention d’accueil gîte', 'plateau d’accueil hébergement', 'chocolat d’accueil gîte'],
    liens: ['chocolat-oreiller-hotel-attention-client', 'comment-conserver-le-chocolat'],
  },
  {
    slug: 'petit-cadeau-chocolat-table-de-noel',
    titre: 'Petit cadeau pour chaque invité à la table de Noël : idées de cadeaux d’assiette et marque-places gourmands',
    titreSeo: 'Cadeau d’assiette Noël : petit cadeau pour chaque invité',
    description:
      'Cadeau d’assiette à Noël : huit idées de petit cadeau à poser à chaque place, faire un marque-place gourmand et répartir un coffret de chocolats entre convives.',
    extrait:
      'Chocolat au prénom de l’invité, décoration de sapin, mot écrit ou sachet de graines : les petits cadeaux à poser à chaque couvert, comment en faire un marque-place, combien de chocolats prévoir pour la tablée et à quel moment les poser.',
    categorie: 'Conseils',
    datePublication: '2026-12-12',
    image: {
      src: '/images/comtoises/vache-noir.jpg',
      alt: 'Une Belle Comtoise au chocolat noir sur fond blanc : petite vache couchée, tête tournée de trois quarts, cornes, oreilles, naseaux et taches de la robe moulés en relief',
      width: 900,
      height: 746,
    },
    tempsLectureMin: 6,
    motsCles: ['petit cadeau invité table de Noël', 'cadeau d’assiette Noël', 'marque-place gourmand', 'cadeau pour chaque convive', 'chocolat marque-place'],
    liens: ['cadeau-invite-repas-de-noel', 'cadeau-gourmand-famille-nombreuse'],
  },
  {
    slug: 'cadeau-gourmand-famille-nombreuse',
    titre: 'Cadeau à partager pour une famille nombreuse à Noël : idées, quantités et goûts de chacun',
    titreSeo: 'Cadeau à partager Noël en famille nombreuse : idées',
    description:
      'Cadeau à partager pour une famille nombreuse à Noël : sept idées pour toute la tablée, combien de chocolats prévoir, tous les goûts et le cadeau collectif.',
    extrait:
      'Grande boîte de chocolats, jeu pour tous les âges, album de l’année ou panier régional : les cadeaux qui se partagent entre générations, le calcul simple pour dimensionner une boîte selon la tablée, et comment organiser un cadeau collectif entre frères et sœurs.',
    categorie: 'Conseils',
    datePublication: '2026-12-08',
    image: {
      src: '/images/comtoises/coffret-30-ouvert.jpg',
      alt: 'Boîte de trente Belles Comtoises ouverte sur l’herbe : cinq colonnes de six petites vaches en chocolat au lait, caramel, blanc et noir, couvercle blanc à grandes taches brun-roux posé derrière',
      width: 1086,
      height: 1448,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau à partager Noël famille', 'cadeau famille nombreuse', 'cadeau pour toute la famille', 'combien de chocolats prévoir', 'cadeau collectif Noël'],
    liens: ['difference-chocolat-noir-lait-blanc', 'comment-conserver-le-chocolat'],
  },
  {
    slug: 'cadeau-beaux-parents-noel',
    titre: 'Cadeau de Noël pour ses beaux-parents : idées qui plaisent, premier Noël et cadeaux à éviter',
    titreSeo: 'Cadeau Noël beaux-parents : idées sans faux pas',
    description:
      'Cadeau de Noël pour ses beaux-parents : huit idées pour le couple, comment choisir la première fois, un cadeau commun ou deux, et les erreurs à éviter.',
    extrait:
      'Gourmandise d’artisan, produit de votre région, sortie à deux ou album photo : les cadeaux qui font plaisir à des beaux-parents, les questions à poser à votre conjoint avant un premier Noël, et ce qu’il vaut mieux ne pas offrir.',
    categorie: 'Conseils',
    datePublication: '2026-12-07',
    image: {
      src: '/images/comtoises/coffret-20-detail.jpg',
      alt: 'Boîte de Belles Comtoises ouverte sur l’herbe : trois colonnes de petites vaches en chocolat au lait, blanc, caramel et noir, couvercle blanc à grandes taches brun-roux posé derrière',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau Noël beaux-parents', 'cadeau belle-mère Noël', 'cadeau beau-père Noël', 'premier Noël belle-famille', 'cadeau pour le couple'],
    liens: ['cadeau-invite-repas-de-noel', 'cadeau-noel-grands-parents-a-distance'],
  },
  {
    slug: 'cadeau-noel-derniere-minute-chocolat',
    titre: 'Cadeau de Noël de dernière minute : que offrir selon le temps qui reste, de la livraison au cadeau annoncé',
    titreSeo: 'Cadeau de Noël dernière minute : que offrir à temps',
    description:
      'Cadeau de Noël de dernière minute : quoi offrir selon les jours qui restent, comment calculer si un colis arrivera à temps, et l’astuce du cadeau annoncé.',
    extrait:
      'Une semaine, trois jours ou quelques heures avant le réveillon : ce qu’on peut encore faire livrer, acheter sur place ou fabriquer, comment calculer vraiment un délai de livraison, et comment annoncer un cadeau qui arrivera après Noël.',
    categorie: 'Conseils',
    datePublication: '2026-12-06',
    image: {
      src: '/images/comtoises/coffret-20-ouvert.jpg',
      alt: 'Boîte de vingt Belles Comtoises ouverte sur l’herbe : quatre rangées de petites vaches en chocolat au lait, caramel, blanc et noir, couvercle blanc à grandes taches brun-rouge posé derrière',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 7,
    motsCles: ['cadeau de Noël dernière minute', 'idée cadeau Noël dernière minute', 'cadeau Noël livraison rapide', 'colis arrivera-t-il avant Noël', 'cadeau annoncé Noël'],
    liens: ['cadeau-noel-grands-parents-a-distance', 'envoyer-des-chocolats-par-la-poste'],
  },
  {
    slug: 'cadeau-original-passionne-de-campagne',
    titre: 'Cadeau original pour quelqu’un qui aime la campagne : top 10 des idées, du nichoir aux vaches en chocolat',
    titreSeo: 'Cadeau original campagne : 10 idées pour un passionné',
    description:
      'Cadeau original pour quelqu’un qui aime la campagne : citadin rêveur, néo-rural, jardinier ou promeneur, 10 idées utiles au grand air et celles à éviter.',
    extrait:
      'Nichoir, graines anciennes, atelier chez un artisan, week-end au vert ou vaches en chocolat : dix idées de cadeaux pour un citadin qui rêve de verdure, un néo-rural, un jardinier ou un promeneur, et les cadeaux « champêtres » qui finissent au grenier.',
    categorie: 'Conseils',
    datePublication: '2026-12-05',
    image: {
      src: '/images/accueil/belles-comtoises-paille.webp',
      alt: 'Quatre Belles Comtoises posées dans la paille : petites vaches couchées en chocolat blanc, caramel, au lait et noir, cornes, naseaux et taches moulés en relief',
      width: 1536,
      height: 1024,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau original campagne', 'cadeau pour quelqu’un qui aime la campagne', 'cadeau néo-rural', 'cadeau amoureux de la nature', 'vache en chocolat'],
    liens: ['idee-cadeau-amoureux-des-vaches', 'cadeau-gourmand-franche-comte'],
  },
  {
    slug: 'que-servir-avec-le-cafe-restaurant',
    titre: 'Que servir avec le café au restaurant ? Biscuit, chocolat, confiserie ou mignardise : le comparatif',
    titreSeo: 'Que servir avec le café au restaurant ? Le comparatif',
    description:
      'Que servir avec le café au restaurant : biscuit, petit chocolat, orangette, grains de café ou mignardise maison comparés selon le service, le stockage, l’image.',
    extrait:
      'Biscuit sec, petit chocolat emballé, orangette, grains de café enrobés, mignardise maison ou rien du tout : les cinq façons d’accompagner le café, ce que chacune demande à l’équipe pendant le service, et laquelle convient à quel établissement.',
    categorie: 'Professionnels',
    datePublication: '2026-12-03',
    image: {
      src: '/images/accueil/cafe.webp',
      alt: 'Expresso dans une tasse en verre sur sa soucoupe, avec un petit chocolat dans son sachet brun marqué « Chocolat », une cuillère et deux grains de café',
      width: 900,
      height: 700,
    },
    tempsLectureMin: 6,
    motsCles: ['que servir avec le café', 'accompagnement café restaurant', 'que servir avec le café au restaurant', 'biscuit pour café restaurant', 'chocolat pour café', 'mignardise café'],
    liens: ['chocolat-cafe-restaurant-hotel', 'mignardises-cafe-gourmand-restaurant'],
  },
  {
    slug: 'chocolats-insolites-idees',
    titre: 'Chocolats insolites : formes, saveurs et textures qui surprennent, et comment bien les offrir',
    titreSeo: 'Chocolat insolite : idées de chocolats originaux à offrir',
    description:
      'Chocolat insolite à offrir : les cinq façons de surprendre (forme, saveur, texture, présentation, histoire), à qui les offrir et comment éviter le gadget.',
    extrait:
      'Une vache au lieu d’une bouchée ronde, du poivre là où l’on attend du sucré, un croquant inattendu : les familles de chocolats insolites, ce que chacune vaut en cadeau, à qui l’offrir, et comment surprendre sans sacrifier le goût.',
    categorie: 'Conseils',
    datePublication: '2026-12-02',
    image: {
      src: '/images/comtoises/vache-caramel.jpg',
      alt: 'Une Belle Comtoise au chocolat caramel sur fond blanc : petite vache couchée, tête tournée vers l’avant, cornes, oreilles, naseaux et taches de la robe moulés en relief',
      width: 900,
      height: 769,
    },
    tempsLectureMin: 6,
    motsCles: ['chocolat insolite', 'chocolat original à offrir', 'chocolat original', 'chocolat en forme d’animal', 'cadeau chocolat original', 'vache en chocolat'],
    liens: ['idee-cadeau-amoureux-des-vaches', 'praline-gianduja-difference'],
  },
  {
    slug: 'mignardises-cafe-gourmand-restaurant',
    titre: 'Café gourmand au restaurant : combien de mignardises, comment les équilibrer et quelle place pour le chocolat',
    titreSeo: 'Café gourmand : composer les mignardises au restaurant',
    description:
      'Café gourmand au restaurant : combien de mignardises servir, comment varier textures et couleurs, quelle bouchée chocolat choisir et comment tenir le service.',
    extrait:
      'Trois ou quatre pièces, des textures qui se répondent, une note fraîche et une bouchée chocolat prête à servir : comment composer un café gourmand qui ressemble à un vrai dessert, le préparer avant le service et le dresser, avec sa variante au thé.',
    categorie: 'Professionnels',
    datePublication: '2026-11-27',
    image: {
      src: '/images/poissons/terrasse-cafe.jpg',
      alt: 'Tasse de café posée sur une soucoupe avec un petit chocolat dans son sachet brun marqué « Chocolat », sur une table de terrasse de restaurant au bord de la mer',
      width: 1400,
      height: 1400,
    },
    tempsLectureMin: 7,
    motsCles: ['café gourmand', 'café gourmand restaurant', 'mignardises café gourmand', 'composer un café gourmand', 'thé gourmand', 'mignardise chocolat restaurant'],
    liens: ['chocolat-et-cafe-accords', 'comment-conserver-le-chocolat'],
  },
  {
    slug: 'chocolat-oreiller-hotel-attention-client',
    titre: 'Chocolat sur l’oreiller à l’hôtel : quand le poser, lequel choisir et combien en prévoir par chambre',
    titreSeo: 'Chocolat sur l’oreiller à l’hôtel : le guide pratique',
    description:
      'Chocolat sur l’oreiller : à l’arrivée ou à la couverture du soir, quelle pièce choisir, où la poser, combien en prévoir par nuitée et comment la stocker.',
    extrait:
      'La petite pièce qui signe la couverture du soir : à quel moment la déposer, pourquoi la choisir emballée et d’une forme reconnaissable, où la poser dans la chambre, comment calculer les quantités par nuitée et où la ranger côté étages.',
    categorie: 'Professionnels',
    datePublication: '2026-11-26',
    image: {
      src: '/images/galerie/chocolat_emballage_vrac.jpg',
      alt: 'Plateau doré à bords moulurés rempli de petits chocolats emballés un par un dans des sachets brun foncé brillants, marqués « Chocolat » et ornés d’une cabosse de cacao',
      width: 4032,
      height: 3024,
    },
    tempsLectureMin: 6,
    motsCles: ['chocolat sur l’oreiller hôtel', 'chocolat oreiller', 'couverture du soir hôtel', 'turndown chocolat', 'attention client hôtel', 'chocolat d’accueil chambre d’hôtes'],
    liens: ['chocolat-cafe-restaurant-hotel', 'comment-conserver-le-chocolat'],
  },
  {
    // Texte, photos et vidéo de la maison : hors règles éditoriales de l'agent (ARTICLES_MAISON, scripts/verifier-blog.mjs)
    slug: 'dattes-chocolatees-noel-2026',
    titre: 'Dattes chocolatées de Noël : au chocolat noir ou façon Dubaï, la nouveauté 2026',
    titreSeo: 'Dattes chocolatées façon Dubaï, nouveauté de Noël',
    description:
      'Dattes enrobées de chocolat noir ou façon Dubaï, au cœur de praliné pistache et de kadaïf : nouveauté de Noël 2026 de Cédric Brun, vendue en boutique à Charquemont.',
    extrait: 'Deux recettes de dattes chocolatées pour les fêtes : enrobées de chocolat noir, ou façon Dubaï, au praliné pistache et au kadaïf grillé.',
    categorie: 'Actualités',
    datePublication: '2026-11-25',
    image: {
      src: '/images/galerie/dattes-dubai-enrobees-kadaif.jpg',
      alt: 'Dattes façon Dubaï enrobées de chocolat noir, parsemées d’éclats de kadaïf grillé, alignées sur du papier sulfurisé',
      width: 1200,
      height: 1600,
      cadrage: 'center 65%',
    },
    tempsLectureMin: 2,
    motsCles: ['dattes chocolatées', 'dattes chocolat Dubaï', 'chocolat Dubaï pistache kadaïf', 'dattes enrobées chocolat noir', 'chocolat de Noël', 'chocolatier Charquemont'],
    liens: ['chocolats-de-noel-traditions', 'cadeau-gourmand-franche-comte'],
  },
  {
    slug: 'envoyer-des-chocolats-par-la-poste',
    titre: 'Envoyer des chocolats par la poste : emballage, moment d’envoi et réception sans mauvaise surprise',
    titreSeo: 'Envoyer des chocolats par la poste : le bon colis',
    description:
      'Chaleur, buée, chocs : comment emballer des chocolats, quand poster le colis, que faire à la réception, et pourquoi les faire expédier par l’artisan.',
    extrait:
      'Boîte d’origine, carton rigide bien calé, envoi suivi en début de semaine et carton laissé fermé à l’arrivée : ce qui abîme des chocolats pendant le transport et comment leur faire passer le trajet en bon état, jusqu’au sapin.',
    categorie: 'Conseils',
    datePublication: '2026-11-25',
    image: {
      src: '/images/comtoises/coffret-20-detail.jpg',
      alt: 'Boîte de Belles Comtoises ouverte sur l’herbe : vaches en chocolat au lait, blanc, caramel et noir rangées chacune dans son alvéole',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['envoyer des chocolats par la poste', 'colis de chocolats', 'emballer des chocolats pour un envoi', 'expédier des chocolats', 'faire livrer des chocolats pour Noël'],
    liens: ['comment-conserver-le-chocolat', 'cadeau-noel-grands-parents-a-distance'],
  },
  {
    slug: 'idee-cadeau-amoureux-des-vaches',
    titre: 'Idée cadeau pour quelqu’un qui aime les vaches : objets, sorties et vaches en chocolat qui font plaisir',
    titreSeo: 'Idée cadeau vache : pour les amoureux des vaches',
    description:
      'Un proche fan de vaches ? Comment choisir selon sa passion (enfant, collectionneur, amateur de race) : objets utiles, sorties à la ferme et vaches en chocolat.',
    extrait:
      'Enfant fasciné, citadin nostalgique des alpages ou collectionneur aux étagères pleines : quel cadeau offrir à quelqu’un qui aime les vaches, des objets qui vieillissent bien aux sorties pour les voir de près, sans oublier la seule vache qu’il n’a pas encore.',
    categorie: 'Terroir',
    datePublication: '2026-11-24',
    image: {
      src: '/images/comtoises/vache-lait.jpg',
      alt: 'Une Belle Comtoise au chocolat au lait vue de face : petite vache couchée, tête relevée, cornes, oreilles et taches de la robe dessinées en relief',
      width: 900,
      height: 746,
    },
    tempsLectureMin: 6,
    motsCles: ['idée cadeau vache', 'cadeau pour quelqu’un qui aime les vaches', 'cadeau fan de vaches', 'cadeau vache enfant', 'vache en chocolat'],
    liens: ['vache-montbeliarde-franche-comte', 'idee-cadeau-agriculteur-eleveur'],
  },
  {
    slug: 'cadeau-invite-repas-de-noel',
    titre: 'Invité à un repas de Noël : quel cadeau offrir à l’hôte, quand le remettre et ce qu’il n’a pas à servir',
    titreSeo: 'Invité à Noël : quel cadeau offrir à l’hôte ?',
    description:
      'Invité au réveillon ou au déjeuner de Noël ? Fleurs, vin ou chocolats : quoi offrir à l’hôte, plat ou cadeau, quand le remettre et ce qu’il n’a pas à servir.',
    extrait:
      'Un cadeau qui ne donne aucun travail, remis à l’arrivée avec un « pour plus tard » : que offrir quand on est invité à Noël, la différence entre apporter un plat et un cadeau, et pourquoi l’hôte n’est pas obligé d’ouvrir votre bouteille ou vos chocolats.',
    categorie: 'Conseils',
    datePublication: '2026-11-23',
    image: {
      src: '/images/comtoises/coffret-carre-ferme.jpg',
      alt: 'Boîte de Belles Comtoises fermée, posée sur l’herbe : couvercle blanc à grandes taches brunes, noué d’un lien de raphia avec une étiquette à tête de vache',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['que offrir quand on est invité à Noël', 'cadeau pour l’hôte Noël', 'cadeau invité repas de Noël', 'cadeau hôtesse Noël', 'apporter quoi chez ses beaux-parents à Noël'],
    liens: ['chocolat-et-cafe-accords', 'cadeau-gourmand-franche-comte'],
  },
  {
    slug: 'cadeau-noel-grands-parents-a-distance',
    titre: 'Cadeau de Noël pour des grands-parents éloignés : quoi offrir, comment le faire livrer et l’ouvrir ensemble',
    titreSeo: 'Cadeau grands-parents Noël : offrir à distance',
    description:
      'Pas de Noël avec vos grands-parents cette année ? Quel cadeau leur envoyer, comment le faire livrer chez eux, associer les petits-enfants et l’ouvrir en visio.',
    extrait:
      'Livré chez eux avant le réveillon, accompagné d’un mot des petits-enfants et ouvert ensemble en appel vidéo : comment choisir et envoyer un cadeau de Noël à des grands-parents qu’on ne verra pas pendant les fêtes.',
    categorie: 'Conseils',
    datePublication: '2026-11-22',
    image: {
      src: '/images/comtoises/coffret-6-ferme.jpg',
      alt: 'Réglette de six Belles Comtoises fermée sur l’herbe : étui blanc à grandes taches brunes, noué d’un lien de raphia avec une étiquette à tête de vache',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 7,
    motsCles: ['cadeau grands-parents Noël', 'envoyer un cadeau à ses grands-parents', 'cadeau Noël à distance', 'cadeau grands-parents éloignés', 'faire livrer un cadeau de Noël'],
    liens: ['vache-montbeliarde-franche-comte', 'difference-chocolat-noir-lait-blanc'],
  },
  {
    slug: 'menu-de-fetes-restaurant-attention-clients',
    titre: 'Menu de fêtes au restaurant : où placer le chocolat, combien en prévoir et quelle attention offrir aux clients',
    titreSeo: 'Menu de fêtes restaurant : chocolat et attention clients',
    description:
      'Réveillon au restaurant, à l’hôtel ou chez le traiteur : où placer le chocolat dans le menu de fêtes, combien de pièces prévoir par couvert, comment stocker.',
    extrait:
      'Avec le café, à minuit le 31 ou au départ des clients : les trois moments où le chocolat signe un menu de fêtes, le calcul des quantités par couvert, le stockage pendant le coup de feu et le bon moment pour commander.',
    categorie: 'Professionnels',
    datePublication: '2026-11-21',
    image: {
      src: '/images/galerie/poissons-emballes-carton.jpg',
      alt: 'Carton ouvert rempli de petits poissons en chocolat au lait, chacun dans son sachet transparent individuel',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['menu de fêtes restaurant', 'attention clients restaurant Noël', 'mignardise menu de fêtes', 'chocolat réveillon restaurant', 'mignardises Saint-Sylvestre'],
    liens: ['chocolat-cafe-restaurant-hotel', 'chocolat-et-cafe-accords'],
  },
  {
    slug: 'cadeau-maitresse-noel-fin-d-annee',
    titre: 'Cadeau pour la maîtresse à Noël : idées pour l’enseignant, l’ATSEM et la nounou, en individuel ou en collectif',
    titreSeo: 'Cadeau maîtresse Noël : idées pour l’école et la nounou',
    description:
      'Faut-il offrir un cadeau à la maîtresse à Noël ? Idées qui ne s’accumulent pas, cadeau collectif de la classe, attention pour l’ATSEM et la nounou.',
    extrait:
      'Un petit geste porté par l’enfant plutôt qu’un objet de plus : quoi offrir à la maîtresse à Noël, comment organiser un cadeau collectif sans gêner personne, et comment ne pas oublier l’ATSEM, l’AESH ou la nounou.',
    categorie: 'Conseils',
    datePublication: '2026-11-20',
    image: {
      src: '/images/comtoises/coffret-20-detail.jpg',
      alt: 'Boîte ouverte de douze Belles Comtoises sur l’herbe : vaches en chocolat au lait, blanc, caramel et noir rangées en trois colonnes, couvercle tacheté posé derrière',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau maîtresse Noël', 'cadeau ATSEM Noël', 'cadeau nounou Noël', 'cadeau collectif maîtresse', 'cadeau fin d’année maîtresse'],
    liens: ['cadeau-collegue-noel-secret-santa', 'vache-montbeliarde-franche-comte'],
  },
  {
    // Texte, photo et vidéo de la maison : hors règles éditoriales de l'agent (ARTICLES_MAISON, scripts/verifier-blog.mjs)
    slug: 'orangettes-chocolat-noir',
    titre: 'Les orangettes au chocolat noir : une gourmandise artisanale à savourer pour les fêtes',
    titreSeo: 'Orangettes au chocolat noir, une gourmandise de fêtes',
    description:
      'Orangettes au chocolat noir de Cédric Brun, à Charquemont : l’orange confite enrobée de chocolat noir, présentée pour Noël dans de jolies boîtes transparentes.',
    extrait: 'Le mariage délicat de l’orange et du chocolat noir, une gourmandise intemporelle.',
    categorie: 'Actualités',
    datePublication: '2026-11-19',
    image: {
      src: '/images/blog/orangettes-chocolat-noir/boites-orangettes-noel.jpg',
      alt: 'Boîtes transparentes remplies d’orangettes au chocolat noir, nouées de rubans rouges et blancs et décorées de poinsettias',
      width: 1448,
      height: 1086,
    },
    ogImage: '/images/blog/orangettes-chocolat-noir/og-orangettes-chocolat-noir.jpg',
    tempsLectureMin: 2,
    motsCles: ['orangettes chocolat noir', 'orangettes artisanales', 'orangettes Noël', 'cadeau gourmand Noël', 'chocolatier Charquemont'],
    liens: ['chocolat-et-cafe-accords', 'chocolats-de-noel-traditions'],
  },
  {
    // Texte et photo de la maison : hors règles éditoriales de l'agent (ARTICLES_MAISON, scripts/verifier-blog.mjs)
    slug: 'calendrier-de-l-avent-chocolat',
    titre: 'Calendrier de l’Avent chocolaté : 24 jours de gourmandise avant Noël',
    titreSeo: 'Calendrier de l’Avent chocolaté à Charquemont',
    description:
      'Notre calendrier de l’Avent chocolaté, 24 fenêtres au décor bleu nuit enneigé : disponible dans notre boutique de Charquemont ou sur commande par e-mail.',
    extrait: 'La magie de Noël commence par une petite douceur chocolatée…',
    categorie: 'Actualités',
    datePublication: '2026-11-19',
    image: {
      src: '/images/blog/calendrier-de-l-avent-chocolat/calendriers-boutique.jpg',
      alt: 'Calendriers de l’Avent au décor bleu nuit et enneigé alignés sur les étagères en verre de la boutique, avec les pancartes « Calendrier de l’Avent 12 € »',
      width: 1536,
      height: 994,
    },
    ogImage: '/images/blog/calendrier-de-l-avent-chocolat/og-calendrier-de-l-avent-chocolat.jpg',
    tempsLectureMin: 2,
    motsCles: ['calendrier de l’Avent chocolat', 'calendrier de l’Avent Charquemont', 'calendrier de l’Avent Haut-Doubs', 'cadeau de Noël', 'chocolatier Charquemont'],
    liens: ['chocolats-de-noel-traditions', 'cadeau-gourmand-franche-comte'],
  },
  {
    slug: 'cadeau-collegue-noel-secret-santa',
    titre: 'Cadeau collègue à Noël : les règles du Secret Santa et les idées qui plaisent sans connaître la personne',
    titreSeo: 'Cadeau collègue Noël : réussir son Secret Santa',
    description:
      'Tirage, plafond de dépense, anonymat : comment organiser un Secret Santa au bureau, quel cadeau offrir à un collègue qu’on connaît peu et ce qu’il faut éviter.',
    extrait:
      'Les trois règles du Secret Santa, les précautions qui évitent les fausses notes au bureau, les cadeaux neutres qui plaisent à un collègue qu’on connaît peu et ceux qu’il vaut mieux laisser en rayon.',
    categorie: 'Conseils',
    datePublication: '2026-11-19',
    image: {
      src: '/images/comtoises/coffret-6-ouvert.jpg',
      alt: 'Réglette de 6 Belles Comtoises ouverte sur l’herbe : six petites vaches en chocolat noir, au lait, caramel et blanc alignées, couvercle tacheté posé en travers',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau collègue Noël', 'idée cadeau Secret Santa', 'Secret Santa bureau', 'cadeau collègue pas cher', 'organiser un Secret Santa'],
    liens: ['cadeau-clients-fin-d-annee-chocolat-entreprise', 'difference-chocolat-noir-lait-blanc'],
  },
  {
    slug: 'idee-cadeau-agriculteur-eleveur',
    titre: 'Idée cadeau agriculteur : notre top 10 pour faire plaisir à un éleveur',
    titreSeo: 'Idée cadeau agriculteur : top 10 pour un éleveur',
    description:
      'Top 10 des cadeaux pour un agriculteur ou un éleveur : vaches en chocolat, photo du troupeau, équipement chaud, sortie près de la ferme, coup de main.',
    extrait:
      'Dix idées qui tiennent compte du métier : un clin d’œil au troupeau en chocolat, de quoi avoir chaud dehors, une sortie compatible avec les soins des bêtes.',
    categorie: 'Conseils',
    datePublication: '2026-11-18',
    dateMiseAJour: '2026-12-02',
    image: {
      src: '/images/comtoises/coffret-20-ouvert-3.jpg',
      alt: 'Boîte de 20 Belles Comtoises ouverte sur l’herbe : quatre rangées de vaches en chocolat au lait, caramel, blanc et noir',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 4,
    motsCles: ['idée cadeau agriculteur', 'cadeau éleveur', 'cadeau Noël agriculteur', 'cadeau éleveur de vaches', 'vache en chocolat'],
    liens: ['vache-montbeliarde-franche-comte', 'cadeau-gourmand-franche-comte'],
  },
  {
    slug: 'cadeau-clients-fin-d-annee-chocolat-entreprise',
    titre: 'Cadeau clients de fin d’année : comment offrir du chocolat quand on est une entreprise',
    titreSeo: 'Cadeau clients fin d’année : offrir du chocolat',
    description:
      'Coffret par client ou chocolats à partager, date de commande, présentation et transport : le guide pour réussir vos cadeaux clients de fin d’année en chocolat.',
    extrait:
      'Une boîte pour vos interlocuteurs principaux, un grand format pour les équipes, des chocolats emballés un à un pour l’accueil et les envois : comment choisir, quand commander et comment présenter vos cadeaux clients de fin d’année.',
    categorie: 'Professionnels',
    datePublication: '2026-11-17',
    image: {
      src: '/images/atelier/emballages-cadre.jpg',
      alt: 'Chocolats emballés un à un dans des sachets marron marqués « Chocolat » et d’une cabosse, posés en vrac sur un plateau doré',
      width: 2000,
      height: 1500,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau clients fin d’année', 'cadeau entreprise chocolat', 'cadeau d’affaires chocolat', 'chocolat de Noël entreprise', 'cadeau client Noël'],
    liens: ['chocolat-cafe-restaurant-hotel', 'chocolats-de-noel-traditions'],
  },
  {
    slug: 'chocolat-et-cafe-accords',
    titre: 'Accord café chocolat : quel chocolat avec quel café ? Expresso, filtre, café au lait',
    titreSeo: 'Accord café chocolat : quel chocolat avec quel café ?',
    description:
      'Chocolat noir, au lait ou blanc : lequel servir avec un expresso, un café filtre ou un cappuccino, pourquoi ils s’accordent et comment les déguster ensemble.',
    extrait:
      'Noir avec l’expresso, lait avec le café filtre, blanc par contraste avec un café très torréfié : les règles simples pour accorder café et chocolat, et les arômes de torréfaction qui les rapprochent.',
    categorie: 'Conseils',
    datePublication: '2026-11-16',
    image: {
      src: '/images/grains-de-cafe/cafe-et-sachet.webp',
      alt: 'Tasse d’expresso sur sa soucoupe, à côté d’un sachet transparent de trois grains de café enrobés de chocolat noir et de grains de café torréfiés',
      width: 1055,
      height: 529,
    },
    tempsLectureMin: 6,
    motsCles: ['accord café chocolat', 'quel chocolat avec un café', 'chocolat et expresso', 'chocolat noir café', 'déguster café et chocolat'],
    liens: ['du-cacao-au-chocolat-etapes-fabrication', 'difference-chocolat-noir-lait-blanc'],
  },
  {
    slug: 'du-cacao-au-chocolat-etapes-fabrication',
    titre: 'Comment fabrique-t-on le chocolat ? Les étapes, de la cabosse au chocolat moulé',
    titreSeo: 'Fabrication du chocolat : les étapes, de la fève au moule',
    description:
      'Récolte, fermentation, séchage, torréfaction, broyage, conchage, tempérage, moulage : chaque étape de fabrication du chocolat et ce qu’elle change au goût.',
    extrait:
      'Cinq jours de fermentation, des fèves séchées jusqu’à 7,5 % d’humidité, une pâte pressée à 550 bars, un beurre de cacao à faire cristalliser sous la bonne forme : le chemin de la fève au chocolat, étape par étape.',
    categorie: 'Conseils',
    datePublication: '2026-11-13',
    image: {
      src: '/images/galerie/troix_cabosses.jpg',
      alt: 'Trois cabosses de cacao décoratives, rouge, verte et jaune, alignées sur un fond brun',
      width: 6000,
      height: 4000,
    },
    tempsLectureMin: 6,
    motsCles: ['fabrication du chocolat', 'étapes fabrication chocolat', 'fermentation cacao', 'conchage chocolat', 'tempérage chocolat', 'pâte de cacao'],
    liens: ['difference-chocolat-noir-lait-blanc', 'pur-beurre-de-cacao-signification'],
  },
  {
    // Texte et photos de la maison : hors règles éditoriales de l'agent (ARTICLES_MAISON, scripts/verifier-blog.mjs)
    slug: 'retour-super-comice-morteau-2026',
    titre: 'Les Belles Comtoises au Super Comice du Val de Morteau',
    titreSeo: 'Les Belles Comtoises au Super Comice de Morteau 2026',
    description:
      'Retour sur le Super Comice du Val de Morteau 2026 : les Belles Comtoises, chocolats artisanaux de Mélanie et Cédric Brun à Charquemont.',
    extrait: 'Un rendez-vous au cœur du Haut-Doubs, entre traditions, rencontres et gourmandises chocolatées.',
    categorie: 'Actualités',
    datePublication: '2026-11-11',
    image: {
      src: '/images/blog/retour-super-comice-morteau-2026/stand-chocolats.jpg',
      alt: 'Mélanie et Cédric Brun devant les chocolats Les Belles Comtoises sur leur stand au Super Comice',
      width: 1600,
      height: 1200,
    },
    ogImage: '/images/blog/retour-super-comice-morteau-2026/og-retour-super-comice-morteau-2026.jpg',
    tempsLectureMin: 2,
    motsCles: ['Super Comice Morteau', 'comice Morteau 2026', 'Val de Morteau', 'Belles Comtoises', 'marché des producteurs'],
    liens: ['super-comice-morteau-2026', 'vache-montbeliarde-franche-comte'],
  },
  {
    slug: 'praline-gianduja-difference',
    titre: 'Praliné ou gianduja : quelle différence ? Ingrédients, définitions et étiquette',
    titreSeo: 'Différence praliné gianduja : ce qui les distingue',
    description:
      'Praliné et gianduja : l’un est fait de fruits à coque et de sucre, l’autre de chocolat et de noisettes. Définitions, seuils et lecture de l’étiquette.',
    extrait:
      'Au moins 50 % de fruits à coque pour le praliné selon le code de la profession, 20 à 40 g de noisettes pour 100 g de gianduja selon la directive européenne : deux pâtes de noisette qui ne se confondent pas.',
    categorie: 'Conseils',
    datePublication: '2026-11-12',
    image: {
      src: '/images/galerie/vaches-coques-chocolat-detail.jpg',
      alt: 'Gros plan sur des moules en plastique vert où sèchent des coques de chocolat au lait en forme de vache, encore creuses',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 5,
    motsCles: ['différence praliné gianduja', 'gianduja définition', 'praliné définition', 'chocolat au gianduja noisettes', 'praliné à l’ancienne'],
    liens: ['pur-beurre-de-cacao-signification', 'difference-chocolat-noir-lait-blanc'],
  },
  {
    slug: 'pur-beurre-de-cacao-signification',
    titre: 'Chocolat « pur beurre de cacao » : que signifie la mention, et que dit la loi ?',
    titreSeo: 'Pur beurre de cacao : ce que veut dire la mention',
    description:
      'Chocolat « pur beurre de cacao » : ce que garantit la mention, les six graisses végétales autorisées à 5 % et comment les repérer sur l’étiquette.',
    extrait:
      'Mention facultative mais encadrée depuis 2001, graisses de substitution autorisées, « chocolat pur » refusé par la justice européenne : ce que dit vraiment l’étiquette.',
    categorie: 'Conseils',
    datePublication: '2026-11-10',
    image: {
      src: '/images/galerie/cabosse_ouverte.jpg',
      alt: 'Deux cabosses de cacao séchées sur une toile de jute : l’une entière, l’autre ouverte sur ses rangées de fèves',
      width: 6000,
      height: 4000,
    },
    tempsLectureMin: 6,
    motsCles: ['pur beurre de cacao', 'chocolat pur beurre de cacao signification', 'matières grasses végétales chocolat', 'chocolat traditionnel mention', 'huile de palme chocolat étiquette'],
    liens: ['difference-chocolat-noir-lait-blanc', 'comment-conserver-le-chocolat'],
  },
  {
    slug: 'difference-chocolat-noir-lait-blanc',
    titre: 'Chocolat noir, au lait ou blanc : quelles différences ? Composition, seuils légaux et goût',
    titreSeo: 'Différence chocolat noir, lait et blanc : le guide',
    description:
      'Chocolat noir, au lait, blanc : ce que chacun garde de la fève de cacao, les teneurs minimales fixées par la loi et comment les reconnaître sur l’étiquette.',
    extrait:
      'Beurre de cacao, cacao sec, lait : ce qui distingue vraiment le chocolat noir, le chocolat au lait et le chocolat blanc, seuils de la directive européenne à l’appui.',
    categorie: 'Conseils',
    datePublication: '2026-11-09',
    image: {
      src: '/images/comtoises/coffret-30-ouvert.jpg',
      alt: 'Coffret ouvert de trente Belles Comtoises rangées en colonnes, du chocolat blanc ivoire au chocolat noir',
      width: 1086,
      height: 1448,
    },
    tempsLectureMin: 5,
    motsCles: ['différence chocolat noir lait blanc', 'chocolat blanc cacao', 'teneur en cacao chocolat au lait', 'définition légale chocolat', 'chocolat de couverture'],
    liens: ['comment-conserver-le-chocolat', 'chocolat-cafe-restaurant-hotel'],
  },
  {
    slug: 'chocolats-de-noel-traditions',
    titre: 'Pourquoi offre-t-on des chocolats à Noël ? L’origine des traditions, de l’Avent aux papillotes',
    titreSeo: 'Chocolats de Noël : l’origine des traditions',
    description:
      'Avent, Saint-Nicolas, papillotes lyonnaises, truffes : d’où viennent les traditions du chocolat de Noël, ce qui est attesté et ce qui relève de la légende.',
    extrait:
      'Calendrier de l’Avent, friandises de la Saint-Nicolas, papillotes nées à Lyon : comment le chocolat est devenu le cadeau de décembre, sources à l’appui.',
    categorie: 'Terroir',
    datePublication: '2026-11-08',
    image: {
      src: '/images/blog/chocolats-de-noel-traditions/affiche-belles-comtoises-noel.jpg',
      alt: 'Affiche de Noël des Belles Comtoises : coffret ouvert de vaches montbéliardes en chocolat noir, lait, caramel et blanc, entre sapin, boule rouge et étiquette « Idée cadeau pour Noël »',
      width: 1199,
      height: 1312,
      cadrage: '50% 34%',
    },
    tempsLectureMin: 5,
    motsCles: ['chocolats de Noël', 'tradition chocolat Noël', 'origine papillote', 'calendrier de l’Avent chocolat', 'Saint-Nicolas friandises'],
    liens: ['cadeau-gourmand-franche-comte', 'comment-conserver-le-chocolat'],
  },
  {
    slug: 'super-comice-morteau-2026',
    titre: 'Retrouvez-nous au Super Comice du patrimoine de Morteau, le 24 octobre 2026',
    titreSeo: 'Super Comice de Morteau 2026 : venez nous rencontrer',
    description:
      'Mélanie et Cédric Brun seront au Super Comice du patrimoine de Morteau le samedi 24 octobre 2026 avec Les Belles Comtoises, vaches en chocolat praliné.',
    extrait:
      'Le samedi 24 octobre 2026, nous vous donnons rendez-vous à Morteau pour une journée dédiée aux traditions franc-comtoises… et à nos Belles Comtoises.',
    categorie: 'Actualités',
    datePublication: '2026-10-19',
    dateMiseAJour: '2026-11-11',
    image: {
      src: '/images/blog/super-comice-morteau-2026/affiche-super-comice-morteau-2026.jpg',
      alt: 'Affiche du Super Comice du patrimoine, Val de Morteau 2026 : vaches montbéliardes dans la rue de Morteau, samedi 24 octobre',
      width: 1115,
      height: 1407,
      cadrage: '50% 0%',
    },
    ogImage: '/images/blog/super-comice-morteau-2026/og-super-comice-morteau-2026.jpg',
    tempsLectureMin: 3,
    motsCles: ['Super Comice Morteau', 'comice Morteau 2026', 'Val de Morteau', 'Belles Comtoises', 'vache en chocolat'],
    liens: ['vache-montbeliarde-franche-comte', 'cadeau-gourmand-franche-comte'],
    evenement: {
      nom: 'Super Comice du patrimoine – Val de Morteau 2026',
      date: '2026-10-24',
      lieu: 'Centre-ville de Morteau',
      ville: 'Morteau',
      codePostal: '25500',
    },
  },
  {
    slug: 'vache-montbeliarde-franche-comte',
    titre: 'La vache montbéliarde, emblème de la Franche-Comté (et de nos Belles Comtoises)',
    titreSeo: 'La vache montbéliarde, emblème de la Franche-Comté',
    description:
      'Robe pie rouge, clarines et lait à Comté : l’histoire de la vache montbéliarde, reine du Haut-Doubs, qui a inspiré nos Belles Comtoises en chocolat.',
    extrait:
      'Robe pie rouge, clarine au cou et lait réservé aux grands fromages : portrait de la reine des prés du Haut-Doubs, qui a inspiré nos petites vaches en chocolat.',
    categorie: 'Terroir',
    datePublication: '2026-10-19',
    image: {
      src: '/images/comtoises/melanie-cedric-facade.jpg',
      alt: 'Mélanie et Cédric Brun devant leur boutique de Charquemont, avec une vache montbéliarde et leurs coffrets',
      width: 2400,
      height: 1800,
    },
    tempsLectureMin: 5,
    motsCles: ['vache montbéliarde', 'race montbéliarde', 'Franche-Comté', 'Comté AOP', 'vache en chocolat'],
    liens: ['super-comice-morteau-2026', 'cadeau-gourmand-franche-comte'],
  },
  {
    slug: 'cadeau-gourmand-franche-comte',
    titre: 'Quel cadeau gourmand offrir de Franche-Comté ? Nos idées 100 % comtoises',
    titreSeo: 'Cadeau gourmand de Franche-Comté : 7 idées locales',
    description:
      'Comté, saucisse de Morteau, Mont d’Or, chocolats… Nos idées de cadeaux gourmands typiques de Franche-Comté, et nos conseils pour bien les offrir.',
    extrait:
      'Fromages AOP, salaisons fumées, eaux-de-vie et chocolats : notre sélection de spécialités franc-comtoises à offrir, et comment les choisir.',
    categorie: 'Terroir',
    datePublication: '2026-10-19',
    image: {
      src: '/images/comtoises/coffret-carre-ferme.jpg',
      alt: 'Coffret carré de Belles Comtoises fermé, au décor tacheté de vache montbéliarde',
      width: 1200,
      height: 1600,
    },
    tempsLectureMin: 6,
    motsCles: ['cadeau Franche-Comté', 'spécialités franc-comtoises', 'cadeau gourmand Doubs', 'idée cadeau régional'],
    liens: ['vache-montbeliarde-franche-comte', 'comment-conserver-le-chocolat'],
  },
  {
    slug: 'comment-conserver-le-chocolat',
    titre: 'Comment conserver le chocolat ? Les conseils d’un artisan chocolatier',
    titreSeo: 'Comment conserver le chocolat : conseils d’artisan',
    description:
      'Quelle température, faut-il le mettre au frigo, pourquoi blanchit-il ? Nos conseils d’artisan chocolatier pour conserver vos chocolats et pralinés.',
    extrait:
      'Température idéale, réfrigérateur, chocolat qui blanchit : tout ce qu’il faut savoir pour garder vos chocolats aussi bons qu’au premier jour.',
    categorie: 'Conseils',
    datePublication: '2026-10-19',
    image: {
      src: '/images/galerie/vaches-noir-coques-moules.jpg',
      alt: 'Coques de vaches Belles Comtoises en chocolat noir dans leurs moules, à l’atelier',
      width: 1600,
      height: 1200,
    },
    tempsLectureMin: 5,
    motsCles: ['conserver le chocolat', 'chocolat frigo', 'chocolat blanchi', 'température chocolat', 'conservation praliné'],
    liens: ['cadeau-gourmand-franche-comte', 'chocolat-cafe-restaurant-hotel'],
  },
  {
    slug: 'chocolat-cafe-restaurant-hotel',
    titre: 'Le petit chocolat servi avec le café : un détail qui compte pour les restaurants et hôtels',
    titreSeo: 'Chocolat pour café : restaurants, hôtels et bars',
    description:
      'Pourquoi servir un petit chocolat avec le café, quel format choisir, emballé ou non ? Le guide des professionnels de la restauration et de l’hôtellerie.',
    extrait:
      'Servi avec l’expresso, glissé sur l’oreiller ou offert à l’accueil : pourquoi la mignardise chocolatée marque vos clients, et comment bien la choisir.',
    categorie: 'Professionnels',
    datePublication: '2026-10-19',
    image: {
      src: '/images/accueil/tasse-cafe-chocolat.webp',
      alt: 'Tasse de café accompagnée d’un petit chocolat emballé individuellement',
      width: 1536,
      height: 1024,
    },
    tempsLectureMin: 6,
    motsCles: [
      'chocolat pour café',
      'chocolat restaurant',
      'chocolat hôtel',
      'chocolat emballé individuellement',
      'mignardise café',
    ],
    liens: ['comment-conserver-le-chocolat', 'super-comice-morteau-2026'],
  },
]

/** Articles du plus récent au plus ancien (ordre de déclaration à date égale). */
export const articles: ArticleMeta[] = ARTICLES.map((a, i) => ({ a, i }))
  .sort((x, y) => y.a.datePublication.localeCompare(x.a.datePublication) || x.i - y.i)
  .map(({ a }) => a)

export function getArticle(slug: string): ArticleMeta | undefined {
  return articles.find((a) => a.slug === slug)
}

export function produitDe(article: ArticleMeta): ProduitVitrine {
  return article.produit ?? (article.categorie === 'Professionnels' ? 'gammes-pro' : 'belles-comtoises')
}

export function articlesLies(article: ArticleMeta, max = 2): ArticleMeta[] {
  const lies = (article.liens ?? []).map(getArticle).filter((a): a is ArticleMeta => !!a)
  const autres = articles.filter((a) => a.slug !== article.slug && !lies.includes(a))
  return [...lies, ...autres].slice(0, max)
}

export function formatDateArticle(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`)
  )
}
