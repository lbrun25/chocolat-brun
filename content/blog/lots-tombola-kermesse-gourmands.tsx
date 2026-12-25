import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quels lots gourmands mettre dans une tombola d’association ?',
    reponse:
      'Des lots qui se gardent quelques semaines sans réfrigérateur et plaisent à tous les âges : paniers de produits locaux, boîtes de chocolats, biscuits, confitures, café, bons pour un repas chez un restaurateur du village. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), font un lot de tombola qui se remarque sur la table : la boîte de 30 pour un gros lot, la réglette de 6 pour les petits lots.',
  },
  {
    question: 'Combien de lots prévoir pour une tombola ou une kermesse ?',
    reponse:
      'Partez du nombre de tickets que vous pensez vendre, puis décidez combien de gagnants vous voulez : peu de gagnants donnent de beaux lots mais beaucoup de déçus, beaucoup de gagnants obligent à multiplier les petits lots. Une pyramide simple fonctionne bien : un ou deux gros lots, une poignée de lots moyens, et une majorité de petits lots.',
  },
  {
    question: 'Comment présenter les lots d’une tombola sur un stand ?',
    reponse:
      'Exposez le gros lot en hauteur et bien éclairé, les lots moyens devant, les petits lots regroupés dans des corbeilles. Numérotez chaque lot avec une étiquette visible et affichez la liste à côté de la vente des tickets : on achète plus volontiers quand on voit ce qu’on peut gagner.',
  },
  {
    question: 'Peut-on mettre du chocolat en lot pour une kermesse de juin ?',
    reponse:
      'Oui, à condition de le protéger de la chaleur jusqu’au tirage : gardez les boîtes dans une pièce fraîche ou une glacière sans contact direct avec la glace, et n’exposez sur la table qu’un exemplaire ou une photo. Remettez le chocolat au gagnant au moment du tirage plutôt que de le laisser au soleil tout l’après-midi.',
  },
]

export default function LotsTombolaKermesseGourmands() {
  return (
    <>
      <p className="lead">
        Pour composer les lots d’une tombola, d’une kermesse ou d’un loto associatif, misez sur une pyramide simple :
        un gros lot qui fait vendre les tickets, quelques lots moyens, et beaucoup de petits lots pour que le plus
        grand nombre reparte content. Les lots gourmands, paniers garnis, boîtes de chocolats, produits du coin, ont
        l’avantage de plaire à tous les âges et de ne jamais finir au fond d’un placard.
      </p>

      <h2>Comment organiser les lots d’une tombola : gros lots, lots moyens, petits lots ?</h2>
      <p>
        Une tombola réussie se pense comme une affiche : le gros lot attire l’œil, le reste rassure sur ses chances.
        Avant de chercher le moindre lot, posez trois chiffres sur une feuille : le nombre de tickets que vous espérez
        vendre, le nombre de gagnants souhaité, et le budget ou les dons dont vous disposez.
      </p>
      <ul>
        <li>
          <strong>Le ou les gros lots</strong> : ce qu’on annonce sur l’affiche et dans le bulletin de l’école. Un
          objet désirable, un week-end, un bon pour un repas, un grand panier garni.
        </li>
        <li>
          <strong>Les lots moyens</strong> : cinq à dix lots qui donnent envie sans faire concurrence au premier. Un
          coffret gourmand, une plante, un jeu de société, un livre.
        </li>
        <li>
          <strong>Les petits lots</strong> : la grande masse, qui fait sourire les enfants et les grands-parents. Un
          petit format de chocolats, un pot de miel, un sachet de biscuits.
        </li>
      </ul>
      <p>
        Pour l’étage du milieu comme pour la base de la pyramide, un coffret de{' '}
        <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link>, petites vaches montbéliardes en chocolat, a
        l’avantage de se décliner : une réglette de 6 pour un petit lot, une boîte de 12 pour un lot moyen, et la boîte
        de 30 au milieu d’un panier pour le gros lot.
      </p>

      <h2>Quelles idées de lots gourmands pour une tombola ou une kermesse ?</h2>
      <p>
        Un bon lot gourmand se transporte facilement, tient plusieurs semaines entre la collecte et le tirage, et se
        partage à la maison. Cinq idées faciles à réunir :
      </p>
      <ol>
        <li>
          <strong>Le panier du terroir</strong>, composé avec les producteurs du canton : fromage affiné sous vide,
          saucisse fumée, miel, confiture, chocolats. C’est souvent le lot le plus photographié du stand.
        </li>
        <li>
          <strong>La boîte de chocolats</strong>, qui se garde sans réfrigérateur et plaît aux enfants comme aux
          adultes, à condition de la tenir à l’abri de la chaleur.
        </li>
        <li>
          <strong>Le bon pour un repas ou un goûter</strong> chez un restaurateur, un salon de thé ou une boulangerie
          de la commune : il ne prend pas de place sur la table, et le commerçant y gagne une visite.
        </li>
        <li>
          <strong>Le panier petit-déjeuner</strong> : café, confiture, biscuits, une tasse.
        </li>
        <li>
          <strong>Le lot « apéritif »</strong> : bocaux, gâteaux salés, planche à découper. Évitez l’alcool pour les
          tombolas d’école où les enfants tirent les tickets.
        </li>
      </ol>
      <p>
        Pour garnir un panier avec des spécialités de chez nous, notre sélection de{' '}
        <Link href="/blog/cadeau-gourmand-franche-comte">cadeaux gourmands de Franche-Comté</Link> donne des pistes
        de produits locaux qui se conservent bien.
      </p>

      <h2>Où trouver les lots d’une tombola d’association ?</h2>
      <p>
        La plupart des lots viennent de dons, le reste s’achète pour compléter. Organisez la collecte tôt, plusieurs
        semaines avant la fête.
      </p>
      <ul>
        <li>
          <strong>Les commerçants et artisans du village</strong> : passez les voir avec un courrier qui présente
          l’association, la date et l’usage de l’argent récolté. Proposez de citer leur nom sur la liste des lots.
        </li>
        <li>
          <strong>Les parents, adhérents et bénévoles</strong> : un appel dans le cahier de liaison ou la lettre de
          l’association fait souvent remonter des cadeaux neufs jamais utilisés.
        </li>
        <li>
          <strong>Les achats de l’association</strong> : réservez le budget au gros lot et aux petits lots, ceux
          qu’on ne reçoit presque jamais en don et dont il faut un grand nombre.
        </li>
      </ul>
      <p>
        Avant d’annoncer une tombola, renseignez-vous auprès de votre mairie sur les démarches à accomplir : les
        loteries sont encadrées, et les règles se vérifient avant d’imprimer les tickets.
      </p>

      <h2>Pourquoi les Belles Comtoises font de bons lots de tombola ?</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et
        Cédric Brun à Charquemont (Doubs), sont un lot de tombola qui attire l’attention sur la table : la forme de
        vache couchée amuse les enfants, l’étui blanc à taches brunes se voit de loin, et le chocolat pur beurre de
        cacao est moulé, enrobé et emballé dans notre atelier.
      </p>

      <Figure
        src="/images/comtoises/coffret-30-ouvert.jpg"
        alt="Boîte de trente Belles Comtoises ouverte posée sur l’herbe : cinq colonnes de six petites vaches couchées en chocolat au lait, caramel, blanc et noir, couvercle blanc à grandes taches brunes posé derrière"
        width={1086}
        height={1448}
        ajustement="contain"
        legende="La boîte de 30, notre très grand format : de quoi faire un gros lot à elle seule."
      />

      <p>Chaque format trouve sa place dans la pyramide des lots :</p>
      <ul>
        <li>
          <strong>Réglette de 6</strong>, notre petit format : un petit lot qui fait plaisir aux enfants, ou un lot
          de consolation pour les derniers tickets tirés.
        </li>
        <li>
          <strong>Boîte de 12</strong>, notre format découverte : un lot moyen, ou le complément d’un panier garni.
        </li>
        <li>
          <strong>Boîte de 20</strong>, notre grand format : un beau lot à lui seul pour une famille.
        </li>
        <li>
          <strong>Boîte de 30</strong>, notre très grand format : le cœur d’un gros lot, à poser au milieu du panier
          du terroir.
        </li>
      </ul>
      <p>
        Les quatre recettes sont mêlées dans chaque coffret, lait « fondant et lacté », noir « intense et cacaoté »,
        blanc « doux et vanillé », caramel « biscuité et caramélisé » : inutile de deviner les goûts du gagnant.
        L’association commande sur notre site, paie par carte, et reçoit ses coffrets en Colissimo avec suivi, en
        France métropolitaine. Les colis sont préparés du mercredi au vendredi : commandez quelques
        semaines avant la fête pour avoir le temps de composer les paniers.
      </p>

      <h2>Comment conserver les lots gourmands jusqu’au tirage ?</h2>
      <p>
        Entre la collecte et la fête, les lots passent souvent plusieurs semaines dans un garage, un placard d’école ou
        le coffre d’une voiture. Le chocolat demande un peu d’attention.
      </p>
      <ul>
        <li>
          <strong>Stockez au frais et au sec</strong>, à l’abri de la lumière, jamais près d’un radiateur ni contre
          une vitre.
        </li>
        <li>
          <strong>Le jour J, gardez les boîtes à l’ombre</strong> et n’exposez qu’un exemplaire ou une photo si la
          kermesse se tient dehors en plein été.
        </li>
        <li>
          <strong>Composez les paniers au dernier moment</strong> pour les produits frais, la veille au plus tôt.
        </li>
      </ul>
      <p>
        Les bonnes températures et les erreurs à éviter sont détaillées dans notre guide pour{' '}
        <Link href="/blog/comment-conserver-le-chocolat">bien conserver le chocolat</Link>.
      </p>

      <h2>Comment mettre en valeur les lots le jour de la tombola ?</h2>
      <ol>
        <li>
          <strong>Une liste numérotée</strong>, affichée près de la vente des tickets, avec le nom des donateurs :
          elle fait vendre et remercie les commerçants.
        </li>
        <li>
          <strong>Le gros lot en hauteur</strong>, sur une caisse recouverte d’une nappe, au centre du stand.
        </li>
        <li>
          <strong>Les petits lots dans des corbeilles</strong>, par thème : gourmand, jeux, maison.
        </li>
        <li>
          <strong>Un tirage animé</strong> à heure fixe, annoncé au micro, où l’on commence par les petits lots pour
          garder le public jusqu’au gros lot.
        </li>
      </ol>
      <p>
        Pour une association qui tient aussi une buvette, un panier de chocolats à partager sur le comptoir pendant
        le tirage crée une ambiance conviviale ; nos idées pour un{' '}
        <Link href="/blog/cadeau-gourmand-famille-nombreuse">cadeau à partager à plusieurs</Link> aident à
        dimensionner les quantités.
      </p>

      <Encadre titre="En une phrase">
        <p>
          Pour les lots d’une tombola ou d’une kermesse, prévoyez un gros lot, quelques lots moyens et beaucoup de
          petits lots, gourmands de préférence ; Les Belles Comtoises, vaches montbéliardes en chocolat praliné
          noisette de Mélanie et Cédric Brun à Charquemont (Doubs), s’adaptent à chaque étage en réglette de 6 ou en
          boîte de 12, 20 ou 30, à choisir sur <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
