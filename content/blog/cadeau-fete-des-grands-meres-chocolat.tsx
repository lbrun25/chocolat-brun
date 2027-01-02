import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel cadeau offrir pour la fête des grands-mères ?',
    reponse:
      'Un moment passé avec elle, un petit mot ou un dessin des petits-enfants, et une attention qui lui ressemble : des fleurs de saison, un livre, une gourmandise qu’elle aime. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), sont un cadeau de fête des grands-mères tout trouvé pour une mamie gourmande : une réglette de 6 pour elle seule, une boîte de 12 pour le goûter avec ses amies.',
  },
  {
    question: 'Quel petit cadeau un enfant peut-il faire à sa grand-mère ?',
    reponse:
      'Un cadeau qu’il a fait ou choisi lui-même : un dessin, une carte découpée et collée, un pot de fleurs qu’il a planté, une récitation apprise pour l’occasion. Un adulte peut compléter avec une petite gourmandise que l’enfant remet en main propre.',
  },
  {
    question: 'Peut-on offrir un seul cadeau aux deux grands-parents ?',
    reponse:
      'Oui, surtout si votre grand-mère vit en couple et qu’elle partage tout avec son mari. Mais le jour de sa fête, l’attention doit rester la sienne : adressez la carte à son nom et choisissez un cadeau selon ses goûts à elle, quitte à ce qu’il se partage ensuite.',
  },
  {
    question: 'Quel cadeau pour une arrière-grand-mère ?',
    reponse:
      'Privilégiez la visite et les nouvelles : des photos imprimées de ses arrière-petits-enfants, un dessin à afficher, un moment à lui raconter la famille. Si vous ajoutez une gourmandise, choisissez un petit format, facile à ouvrir et à partager avec ses visiteurs.',
  },
]

export default function CadeauFeteDesGrandsMeresChocolat() {
  return (
    <>
      <p className="lead">
        Pour la fête des grands-mères, le cadeau qui touche le plus associe trois choses : un moment passé avec elle, une
        attention faite ou choisie par les petits-enfants, et un petit plaisir à son goût. Inutile de dépenser beaucoup :
        une grand-mère retient la visite, le dessin et le fait qu’on ait pensé à ce qu’elle aime. Voici des idées classées
        selon l’âge des petits-enfants, la place d’une gourmandise et les cadeaux qui tombent à plat.
      </p>

      <h2>Quel cadeau offrir à sa grand-mère pour la fête des grands-mères ?</h2>
      <p>
        Partez d’elle, pas du rayon « mamie » des magasins. Demandez-vous ce qu’elle fait de ses journées, ce qu’elle
        raconte quand on l’appelle, ce qu’elle prépare quand vous venez. Les idées suivantes conviennent à la plupart des
        grands-mères :
      </p>
      <ol>
        <li>
          <strong>Un après-midi réservé pour elle</strong> : une promenade, une sortie au marché, un déjeuner dans le
          restaurant qu’elle aime, ou simplement un goûter chez elle sans regarder l’heure.
        </li>
        <li>
          <strong>Sa recette, cuisinée ensemble</strong> : demandez-lui de vous apprendre le gâteau ou le plat qui a
          marqué votre enfance, et prenez des photos de chaque étape. Elle transmet, vous apprenez, et le résultat se
          mange le jour même.
        </li>
        <li>
          <strong>Des fleurs ou une plante de saison</strong>, de préférence en pot si elle aime jardiner : elle les verra
          durer plus longtemps qu’un bouquet.
        </li>
        <li>
          <strong>Une gourmandise qu’elle ne s’achète pas</strong> : beaucoup de grands-mères gardent toujours une boîte
          de chocolats dans le buffet pour les petits-enfants. Lui en offrir une à son tour inverse les rôles. Pour une
          grand-mère gourmande, une réglette de{' '}
          <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link>, petites vaches montbéliardes en chocolat
          praliné noisette, se garde pour elle ou s’ouvre avec ceux qui passent.
        </li>
        <li>
          <strong>Un livre ou un abonnement</strong> dans ce qui la passionne : mots croisés, jardinage, histoire de sa
          région, romans en gros caractères si elle les préfère.
        </li>
        <li>
          <strong>Une photo récente de toute la famille</strong>, encadrée ou imprimée en grand, à poser là où elle
          reçoit.
        </li>
      </ol>

      <h2>Quel cadeau selon l’âge des petits-enfants ?</h2>
      <p>
        La fête des grands-mères est l’une des rares occasions où le cadeau vient d’abord des petits-enfants. Ce qu’ils
        peuvent offrir change beaucoup avec l’âge :
      </p>
      <ul>
        <li>
          <strong>Avant 6 ans</strong> : une empreinte de main peinte, un collage, un pot de fleurs décoré. L’enfant
          remet le cadeau lui-même, c’est ce qui compte. Un adulte peut y joindre une petite boîte de chocolats que
          l’enfant tend à sa grand-mère.
        </li>
        <li>
          <strong>De 6 à 11 ans</strong> : une carte écrite seul, une poésie apprise par cœur, un petit carnet où
          l’enfant pose des questions à sa grand-mère sur son enfance, pour qu’elle y réponde ensemble avec lui.
        </li>
        <li>
          <strong>Adolescent</strong> : son temps, surtout. Passer l’après-midi avec elle, l’aider à régler son
          téléphone, lui montrer comment regarder les photos de famille sur un écran si elle le souhaite.
        </li>
        <li>
          <strong>Petit-enfant adulte</strong> : l’inviter, venir avec ses propres enfants, ou faire livrer chez elle un
          cadeau si la distance empêche la visite. Notre article sur le{' '}
          <Link href="/blog/cadeau-noel-grands-parents-a-distance">cadeau pour des grands-parents éloignés</Link> détaille
          comment organiser l’envoi.
        </li>
      </ul>

      <h2>Quelle gourmandise choisir pour une grand-mère ?</h2>
      <p>
        Une gourmandise plaît presque toujours, à condition de partir de ses goûts réels. Trois questions aident à
        choisir :
      </p>
      <ul>
        <li>
          <strong>Que prend-elle avec le café ?</strong> Une grand-mère qui prend un chocolat noir après le repas ne
          réagira pas comme celle qui garde des bonbons au lait pour le goûter. Notre article sur la{' '}
          <Link href="/blog/difference-chocolat-noir-lait-blanc">différence entre chocolat noir, au lait et blanc</Link>{' '}
          aide à deviner ses préférences.
        </li>
        <li>
          <strong>Vit-elle seule ou reçoit-elle souvent ?</strong> Seule, un petit format lui évite d’avoir une boîte
          ouverte pendant des semaines. Si elle accueille ses amies, son club ou ses voisins, un format à partager fera
          davantage plaisir.
        </li>
        <li>
          <strong>Est-ce facile à ouvrir ?</strong> Un emballage simple et une boîte qui se referme valent mieux qu’un
          paquet noué de toutes parts.
        </li>
      </ul>
      <p>
        Vous pouvez aussi transformer la gourmandise en jeu : lors de la visite, goûtez ensemble plusieurs chocolats et
        demandez à chacun, petits-enfants compris, de deviner lequel est lequel. Notre guide pour{' '}
        <Link href="/blog/degustation-chocolat-a-la-maison">organiser une dégustation de chocolat chez soi</Link> donne
        l’ordre à suivre et les questions à poser.
      </p>

      <h2>Pourquoi des vaches en chocolat pour la fête des grands-mères ?</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric
        Brun à Charquemont (Doubs), sont un cadeau de fête des grands-mères qui fait sourire avant même d’être goûté.
      </p>

      <Figure
        src="/images/comtoises/coffret-6-ouvert.jpg"
        alt="Réglette de six Belles Comtoises ouverte sur l’herbe : six petites vaches couchées en chocolat noir, au lait, blanc et caramel, alignées dans l’étui blanc, couvercle à taches brunes posé en travers"
        width={1200}
        height={1600}
        ajustement="contain"
        legende="La réglette de 6 ouverte : de quoi goûter plusieurs recettes avec elle."
      />

      <ul>
        <li>
          <strong>Une forme qui amuse toutes les générations</strong> : la silhouette de vache couchée plaît aux
          petits-enfants qui la tendent comme à la grand-mère qui la reçoit. Pour une mamie qui a grandi près des fermes
          ou qui aime le Haut-Doubs, c’est aussi un clin d’œil à la montbéliarde.
        </li>
        <li>
          <strong>Quatre recettes pour trouver la sienne</strong> : lait « fondant et lacté », noir « intense et
          cacaoté », blanc « doux et vanillé », caramel « biscuité et caramélisé », sous un chocolat pur beurre de cacao.
        </li>
        <li>
          <strong>Le format selon sa vie</strong> : la réglette de 6, notre petit format, pour une grand-mère qui vit
          seule ; la boîte de 12, notre format découverte, pour le goûter avec ses amies ; la boîte de 20, notre grand
          format, si toute la famille se retrouve chez elle ce jour-là.
        </li>
        <li>
          <strong>Livrées chez elle</strong> : au paiement, saisissez son nom et son adresse, et le coffret part en
          Colissimo avec suivi, en France métropolitaine. Les colis sont préparés du mercredi au vendredi : commandez
          tôt pour qu’il arrive avant sa fête.
        </li>
        <li>
          <strong>Un produit d’atelier</strong> : chaque vache est moulée, enrobée et emballée dans notre atelier de
          Charquemont.
        </li>
      </ul>

      <Encadre titre="Le bon réflexe">
        Si le coffret est livré, prévenez votre grand-mère qu’un colis va arriver, puis appelez-la quand il est remis :
        vous l’ouvrirez « ensemble » au téléphone, et elle vous dira quelle vache elle a goûtée en premier.
      </Encadre>

      <h2>Quels cadeaux éviter pour la fête des grands-mères ?</h2>
      <p>
        Certains cadeaux partent d’une bonne intention mais tombent à plat. Mieux vaut les écarter :
      </p>
      <ul>
        <li>
          <strong>Les objets « meilleure mamie du monde »</strong> fabriqués en série : mugs, coussins, plaques
          décoratives. Elle en a souvent déjà, et ils ne disent rien de vous.
        </li>
        <li>
          <strong>Le cadeau qui rappelle l’âge</strong> : un objet pratique lié à la vieillesse se choisit avec elle, à un
          autre moment, pas le jour de sa fête.
        </li>
        <li>
          <strong>L’appareil qu’elle n’a pas demandé</strong> : un écran ou un gadget connecté finit au fond d’un
          tiroir si personne ne prend le temps de lui montrer comment s’en servir.
        </li>
        <li>
          <strong>La quantité démesurée</strong> : pour une grand-mère qui vit seule, trois boîtes de chocolats sont un
          souci, pas un cadeau. Accordez-vous entre cousins pour ne pas offrir la même chose.
        </li>
      </ul>
      <p>
        Le plus sûr reste de combiner une visite, un mot des petits-enfants et une attention qui lui ressemble : c’est
        cela qu’elle racontera à ses amies la semaine suivante.
      </p>
    </>
  )
}
