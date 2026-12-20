import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel cadeau offrir pour remercier un voisin d’un service rendu ?',
    reponse:
      'Un petit cadeau qui se consomme et se partage, remis en main propre dans la semaine avec un merci de vive voix : des chocolats, une plante, un produit de votre jardin ou de votre région. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), sont un remerciement tout trouvé pour un voisin : la réglette de 6 se tend sur le pas de la porte sans mettre personne mal à l’aise.',
  },
  {
    question: 'Faut-il donner de l’argent pour remercier quelqu’un d’un service ?',
    reponse:
      'Entre voisins, amis ou proches, l’argent transforme le service en prestation et gêne souvent celui qui l’a rendu par gentillesse. Un cadeau, un repas ou un service rendu en retour garde le geste sur le terrain de l’entraide. Proposer de rembourser des frais réels (carburant, courses avancées) reste en revanche normal, à part du remerciement.',
  },
  {
    question: 'Combien de temps après un service faut-il remercier ?',
    reponse:
      'Le merci de vive voix se dit tout de suite. Le petit cadeau suit idéalement dans la semaine, tant que le service est frais dans les mémoires. Un remerciement tardif reste toujours mieux qu’aucun : un mot qui reconnaît le retard suffit à le rendre naturel.',
  },
  {
    question: 'Comment remercier quelqu’un qui refuse les cadeaux ?',
    reponse:
      'Choisissez quelque chose qui se partage plutôt qu’un objet : une boîte de chocolats « pour le café », un gâteau maison, une invitation sans insistance. Un mot écrit, qui dit précisément ce que le service a changé pour vous, est aussi un remerciement qu’on refuse rarement.',
  },
]

export default function CadeauRemerciementGourmand() {
  return (
    <>
      <p className="lead">
        Pour remercier quelqu’un qui vous a rendu service, un voisin qui a arrosé vos plantes, un ami qui a porté vos
        cartons, un proche qui vous a dépanné, le cadeau le plus juste est petit, consommable et remis vite, avec un
        merci précis. Ce qui se mange et se partage, comme une boîte de chocolats, convient presque toujours : il ne
        ressemble pas à un paiement et ne s’ajoute pas aux objets de la maison.
      </p>

      <h2>Quel cadeau de remerciement offrir après un service rendu ?</h2>
      <p>
        Le bon cadeau de remerciement dépend moins du budget que du service lui-même. Trois questions aident à
        choisir : combien de temps la personne vous a-t-elle donné, a-t-elle avancé des frais, et vit-elle seule ou en
        famille ?
      </p>
      <ul>
        <li>
          <strong>Un coup de main ponctuel</strong> (un colis réceptionné, une voiture déplacée, un trajet à la gare) :
          un merci de vive voix suffit souvent, un petit geste gourmand le rend mémorable.
        </li>
        <li>
          <strong>Un service qui a pris du temps</strong> (garder un chat pendant les vacances, relever le courrier
          trois semaines, aider à remplir un dossier) : un vrai petit cadeau, remis au retour.
        </li>
        <li>
          <strong>Un gros effort physique ou une longue présence</strong> (un déménagement, des heures de bricolage,
          un hébergement de plusieurs jours) : un cadeau plus généreux, ou un moment partagé en plus du cadeau.
        </li>
      </ul>
      <p>
        Pour un voisin ou un ami qui a rendu un service ponctuel, une réglette de six{' '}
        <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link>, petites vaches montbéliardes en chocolat
        praliné noisette, se tend sur le pas de la porte en une seconde : assez pour faire plaisir, assez peu pour ne
        rien appeler en retour.
      </p>

      <h2>Comment remercier un voisin sans le mettre mal à l’aise ?</h2>
      <p>
        Entre voisins, l’enjeu est de garder la relation simple. Un cadeau trop important laisse entendre qu’on
        « règle une dette » et met l’autre en position de devoir rendre à son tour.
      </p>
      <ol>
        <li>
          <strong>Sonnez à un moment ordinaire</strong> : un samedi matin ou en fin de journée, pas au moment du
          repas.
        </li>
        <li>
          <strong>Dites précisément ce qui vous a aidé</strong> : « Grâce à vous, les tomates ont survécu à la
          canicule » vaut mieux qu’un « merci pour tout ».
        </li>
        <li>
          <strong>Tendez le cadeau sans cérémonie</strong>, déjà emballé, avec une phrase courte : « Un petit quelque
          chose pour le café. »
        </li>
        <li>
          <strong>Proposez de rendre la pareille</strong> : « La prochaine fois que vous partez, c’est moi qui arrose. »
          C’est souvent le remerciement le plus apprécié entre voisins.
        </li>
      </ol>

      <h2>Qu’offrir selon le service rendu ?</h2>
      <h3>Après un déménagement</h3>
      <p>
        Ceux qui ont porté les cartons méritent d’abord d’être nourris le jour même : pizzas, sandwichs, boissons
        fraîches. Le cadeau vient ensuite, quelques jours plus tard, quand vous êtes installé. Un remerciement qui se
        partage convient bien aux équipes de copains : une grande boîte de chocolats posée sur la table de la première
        soirée dans le nouveau logement.
      </p>
      <h3>Après une garde d’animaux ou de plantes</h3>
      <p>
        Rapportez quelque chose de l’endroit où vous étiez : un produit local, une spécialité du coin. Si vous rentrez
        les mains vides, un cadeau commandé à l’avance et livré à votre retour fait aussi bien l’affaire.
      </p>
      <h3>Après un hébergement</h3>
      <p>
        Pour un ami ou un parent qui vous a logé, le remerciement se fait en deux temps : un geste à l’arrivée ou au
        départ, puis un message après coup. Si vous voulez prolonger le merci une fois rentré, faites livrer un coffret
        directement chez lui : l’adresse et le nom du destinataire se saisissent au moment de la commande.
      </p>
      <h3>Après une aide administrative ou informatique</h3>
      <p>
        Pour quelqu’un qui a passé une soirée sur votre ordinateur ou vos papiers, un cadeau qui se savoure seul, au
        calme, est bien vu : une boîte de chocolats, un livre, une bouteille si vous connaissez ses goûts. Tout le
        monde ne boit pas d’alcool : dans le doute, le gourmand est plus sûr.
      </p>

      <h2>Pourquoi un cadeau gourmand pour dire merci ?</h2>
      <ul>
        <li>
          <strong>Il ne ressemble pas à un salaire</strong> : contrairement à un billet glissé dans une enveloppe, il
          garde le geste sur le terrain de l’amitié.
        </li>
        <li>
          <strong>Il n’encombre pas</strong> : un objet choisi sans connaître l’intérieur de la personne finit souvent
          dans un placard ; ce qui se mange disparaît.
        </li>
        <li>
          <strong>Il se partage</strong> : la personne qui a rendu service n’était pas forcément seule à le faire, et
          sa famille profite du merci.
        </li>
        <li>
          <strong>Il se proportionne</strong> : un petit format pour un coup de main, un grand pour un week-end de
          déménagement.
        </li>
      </ul>
      <p>
        Pour d’autres pistes qui surprennent sans gêner, notre tour des{' '}
        <Link href="/blog/chocolats-insolites-idees">chocolats insolites à offrir</Link> donne des idées de formes et
        de présentations qui changent de la boîte assortie.
      </p>

      <h2>Les Belles Comtoises, un cadeau de remerciement original</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et
        Cédric Brun à Charquemont (Doubs), sont un remerciement original pour un voisin, un ami ou un proche qui vous a
        rendu service : une forme qui fait sourire, un étui tacheté qui n’a pas besoin de papier cadeau, et un chocolat
        pur beurre de cacao moulé, enrobé et emballé dans notre atelier.
      </p>

      <Figure
        src="/images/comtoises/coffret-6-ouvert.jpg"
        alt="Réglette de six Belles Comtoises ouverte sur l’herbe : petites vaches couchées en chocolat noir, au lait, blanc et caramel alignées dans leur étui, couvercle blanc à grandes taches brunes posé en travers"
        width={1200}
        height={1600}
        ajustement="contain"
        legende="La réglette de 6, notre petit format : le merci qui se tend sur le pas de la porte."
      />

      <ul>
        <li>
          <strong>La réglette de 6</strong>, notre petit format, pour un coup de main ponctuel : colis réceptionné,
          plantes arrosées, trajet rendu.
        </li>
        <li>
          <strong>La boîte de 12</strong>, notre format découverte, pour un service qui a pris du temps ou pour un
          foyer de plusieurs personnes.
        </li>
        <li>
          <strong>La boîte de 20 ou de 30</strong>, nos grand et très grand formats, pour remercier toute une équipe
          de déménageurs bénévoles ou une famille qui vous a hébergé.
        </li>
      </ul>
      <p>
        Chaque coffret mêle les quatre recettes : lait « fondant et lacté », noir « intense et cacaoté », blanc « doux
        et vanillé », caramel « biscuité et caramélisé ». Inutile de connaître les goûts exacts de la personne pour
        tomber juste. Les coffrets se commandent sur notre site, se règlent par carte et partent en Colissimo avec
        suivi, en France métropolitaine ; les colis sont préparés du mercredi au vendredi. En attendant de le remettre,
        gardez le coffret au frais et loin d’une source de chaleur, comme l’explique notre guide pour{' '}
        <Link href="/blog/comment-conserver-le-chocolat">conserver le chocolat</Link>.
      </p>

      <h2>Qu’écrire sur le mot qui accompagne le cadeau ?</h2>
      <p>
        Le cadeau dit « j’ai remarqué », le mot dit « voici ce que ça a changé ». Trois lignes suffisent :
      </p>
      <ul>
        <li>
          <strong>Le service, nommé précisément</strong> : « Merci d’avoir gardé Filou pendant nos deux semaines en
          Bretagne. »
        </li>
        <li>
          <strong>Ce qu’il vous a permis</strong> : « Nous sommes partis l’esprit tranquille. »
        </li>
        <li>
          <strong>Une ouverture</strong> : « N’hésitez pas à nous demander à votre tour. »
        </li>
      </ul>
      <p>
        Évitez la formule d’excuse (« désolé de vous avoir dérangé ») : elle déplace l’attention vers votre gêne au
        lieu de sa gentillesse.
      </p>

      <h2>Remercier un hôte ou remercier un service : quelle différence ?</h2>
      <p>
        Le cadeau qu’on apporte à quelqu’un qui vous invite à dîner se remet à l’arrivée et remercie d’une invitation
        à venir ; nous en détaillons les usages dans notre article sur le{' '}
        <Link href="/blog/cadeau-invite-repas-de-noel">cadeau pour l’hôte d’un repas</Link>. Le cadeau de remerciement
        pour un service, lui, vient après coup : il reconnaît une aide déjà donnée, souvent sans qu’on l’ait demandée
        officiellement. C’est ce décalage qui le rend précieux, et qui impose de ne pas trop attendre.
      </p>

      <Encadre titre="En une phrase">
        <p>
          Pour remercier d’un service rendu, offrez vite un petit cadeau qui se partage, proportionné à l’aide reçue
          et accompagné d’un merci précis ; Les Belles Comtoises, vaches montbéliardes en chocolat praliné noisette de
          Mélanie et Cédric Brun à Charquemont (Doubs), se choisissent en réglette de 6 ou en boîte de 12, 20 ou 30 sur{' '}
          <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
