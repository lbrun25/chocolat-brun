import Link from 'next/link'
import { Cta, Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'
import { CONDITIONNEMENT } from '@/lib/catalogue'

export const faq: QuestionFaq[] = [
  {
    question: 'Combien de mignardises sucrées prévoir par personne pour un cocktail ?',
    reponse:
      'Les cartes de traiteurs comptent le plus souvent trois à quatre pièces sucrées par personne quand un dessert ou un buffet salé copieux les précède, et davantage quand le sucré constitue à lui seul la fin de la réception, comme lors d’un vin d’honneur. Ce sont des usages de la profession, pas une norme : la durée de l’événement et l’heure comptent autant que le nombre d’invités.',
  },
  {
    question: 'Comment empêcher le chocolat de fondre sur un buffet ?',
    reponse:
      'Le sortir par petites quantités et réapprovisionner souvent, le placer loin des réchauds, des lampes et des fenêtres au soleil, et préférer des pièces emballées individuellement, qui supportent mieux d’attendre sur un plateau qu’un chocolat nu ou une ganache.',
  },
  {
    question: 'Quels chocolats un traiteur peut-il proposer avec le café d’un buffet ?',
    reponse:
      'Des pièces qui se prennent à la main, une par une, sans pince ni assiette : petits chocolats moulés, biscuits en chocolat, orangettes, grains de café enrobés. Les petits poissons, petits beurres en chocolat, orangettes et grains de café de Mélanie et Cédric Brun, fabriqués et emballés un par un dans leur atelier de Charquemont (Doubs), sont réservés aux professionnels et pensés pour ce type de service.',
  },
  {
    question: 'Faut-il des mignardises emballées pour un cocktail ?',
    reponse:
      'Pas pour tout le plateau sucré : les mignardises fraîches (tartelettes, choux, verrines) restent nues et se servent vite. L’emballage individuel est utile pour ce qui reste longtemps à disposition, comme le poste café en libre-service, la table d’accueil ou l’attention remise au départ des invités.',
  },
]

export default function MignardiseTraiteurBuffetChocolat() {
  return (
    <>
      <p className="lead">
        Sur un buffet ou un cocktail, le chocolat se place à trois endroits : dans le plateau de mignardises du
        dessert, au poste café en fin de réception, et parfois dans une petite attention remise au départ. Les cartes de
        traiteurs comptent en général trois à quatre pièces sucrées par personne après un repas, davantage quand le
        sucré fait seul la fin de l’événement. La difficulté n’est pas le goût mais la tenue : un chocolat attend plus
        longtemps sur une nappe que dans une assiette de restaurant. Voici comment l’intégrer, le chiffrer et le faire
        tenir.
      </p>

      <h2>Où placer le chocolat dans un buffet ou un cocktail traiteur ?</h2>
      <p>
        Un traiteur ne sert pas comme un restaurant : les invités se servent seuls, debout, sur une longue durée, et la
        salle n’est pas toujours la sienne. Le chocolat y trouve trois places distinctes.
      </p>
      <ul>
        <li>
          <strong>Le plateau de mignardises</strong>, au moment du dessert : tartelettes, choux, macarons, verrines, et
          une ou deux bouchées chocolatées pour ceux qui préfèrent le cacao au fruit.
        </li>
        <li>
          <strong>Le poste café</strong>, en libre-service : thermos ou machine, tasses, sucre, et une coupelle de petits
          chocolats. C’est la place la plus courante du chocolat dans les cartes de traiteurs, et celle qu’on soigne le
          moins.
        </li>
        <li>
          <strong>L’attention de départ</strong>, posée sur la table du vestiaire ou glissée dans un sac : une pièce
          emballée que l’invité emporte.
        </li>
      </ul>
      <p>
        Les deux dernières places demandent une pièce qui se prend à la main et peut attendre des heures sans perdre son
        aspect. C’est le rôle des chocolats emballés individuellement, comme les{' '}
        <Link href="/poissons">petits poissons en chocolat</Link> de Mélanie et Cédric Brun, moulés et emballés un par
        un dans leur atelier de Charquemont (Doubs) et vendus aux professionnels en quatre recettes : lait, noir, noir au
        café et blanc.
      </p>

      <h2>Combien de mignardises chocolat prévoir par personne ?</h2>
      <p>
        Il n’existe pas de norme. Les repères ci-dessous sont ceux qu’on retrouve le plus souvent dans les cartes de
        traiteurs ; ajustez-les à votre clientèle.
      </p>
      <ul>
        <li>
          <strong>Buffet ou repas suivi d’un dessert</strong> : trois pièces sucrées par personne, dont une ou deux au
          chocolat.
        </li>
        <li>
          <strong>Vin d’honneur ou cocktail où le sucré clôt la réception</strong> : quatre à six pièces sucrées par
          personne.
        </li>
        <li>
          <strong>Cocktail dînatoire de deux à trois heures</strong> : on raisonne en pièces par heure, le sucré
          représentant une part du total, servie en dernier.
        </li>
        <li>
          <strong>Poste café</strong> : une pièce par café servi, et l’on compte qu’une partie des invités reprend un
          café en fin de soirée.
        </li>
      </ul>
      <p>
        Un exemple chiffré, avec des données fictives pour poser le calcul : pour un buffet de cent vingt personnes, où
        l’on estime que trois invités sur quatre prennent un café et qu’un sur trois en reprend un second, le poste café
        demande environ cent vingt pièces. Avec une marge pour les invités qui en prennent deux, un carton de{' '}
        {CONDITIONNEMENT} pièces couvre l’événement, et le reste sert au suivant.
      </p>

      <Figure
        src="/images/orangettes/orangette-hero.jpg"
        alt="Deux orangettes enrobées de chocolat noir, l’une dans son sachet transparent, l’autre debout à côté, avec des quartiers d’orange et des éclats de chocolat sur une table en bois"
        width={766}
        height={1081}
        legende="L’orangette dans son sachet individuel : une pièce qui attend sur le buffet sans s’abîmer ni coller aux doigts."
      />

      <h2>Quels chocolats nos gammes pros apportent à un buffet traiteur ?</h2>
      <p>
        Nos quatre gammes professionnelles sont emballées une par une dans l’atelier de Charquemont. Chacune a sa place
        dans un événement.
      </p>
      <h3>Les petits poissons, pour le poste café</h3>
      <p>
        Une bouchée de chocolat moulé, en quatre recettes. En mélangeant les couleurs dans la coupelle, chaque invité
        trouve la sienne : le noir pour l’amateur de cacao, le lait ou le blanc pour les plus jeunes, le noir au café
        pour aller avec l’expresso.
      </p>
      <h3>Les petits beurres en chocolat, pour les pauses et les goûters</h3>
      <p>
        Les <Link href="/petits-beurres">petits beurres en chocolat</Link> reprennent la forme du biscuit, mais tout en
        chocolat. Ils font sourire sur une pause d’après-midi, un goûter d’anniversaire ou un buffet familial, là où un
        biscuit sec serait attendu.
      </p>
      <h3>Les orangettes, pour les réceptions plus habillées</h3>
      <p>
        Écorce d’orange confite enrobée de chocolat noir : la pièce qui donne un air de fête au café d’un mariage ou d’un
        dîner de gala. Leur forme allongée se range bien en rangs serrés sur un plateau.
      </p>
      <h3>Les grains de café enrobés, pour les cocktails de bar</h3>
      <p>
        Les <Link href="/grains-de-cafe">grains de café enrobés de chocolat noir</Link>, en sachet de trois grains, se
        glissent sur une sous-tasse ou dans un bol près de la machine, et accompagnent aussi un digestif.
      </p>

      <h2>Comment faire tenir le chocolat sur un buffet ?</h2>
      <p>
        Une réception dure souvent trois heures ou plus, dans une salle chauffée par la foule et les réchauds. Quelques
        règles simples évitent les pièces ternes ou ramollies.
      </p>
      <ul>
        <li>
          <strong>Sortir peu, réapprovisionner souvent</strong> : une coupelle remplie au tiers et remise à niveau toutes
          les demi-heures, plutôt qu’un saladier plein dès l’ouverture.
        </li>
        <li>
          <strong>Éloigner des sources de chaleur</strong> : chafing-dishes, lampes chauffantes, baies vitrées en plein
          soleil, machine à café. Le poste café et le chocolat peuvent être voisins, pas collés.
        </li>
        <li>
          <strong>En extérieur, rester à l’ombre</strong> et garder la réserve en glacière ou dans le véhicule ventilé,
          jamais sous une tonnelle exposée.
        </li>
        <li>
          <strong>Transporter à part</strong> : le carton de chocolats voyage loin des plats chauds et se décharge en
          dernier.
        </li>
      </ul>
      <p>
        Pour la température de stockage entre deux prestations, reportez-vous à{' '}
        <Link href="/blog/comment-conserver-le-chocolat">notre guide de conservation du chocolat</Link>.
      </p>

      <h2>Mignardise fraîche ou chocolat emballé : que choisir ?</h2>
      <p>
        Les deux se complètent. La mignardise fraîche, faite par le traiteur, porte sa signature et se sert au moment du
        dessert, en un passage. Le chocolat emballé, lui, couvre ce qui dure : la table d’accueil, le poste café ouvert
        toute la soirée, l’attention de départ, la pause d’une journée d’étude. Il se prend sans pince ni assiette, ne
        se salit pas quand les invités piochent, et ce qui n’a pas été sorti reste dans son carton pour la prestation
        suivante.
      </p>
      <p>
        Pour composer l’assiette de mignardises d’un restaurant, voyez{' '}
        <Link href="/blog/mignardises-cafe-gourmand-restaurant">notre article sur le café gourmand</Link> ; pour la
        période des réveillons, <Link href="/blog/menu-de-fetes-restaurant-attention-clients">notre guide des menus
        de fêtes</Link>.
      </p>

      <h2>Comment présenter les chocolats d’un poste café ?</h2>
      <ul>
        <li>
          <strong>Une coupelle par recette</strong>, ou un mélange de couleurs dans une seule : le contraste noir, lait,
          blanc se voit de loin.
        </li>
        <li>
          <strong>Un petit carton</strong> indiquant les recettes, rédigé comme la carte du traiteur, pour que l’invité
          choisisse sans ouvrir.
        </li>
        <li>
          <strong>À hauteur de main</strong>, juste après les tasses, pour que le geste suive naturellement celui du
          café.
        </li>
      </ul>

      <Encadre titre="Commander pour vos réceptions" sombre>
        <p>
          Petits poissons, petits beurres et orangettes sont vendus aux traiteurs par cartons de {CONDITIONNEMENT} pièces,
          emballées une par une dans l’atelier de Mélanie et Cédric Brun à Charquemont et livrées en France
          métropolitaine. Créez votre compte avec le SIRET de votre entreprise pour voir les tarifs et commander en ligne.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Cta href="/poissons" clair>
            Découvrir les poissons
          </Cta>
          <Cta href="/professionnels" clair>
            Toutes les gammes pros
          </Cta>
        </div>
      </Encadre>
    </>
  )
}
