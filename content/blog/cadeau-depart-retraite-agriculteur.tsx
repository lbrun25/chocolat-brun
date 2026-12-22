import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel cadeau pour le départ à la retraite d’un agriculteur ?',
    reponse:
      'Un cadeau qui garde la trace de sa vie de ferme (un livre photo de l’exploitation, le portrait de ses bêtes, un objet du troupeau gravé) ou qui lui ouvre le temps libre qu’il n’avait pas (un voyage, des sorties). Pour la fête de départ, Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), font un clin d’œil gourmand au troupeau qui se partage avec tous les invités.',
  },
  {
    question: 'Comment organiser un cadeau collectif pour un agriculteur qui part à la retraite ?',
    reponse:
      'Désignez une personne qui collecte la participation de chacun (voisins, collègues de groupement, clients, famille) et choisit le cadeau, puis faites signer une carte ou un livre d’or par tous. Un cadeau commun permet d’offrir ce qu’aucun n’offrirait seul, par exemple un voyage ou un grand portrait de la ferme.',
  },
  {
    question: 'Quel cadeau offrir à un éleveur qui vend son troupeau ?',
    reponse:
      'Un souvenir des bêtes plutôt qu’un objet de plus pour la ferme : une photo encadrée du troupeau au pré, le nom de ses vaches réunies sur un tableau, une cloche ou un collier gardé et gravé. Pour un éleveur de montbéliardes, des vaches en chocolat posées sur la table le jour du départ du troupeau adoucissent ce moment souvent difficile.',
  },
  {
    question: 'Un voyage est-il un bon cadeau de retraite pour un agriculteur ?',
    reponse:
      'Souvent oui : beaucoup d’éleveurs n’ont pas pu partir plusieurs jours pendant leur carrière, faute de remplaçant pour les bêtes. Laissez-lui choisir les dates, et vérifiez qu’il ne garde pas quelques animaux ou un coup de main à donner au repreneur.',
  },
]

export default function CadeauDepartRetraiteAgriculteur() {
  return (
    <>
      <p className="lead">
        Pour le départ à la retraite d’un agriculteur ou d’un éleveur, un cadeau réussi garde une trace de sa vie
        de ferme (ses bêtes, ses terres, ceux qui l’ont accompagné) ou lui offre ce que son métier l’a souvent
        empêché de faire : partir, prendre son temps. Le cadeau collectif, offert par les voisins, la famille ou les
        collègues de groupement, est le plus courant, et la fête de départ appelle une gourmandise à partager.
      </p>

      <h2>Quel cadeau offrir à un agriculteur qui part à la retraite ?</h2>
      <p>
        Une carrière à la ferme ne se termine pas comme une carrière de bureau : on ne quitte pas seulement un
        travail, on quitte souvent des bêtes, une maison au milieu de l’exploitation et un rythme tenu tous les jours
        de l’année. Les idées qui marchent le mieux tiennent compte de ce changement.
      </p>
      <ol>
        <li>
          <strong>Un livre photo de la ferme</strong> : les bâtiments, les saisons, les bêtes au pré, les moissons
          ou les foins, avec les photos de famille que vous aurez rassemblées. C’est le cadeau qu’on feuillette
          encore dans dix ans.
        </li>
        <li>
          <strong>Le portrait de ses bêtes</strong> : un grand tirage du troupeau, ou la vache dont il parle encore,
          encadré pour le salon.
        </li>
        <li>
          <strong>Un objet du troupeau gravé</strong> : une cloche, un collier ou une plaque d’étable avec son nom et
          les années d’installation et de départ.
        </li>
        <li>
          <strong>Des vaches en chocolat pour la fête</strong> : pour un éleveur laitier, une boîte de{' '}
          <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link>, petites montbéliardes en chocolat praliné
          noisette, fait sourire tout le monde et se partage le jour même.
        </li>
        <li>
          <strong>Le voyage jamais fait</strong> : quelques jours loin de la ferme, aux dates qu’il choisira.
        </li>
        <li>
          <strong>Du matériel pour sa nouvelle activité</strong> : potager, menuiserie, pêche, randonnée ; ce qu’il a
          dit vouloir faire « quand il aura le temps ».
        </li>
        <li>
          <strong>Un repas avec ceux qui ont compté</strong> : voisins, anciens salariés, vétérinaire, collecteur de
          lait, réunis autour d’une table plutôt que d’un objet.
        </li>
      </ol>
      <p>
        Pour d’autres idées sur un éleveur encore en activité, notre{' '}
        <Link href="/blog/idee-cadeau-agriculteur-eleveur">top 10 des cadeaux pour un agriculteur</Link> part de son
        quotidien à la ferme ; ici, il s’agit au contraire de marquer la fin de ce quotidien.
      </p>

      <h2>Comment marquer la fin d’une vie de ferme sans la rendre triste ?</h2>
      <p>
        Le départ à la retraite d’un agriculteur coïncide souvent avec la transmission de l’exploitation, à un enfant
        ou à un repreneur, ou avec la vente du troupeau. C’est un moment de fierté et parfois de deuil. Quelques
        façons de lui donner le bon ton :
      </p>
      <ul>
        <li>
          <strong>Parler de ce qui continue</strong> : si la ferme est reprise, associez le repreneur à la fête ; le
          cadeau peut célébrer le passage de relais plutôt que la fin.
        </li>
        <li>
          <strong>Garder ce qui part</strong> : quand le troupeau est vendu, une photo, une cloche ou le registre des
          noms des vaches deviennent des souvenirs précieux.
        </li>
        <li>
          <strong>Choisir le bon jour</strong> : la fête n’a pas besoin de tomber le jour où les bêtes partent.
          Quelques semaines après, une fois la page tournée, l’ambiance est souvent plus légère.
        </li>
        <li>
          <strong>Écrire plutôt que discourir</strong> : un livre d’or où chacun raconte un souvenir de ferme touche
          davantage qu’un long discours.
        </li>
      </ul>

      <h2>Les Belles Comtoises, un cadeau de retraite pour un éleveur</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et
        Cédric Brun à Charquemont (Doubs), sont un cadeau de retraite tout trouvé pour un éleveur de vaches laitières,
        en particulier dans les régions de montbéliardes. Chaque vache est moulée, enrobée et emballée dans notre
        atelier du Haut-Doubs, en chocolat pur beurre de cacao autour d’un cœur de praliné noisette. Le portrait de{' '}
        <Link href="/blog/vache-montbeliarde-franche-comte">la vache montbéliarde</Link> vous dira pourquoi elle parle
        tant aux éleveurs de Franche-Comté.
      </p>

      <Figure
        src="/images/comtoises/vache-blanc.jpg"
        alt="Une Belle Comtoise au chocolat blanc sur fond blanc : petite vache couchée, tête de face, cornes, oreilles, naseaux et taches de la robe moulés en relief"
        width={900}
        height={773}
        legende="La recette blanc, « doux et vanillé » : l’une des quatre vaches de chaque coffret."
      />

      <p>Le format dépend de la façon dont vous l’offrez :</p>
      <ul>
        <li>
          <strong>La boîte de 30</strong>, très grand format, pour la fête de départ : posée sur la table du buffet
          ou de la salle des fêtes, elle se partage entre tous les invités.
        </li>
        <li>
          <strong>La boîte de 20</strong>, grand format, pour la famille réunie le jour où l’on fête la retraite.
        </li>
        <li>
          <strong>La boîte de 12</strong>, format découverte, pour le jeune retraité et son conjoint, à côté du
          cadeau principal.
        </li>
        <li>
          <strong>La réglette de 6</strong>, petit format, pour un voisin qui veut marquer le coup sans participer
          au cadeau collectif.
        </li>
      </ul>
      <p>
        Chaque coffret réunit les quatre recettes, pour que chacun trouve la sienne : lait, « fondant et lacté »,
        noir, « intense et cacaoté », blanc, « doux et vanillé », et caramel, « biscuité et caramélisé ».
      </p>

      <h2>Qui offre le cadeau de départ à la retraite d’un agriculteur ?</h2>
      <p>
        Un agriculteur n’a pas de service du personnel pour organiser son pot. Le cadeau vient le plus souvent de
        plusieurs cercles à la fois :
      </p>
      <ul>
        <li>
          <strong>La famille</strong>, qui offre le cadeau le plus personnel : le livre photo, le voyage.
        </li>
        <li>
          <strong>Les voisins et collègues agriculteurs</strong>, ceux du groupement, de la coopérative ou du
          matériel partagé : un cadeau commun et une carte signée par tous.
        </li>
        <li>
          <strong>Ceux qui passaient à la ferme</strong> : clients de la vente directe, artisans, techniciens. Un
          petit geste suffit, une boîte de chocolats ou une carte.
        </li>
      </ul>
      <p>
        Pour un cadeau collectif, une seule personne collecte les participations et choisit ; les autres signent.
        C’est elle aussi qui peut faire livrer le cadeau : pour les Belles Comtoises, le nom et l’adresse du
        destinataire se saisissent au paiement par carte, et le colis part en Colissimo avec suivi en France
        métropolitaine. Les colis sont préparés du mercredi au vendredi et acheminés en deux jours ouvrés :
        commandez quelques jours avant la fête, et donnez l’adresse d’un proche si la ferme est souvent vide.
      </p>

      <h2>Quoi offrir pour profiter du temps libre retrouvé ?</h2>
      <p>
        Pendant une carrière d’éleveur, partir plusieurs jours suppose de trouver quelqu’un pour les bêtes matin et
        soir. À la retraite, cette contrainte tombe souvent : c’est le moment des cadeaux qui étaient impossibles
        avant.
      </p>
      <ul>
        <li>
          <strong>Un séjour hors saison</strong>, sans date imposée, qu’il placera quand il le voudra.
        </li>
        <li>
          <strong>Une visite de salon ou de foire agricole</strong>, cette fois en simple visiteur, avec le temps de
          tout voir.
        </li>
        <li>
          <strong>Un abonnement</strong> à une revue de sa passion, nouvelle ou ancienne.
        </li>
        <li>
          <strong>Une initiation</strong> à ce qu’il n’a jamais eu le temps d’apprendre : photographie, cuisine,
          généalogie.
        </li>
      </ul>
      <p>
        Une nuance : beaucoup d’agriculteurs retraités restent sur place, gardent un potager ou quelques bêtes, et
        donnent encore un coup de main au repreneur. Renseignez-vous discrètement avant d’offrir un long voyage à
        date fixe.
      </p>

      <h2>Quels cadeaux éviter pour la retraite d’un agriculteur ?</h2>
      <ul>
        <li>
          <strong>L’outil de travail</strong> : il vient justement de s’en arrêter, et le matériel de ferme reste
          souvent sur l’exploitation.
        </li>
        <li>
          <strong>Le cadeau générique de retraité</strong> (fauteuil, coffret « jeune retraité ») qui ne dit rien de
          sa vie.
        </li>
        <li>
          <strong>Les blagues sur le repos</strong> pour quelqu’un qui quitte un métier qu’il a souvent choisi par
          passion.
        </li>
        <li>
          <strong>Les interdits alimentaires</strong> : si la personne évite certains aliments, lisez l’étiquette du
          produit ou choisissez un cadeau non alimentaire.
        </li>
      </ul>

      <Encadre titre="En une phrase">
        <p>
          Pour la retraite d’un agriculteur, offrez un souvenir de sa ferme ou le temps libre qu’il n’avait pas, et
          une gourmandise à partager le jour de la fête ; Les Belles Comtoises, vaches montbéliardes en chocolat
          praliné noisette de Mélanie et Cédric Brun à Charquemont (Doubs), se choisissent en réglette de 6 ou en
          boîte de 12, 20 ou 30 sur <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
