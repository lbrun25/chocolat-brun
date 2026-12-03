import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Que servir avec le café au restaurant ?',
    reponse:
      'Les cinq solutions courantes sont le biscuit sec emballé, le petit chocolat emballé, la confiserie enrobée (orangette, grains de café enrobés de chocolat), la mignardise faite maison et, dans un café de comptoir, rien du tout. Le choix dépend du temps que l’équipe peut y consacrer, de la place en réserve et de l’image que l’établissement veut laisser.',
  },
  {
    question: 'Est-on obligé de servir quelque chose avec le café ?',
    reponse:
      'Non, c’est un usage, pas une obligation. Beaucoup de bistrots servent l’expresso seul au comptoir. En salle, après un repas, la petite douceur est devenue courante en France, et son absence se remarque davantage dans un restaurant de cuisine que dans un café.',
  },
  {
    question: 'Biscuit ou chocolat avec le café : que choisir ?',
    reponse:
      'Le biscuit sec emballé est simple et se garde facilement, mais il est très répandu et passe souvent inaperçu. Le petit chocolat emballé demande autant de temps au service, se remarque davantage et s’accorde naturellement avec l’amertume de l’expresso. Un petit beurre en chocolat réunit les deux : la forme du biscuit, le goût du chocolat.',
  },
  {
    question: 'Que servir avec un déca, un thé ou une infusion ?',
    reponse:
      'La même pièce que pour le café convient le plus souvent. Avec un thé ou une infusion, une note d’agrume comme l’orangette enrobée de chocolat noir s’accorde mieux qu’un chocolat au café. Les grains de café enrobés sont à réserver aux vrais cafés.',
  },
]

export default function QueServirAvecLeCafeRestaurant() {
  return (
    <>
      <p className="lead">
        Au restaurant, on sert le plus souvent avec le café l’une de ces cinq choses : un biscuit sec emballé, un petit
        chocolat emballé, une confiserie enrobée de chocolat (orangette, grains de café), une mignardise faite en cuisine,
        ou rien du tout. Aucune n’est la bonne pour tous : tout dépend du temps que l’équipe peut y consacrer pendant le
        service, de la place en réserve et du souvenir que vous voulez laisser au client.
      </p>

      <h2>Comment choisir ce que l’on sert avec le café ?</h2>
      <p>
        Avant de comparer les produits, posez-vous cinq questions. Elles départagent presque toujours les options.
      </p>
      <ol>
        <li>
          <strong>Qui pose la pièce sur la soucoupe ?</strong> Si c’est le barista en plein coup de feu, il lui faut un
          geste, pas une préparation.
        </li>
        <li>
          <strong>Où la stocke-t-on ?</strong> Près de la machine, il fait chaud ; en cuisine, il y a des odeurs et de
          l’humidité. Ce qui ne supporte ni l’un ni l’autre doit être protégé.
        </li>
        <li>
          <strong>Que devient une pièce non servie ?</strong> Une pièce emballée retourne en réserve ; une mignardise
          maison se jette le soir.
        </li>
        <li>
          <strong>Le résultat est-il le même tous les jours ?</strong> Le client qui revient s’attend à retrouver la même
          attention, quel que soit le serveur.
        </li>
        <li>
          <strong>Qu’est-ce que la pièce dit de la maison ?</strong> Un biscuit que l’on trouve partout ne dit rien ; une
          forme reconnaissable ou une fabrication artisanale, si.
        </li>
      </ol>

      <h2>Le biscuit sec emballé : la solution la plus répandue</h2>
      <p>
        Petit biscuit caramélisé de type spéculoos, sablé ou galette au beurre : c’est l’accompagnement le plus courant en
        France, des brasseries aux distributeurs. Il se commande facilement, ne craint pas la chaleur du comptoir et se
        garde longtemps dans son sachet.
      </p>
      <p>
        Sa limite tient à son succès : le client l’a déjà vu ailleurs, souvent le jour même. Il remplit la soucoupe sans
        laisser de souvenir. Il convient bien à un café de passage, à un bar ou à une cafétéria, moins à une table qui
        soigne sa fin de repas.
      </p>

      <h2>Le petit chocolat emballé : le classique du restaurant</h2>
      <p>
        Le chocolat est l’accompagnement attendu d’un café pris après le repas : son amertume et celle de l’expresso se
        répondent, et une bouchée suffit. Emballé un par un, il se pose en un geste, ne se salit pas et ne prend pas les
        odeurs de la cuisine. Notre article sur{' '}
        <Link href="/blog/chocolat-cafe-restaurant-hotel">le petit chocolat servi avec le café</Link> détaille le poids
        et le format à viser.
      </p>
      <p>
        Pour qu’il se remarque, misez sur la forme. Les{' '}
        <Link href="/poissons">petits poissons en chocolat</Link> de Mélanie et Cédric Brun, moulés et emballés dans
        l’atelier de Charquemont (Doubs), et leurs{' '}
        <Link href="/petits-beurres">petits beurres en chocolat</Link>, qui reprennent la silhouette dentelée du biscuit,
        sont pensés pour la soucoupe d’un restaurant ou d’un hôtel : une bouchée de 4 g ou de 6 g, emballée
        individuellement, en lait, noir, noir au café ou blanc.
      </p>

      <Figure
        src="/images/petits-beurres/ambiance.jpg"
        alt="Petits beurres en chocolat empilés entre une tasse de thé et une tasse d’expresso, avec un chocolat dans son sachet brun marqué « Chocolat » et des grains de café sur la table"
        width={1400}
        height={417}
        legende="Petit beurre en chocolat, sachet individuel, grains de café : trois façons d’accompagner un café ou un thé."
      />

      <h2>Orangettes et grains de café enrobés : pour une carte plus soignée</h2>
      <p>
        Entre le chocolat et la pâtisserie, la confiserie enrobée apporte une note différente. L’orangette, écorce
        d’orange confite enrobée de chocolat noir, ajoute de la fraîcheur après un repas riche et accompagne aussi bien
        le thé que le café. Les grains de café enrobés de chocolat noir prolongent l’arôme de l’expresso et plaisent aux
        amateurs de café serré ; pour choisir selon le café servi, voyez notre guide de{' '}
        <Link href="/blog/chocolat-et-cafe-accords">l’accord café chocolat</Link>.
      </p>
      <p>
        Les deux se gardent bien et se servent sans préparation, à condition d’être emballés. En vrac dans un bocal, ils
        se manipulent à la main ou à la pince, blanchissent à l’air et prennent l’humidité : c’est le sachet individuel
        qui les rend praticables en salle.
      </p>

      <h2>La mignardise maison : un vrai dessert, un vrai travail</h2>
      <p>
        Petit sablé, financier, truffe roulée en cuisine : la mignardise faite maison dit le plus clairement « ici, on
        cuisine ». C’est le choix des tables gastronomiques, qui servent souvent un assortiment complet de petits fours
        avec le café.
      </p>
      <p>Elle a un prix en organisation, qu’il faut regarder en face :</p>
      <ul>
        <li>du temps de production chaque jour, pris sur la mise en place ;</li>
        <li>une tenue courte : ce qui n’est pas servi le soir est perdu ;</li>
        <li>une régularité qui dépend de la personne en poste ;</li>
        <li>un dressage à l’assiette, qui ralentit l’envoi des cafés en fin de service.</li>
      </ul>
      <p>
        Si votre carte propose déjà un café gourmand, c’est là que la mignardise maison trouve toute sa place ; notre
        article sur{' '}
        <Link href="/blog/mignardises-cafe-gourmand-restaurant">la composition du café gourmand</Link> en donne les
        repères. Pour le café simple, beaucoup d’établissements préfèrent une pièce prête à servir.
      </p>

      <h2>Et si l’on ne sert rien avec le café ?</h2>
      <p>
        C’est un choix possible, et parfois le plus juste. Au comptoir d’un bistrot, l’expresso se boit vite et seul. Mieux
        vaut ne rien servir qu’une pièce terne, cassée ou blanchie par la chaleur de la machine : elle fait plus de tort
        que l’absence de douceur. En salle, après un repas, le café nu est en revanche plus souvent ressenti comme un
        oubli.
      </p>

      <h2>Quelle solution pour quel établissement ?</h2>
      <ul>
        <li>
          <strong>Café de comptoir, bar</strong> : rien, ou un biscuit sec emballé. Le geste doit être instantané.
        </li>
        <li>
          <strong>Brasserie, restaurant du midi</strong> : un petit chocolat emballé, posé en un geste même au plus fort
          du service. Une forme reconnaissable distingue l’adresse de la brasserie d’à côté.
        </li>
        <li>
          <strong>Restaurant de cuisine traditionnelle ou de terroir</strong> : un chocolat artisanal dont vous pouvez dire
          d’où il vient, ou une orangette pour finir sur une note fraîche.
        </li>
        <li>
          <strong>Table gastronomique</strong> : mignardises maison, éventuellement complétées par une confiserie
          enrobée qui ne demande rien à la pâtisserie.
        </li>
        <li>
          <strong>Hôtel, bar d’hôtel, salon de thé</strong> : une pièce qui convient au thé comme au café, l’orangette ou
          le petit chocolat au lait, que l’on peut aussi laisser au client qui l’emporte.
        </li>
      </ul>

      <h2>Comment nos gammes pros répondent à chaque besoin</h2>
      <p>
        Nous fabriquons dans l’atelier de Charquemont quatre gammes pensées pour la soucoupe, toutes emballées
        individuellement, à choisir selon ce que vous voulez que le client retienne :
      </p>
      <ul>
        <li>
          <strong>Les <Link href="/poissons">petits poissons</Link></strong>, la bouchée polyvalente : quatre recettes,
          du lait « fondant et généreux » au noir « puissant et équilibré », pour varier sans changer de format.
        </li>
        <li>
          <strong>Les <Link href="/petits-beurres">petits beurres en chocolat</Link></strong>, pour l’établissement qui
          servait un biscuit et veut garder le clin d’œil, avec le goût du chocolat en plus.
        </li>
        <li>
          <strong>Les <Link href="/orangettes">orangettes</Link></strong>, enrobées de chocolat noir, pour les cartes qui
          servent aussi du thé et les fins de repas copieuses.
        </li>
        <li>
          <strong>Les <Link href="/grains-de-cafe">grains de café enrobés</Link></strong>, trois par sachet, pour les
          maisons qui soignent leur expresso.
        </li>
      </ul>
      <p>
        Rien à préparer ni à dresser : la pièce passe du carton à la soucoupe. Les quatre gammes peuvent se combiner, par
        exemple un poisson avec l’expresso et une orangette avec le thé.
      </p>

      <Encadre titre="Commander pour votre établissement">
        <p>
          Les tarifs sont réservés aux professionnels : créez votre compte avec le SIRET de votre établissement, puis
          commandez en ligne, livraison en France métropolitaine. Pour voir comment nous moulons et emballons chaque
          pièce, faites un tour dans <Link href="/galerie">la galerie de l’atelier</Link>.
        </p>
      </Encadre>
    </>
  )
}
