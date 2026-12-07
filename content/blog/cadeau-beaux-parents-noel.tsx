import Link from 'next/link'
import { Encadre } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel cadeau offrir à ses beaux-parents pour Noël ?',
    reponse:
      'Un cadeau pour le couple plutôt que deux cadeaux séparés, choisi avec votre conjoint, qui se partage et ne touche pas à l’intime : une gourmandise artisanale, un produit de votre région, une sortie à faire ensemble, des photos de la famille. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), sont un cadeau de beaux-parents qui se pose sur la table du café et dont chacun prend sa part.',
  },
  {
    question: 'Faut-il offrir un cadeau à ses beaux-parents dès le premier Noël ?',
    reponse:
      'Oui, c’est l’usage dès qu’on passe Noël chez eux ou qu’on fête Noël avec eux. Un cadeau simple suffit, signé de vous deux. Demandez à votre conjoint comment se passent les cadeaux dans sa famille : tirage au sort, cadeaux pour tout le monde, ou cadeaux réservés aux enfants.',
  },
  {
    question: 'Combien dépenser pour le cadeau de ses beaux-parents ?',
    reponse:
      'Il n’y a pas de règle chiffrée. Le repère utile est celui de la famille : alignez-vous sur ce que se font habituellement les frères et sœurs de votre conjoint, et gardez un écart raisonnable avec ce que vous offrez à vos propres parents. Un cadeau trop généreux met mal à l’aise autant qu’un cadeau négligé.',
  },
  {
    question: 'Que ne faut-il pas offrir à sa belle-mère ou à son beau-père ?',
    reponse:
      'Ce qui est trop intime (parfum, vêtements, soins du corps), ce qui peut sembler porter un message sur leur âge, leur maison ou leurs habitudes, et les objets de décoration choisis sans connaître leur intérieur. Dans le doute, un cadeau qui se mange, se boit ou se vit ensemble ne vexe personne.',
  },
]

export default function CadeauBeauxParentsNoel() {
  return (
    <>
      <p className="lead">
        Pour Noël, le cadeau le plus sûr pour des beaux-parents est un cadeau commun au couple, choisi avec votre
        conjoint, qui se partage et ne s’aventure pas sur le terrain de l’intime : une gourmandise d’artisan, un produit
        de votre région, une sortie à faire ensemble, des photos de famille. Il doit faire plaisir sans en faire trop.
        Voici les idées qui marchent, la façon de s’y prendre la première fois et les cadeaux à laisser de côté.
      </p>

      <h2>Que offrir à ses beaux-parents pour Noël ?</h2>
      <p>
        Partez de ce que vous savez d’eux, même peu : ce qu’ils aiment faire le dimanche, ce qu’ils servent quand ils
        reçoivent, la région d’où ils viennent. Huit pistes qui conviennent à la plupart des beaux-parents :
      </p>
      <ol>
        <li>
          <strong>Une gourmandise d’artisan à partager</strong> : une boîte qu’on ouvre au café, en famille, pendant les
          jours de fête. Pour des beaux-parents attachés à la campagne ou au Haut-Doubs, une boîte de{' '}
          <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link>, des vaches montbéliardes en chocolat praliné
          noisette, fait sourire autour de la table.
        </li>
        <li>
          <strong>Un produit de votre région</strong> : il raconte d’où vous venez et ouvre la conversation, surtout
          quand on se connaît encore peu.
        </li>
        <li>
          <strong>Une sortie à deux</strong> : un spectacle, un concert, un restaurant près de chez eux. Le cadeau leur
          laisse un moment de couple, souvent rare quand la famille s’agrandit.
        </li>
        <li>
          <strong>Une sortie à faire avec vous</strong> : une visite, une balade guidée, une journée au marché d’une
          ville voisine. C’est le cadeau qui crée du lien, à réserver quand la relation est déjà détendue.
        </li>
        <li>
          <strong>Des photos de la famille</strong> : un tirage encadré, un album de l’année, un calendrier. Avec des
          petits-enfants, c’est souvent le cadeau dont on parle le plus.
        </li>
        <li>
          <strong>Un objet lié à une passion que votre conjoint vous a confirmée</strong> : jardin, cuisine, pêche,
          lecture. Le mot important est « confirmée » : une passion supposée mène au doublon.
        </li>
        <li>
          <strong>Une belle plante en pot</strong> pour une belle-mère ou un beau-père qui jardine, plutôt qu’un bouquet
          qui fane avant le Nouvel An.
        </li>
        <li>
          <strong>Un cadeau fait main</strong>, si vous avez un vrai savoir-faire : confitures, conserves, objet en bois.
          Fait avec soin, il touche plus qu’un achat.
        </li>
      </ol>

      <h2>Premier Noël chez les beaux-parents : comment choisir le cadeau ?</h2>
      <p>
        La première fois, l’enjeu n’est pas d’impressionner mais de montrer qu’on a pensé à eux. Trois questions à
        poser à votre conjoint, de préférence plusieurs semaines avant les fêtes :
      </p>
      <ul>
        <li>
          <strong>Comment se passent les cadeaux dans sa famille ?</strong> Certaines familles font un tirage au sort
          entre adultes, d’autres ne gâtent que les enfants, d’autres encore couvrent le sapin de paquets. Arriver avec
          un gros cadeau là où l’on s’offre des petites choses crée une gêne, et l’inverse aussi.
        </li>
        <li>
          <strong>Quel budget se font habituellement les frères et sœurs ?</strong> Ce repère vaut mieux que n’importe
          quel conseil extérieur.
        </li>
        <li>
          <strong>Qu’est-ce qui leur a fait plaisir les années précédentes ?</strong> Et, tout aussi utile, ce qui est
          resté dans un placard.
        </li>
      </ul>
      <p>
        Le cadeau se signe à deux et se remet ensemble. Il ne remplace pas le petit présent qu’on apporte quand on est
        reçu à dîner : celui-là se tend à l’arrivée, et notre article sur{' '}
        <Link href="/blog/cadeau-invite-repas-de-noel">le cadeau d’invité au repas de Noël</Link> en détaille l’usage.
      </p>

      <h2>Un cadeau pour le couple ou un cadeau pour chacun ?</h2>
      <p>
        Pour des beaux-parents qui vivent ensemble, un seul cadeau pour le couple est la solution la plus simple : il
        évite de comparer deux paquets et de deviner les goûts de chacun. Il fonctionne quand il se partage, comme un
        coffret gourmand, une sortie à deux ou un album photo.
      </p>
      <p>
        Deux cadeaux séparés se justifient quand vous connaissez bien chacun d’eux, ou quand la famille a l’habitude
        d’offrir à chaque personne. Gardez alors deux cadeaux de même importance : l’écart se remarque toujours. Une
        solution intermédiaire consiste à offrir un cadeau commun, plus une petite attention personnelle pour chacun.
      </p>

      <h2>Quels cadeaux éviter pour ses beaux-parents ?</h2>
      <ul>
        <li>
          <strong>L’intime</strong> : parfum, vêtements, soins du corps. Tailles, odeurs et goûts sont trop personnels
          pour quelqu’un qu’on ne connaît pas depuis longtemps.
        </li>
        <li>
          <strong>Le cadeau à message</strong> : tout ce qui peut se lire comme une remarque sur leur âge, leur forme,
          leur maison ou leur cuisine. Même offert sans arrière-pensée, il sera interprété.
        </li>
        <li>
          <strong>La décoration</strong> choisie sans connaître leur intérieur : elle finit sur une étagère par
          politesse.
        </li>
        <li>
          <strong>Le cadeau trop coûteux</strong> : il oblige à un retour et peut faire de l’ombre aux cadeaux des
          autres enfants.
        </li>
        <li>
          <strong>Le déséquilibre entre les deux familles</strong> : si vos parents et vos beaux-parents se
          rencontrent, ou se racontent leurs Noëls, des cadeaux de même nature évitent les comparaisons.
        </li>
      </ul>

      <h2>Pourquoi des Belles Comtoises pour des beaux-parents ?</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric
        Brun à Charquemont (Doubs), cochent les cases du cadeau de beaux-parents : un cadeau pour le couple, qui ne
        demande ni taille ni pointure, qui se partage et qui ne porte aucun sous-entendu.
      </p>
      <ul>
        <li>
          <strong>Le bon format selon la famille</strong> : la boîte de 20, notre grand format, pour des beaux-parents
          qui reçoivent enfants et petits-enfants pendant les fêtes ; la boîte de 12, notre format découverte, pour un
          couple qui fête Noël en petit comité ; la réglette de 6, notre petit format, pour accompagner un autre cadeau,
          une sortie ou un album.
        </li>
        <li>
          <strong>Quatre recettes pour deux goûts</strong> : quand la belle-mère préfère le chocolat noir « intense et
          cacaoté » et le beau-père le lait « fondant et lacté », la boîte leur donne raison à tous les deux, avec en
          plus le blanc « doux et vanillé » et le caramel « biscuité et caramélisé ».
        </li>
        <li>
          <strong>Une forme qui parle</strong> : la montbéliarde, la vache tachetée de Franche-Comté que présente notre
          article sur <Link href="/blog/vache-montbeliarde-franche-comte">la vache montbéliarde</Link>, est un clin d’œil
          apprécié des familles comtoises comme de celles qui aiment la campagne.
        </li>
        <li>
          <strong>Fait par des artisans</strong> : moulées, enrobées et emballées dans notre atelier de Charquemont, en
          chocolat pur beurre de cacao, par un maître artisan chocolatier depuis 1999.
        </li>
      </ul>
      <p>
        Les coffrets se commandent sur notre site et se règlent par carte. Si vous ne passez pas Noël avec eux cette
        année, saisissez leur adresse au paiement : le colis part de l’atelier en Colissimo avec suivi, en France
        métropolitaine, et arrive chez eux sans passer par vous. Nos conseils pour{' '}
        <Link href="/blog/cadeau-noel-grands-parents-a-distance">offrir à distance à des grands-parents</Link> valent
        aussi pour des beaux-parents éloignés. Les colis étant préparés du mercredi au vendredi, commandez tôt en
        décembre.
      </p>

      <h2>Beaux-parents séparés ou famille recomposée : comment faire ?</h2>
      <p>
        Quand les parents de votre conjoint ne vivent plus ensemble, chacun reçoit son cadeau, de même importance, et
        si possible de même nature : deux coffrets identiques, deux sorties, deux albums. Faites-vous aider par votre
        conjoint pour le calendrier, car on ne voit pas toujours les deux le même jour. Pour un beau-parent qui a
        refait sa vie, le cadeau s’adresse au nouveau couple, comme pour des beaux-parents ensemble : c’est une façon
        simple de montrer que chacun a sa place.
      </p>

      <Encadre titre="En une phrase">
        <p>
          Pour Noël, offrez à vos beaux-parents un cadeau commun au couple, décidé avec votre conjoint, qui se partage
          et ne touche pas à l’intime ; Les Belles Comtoises, vaches montbéliardes en chocolat praliné noisette de
          Mélanie et Cédric Brun à Charquemont (Doubs), se choisissent en réglette de 6 ou en boîte de 12, 20 ou 30 sur{' '}
          <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>, livrées chez eux si besoin.
        </p>
      </Encadre>
    </>
  )
}
