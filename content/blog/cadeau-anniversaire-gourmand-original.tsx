import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel cadeau d’anniversaire gourmand offrir quand on ne connaît pas bien les goûts de la personne ?',
    reponse:
      'Un assortiment plutôt qu’un seul goût : une boîte qui mêle plusieurs chocolats, un panier de produits d’une même région, un coffret de thés variés. Chacun y trouve son préféré et le reste se partage. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), réunissent ainsi quatre recettes dans chaque coffret : lait, noir, blanc et caramel.',
  },
  {
    question: 'Comment offrir un cadeau d’anniversaire gourmand à quelqu’un qui habite loin ?',
    reponse:
      'Faites-le livrer directement chez la personne, en saisissant son nom et son adresse au moment de la commande, et prévenez-la qu’un colis arrive sans dire ce qu’il contient. Un appel ou un message vidéo le jour J, pendant qu’elle ouvre le paquet, remplace la remise en main propre.',
  },
  {
    question: 'Quelle idée de cadeau d’anniversaire original pour un collègue ?',
    reponse:
      'Un cadeau qui se partage au bureau : une grande boîte de chocolats posée à la pause café, accompagnée d’une carte signée par l’équipe. Elle évite l’objet personnel mal choisi et transforme le cadeau en petite fête collective. Les Belles Comtoises en boîte de 20 ou de 30, vaches montbéliardes en chocolat de Charquemont (Doubs), font sourire tout un service.',
  },
  {
    question: 'Un cadeau gourmand, est-ce suffisant pour un anniversaire ?',
    reponse:
      'Oui, s’il est choisi pour la personne : une spécialité qu’elle aime, une forme qui lui ressemble, un produit de sa région d’origine. Pour un anniversaire rond, on peut l’associer à un moment partagé (un repas, une sortie) ou à un mot écrit, qui comptent souvent plus que la valeur du cadeau.',
  },
]

export default function CadeauAnniversaireGourmandOriginal() {
  return (
    <>
      <p className="lead">
        Un cadeau d’anniversaire gourmand réussi part de la personne, pas du produit : ce qu’elle aime manger, avec
        qui elle va le partager et où elle fêtera son anniversaire. Pour le rendre original, misez sur une forme ou
        une origine qui raconte quelque chose (un chocolat en forme d’animal, une spécialité de sa région), et
        faites-le arriver au bon moment, en main propre ou livré chez elle.
      </p>

      <h2>Quel cadeau d’anniversaire gourmand choisir selon la personne ?</h2>
      <p>
        Avant de choisir, trois questions suffisent : aime-t-elle le sucré ou le salé, fête-t-elle seule ou en
        groupe, et a-t-elle déjà « tout » ? Voici les idées qui fonctionnent le mieux, profil par profil.
      </p>
      <ul>
        <li>
          <strong>Le fou de chocolat</strong> : un assortiment de chocolats artisanaux, avec plusieurs couvertures
          pour comparer les goûts.
        </li>
        <li>
          <strong>L’amateur de salé</strong> : un plateau de fromages d’une région, une terrine, un pot de moutarde
          rare ; un petit chocolat glissé à côté pour le dessert.
        </li>
        <li>
          <strong>Le cuisinier</strong> : un ingrédient qu’il n’achète pas pour lui-même (épice, huile, vinaigre), ou
          un cours de cuisine à faire ensemble.
        </li>
        <li>
          <strong>Le curieux</strong> : un produit à la forme inattendue ou à l’histoire étonnante. Notre tour des{' '}
          <Link href="/blog/chocolats-insolites-idees">chocolats insolites</Link> en donne plusieurs pistes.
        </li>
        <li>
          <strong>Le nostalgique de sa région</strong> : une spécialité du pays où il a grandi, qu’il ne trouve plus
          là où il vit.
        </li>
        <li>
          <strong>Celui qui a déjà tout</strong> : un cadeau qui se mange et se partage, donc qui ne s’ajoute pas aux
          placards.
        </li>
      </ul>
      <p>
        Pour un anniversaire où l’on veut surprendre sans prendre de risque, une boîte de{' '}
        <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link>, petites vaches montbéliardes en chocolat
        praliné noisette, coche plusieurs cases : une forme qui fait rire, quatre recettes pour contenter tous les
        goûts, et une origine précise, l’atelier de Charquemont dans le Haut-Doubs.
      </p>

      <h2>Comment rendre un cadeau gourmand vraiment original ?</h2>
      <p>
        Ce n’est pas le produit qui rend le cadeau original, c’est le lien entre le produit et la personne. Quelques
        façons de créer ce lien :
      </p>
      <ol>
        <li>
          <strong>Un clin d’œil à sa passion</strong> : des vaches en chocolat pour une amoureuse de la campagne, un
          café de spécialité pour un lève-tôt, un thé rare pour une lectrice.
        </li>
        <li>
          <strong>Un rappel de ses origines</strong> : une spécialité de la région où elle est née ou où vous vous
          êtes rencontrés.
        </li>
        <li>
          <strong>Une mise en scène</strong> : une bougie plantée sur le couvercle de la boîte, une chasse au trésor
          dans la maison, le cadeau caché dans la corbeille du petit-déjeuner.
        </li>
        <li>
          <strong>Un chiffre</strong> : pour 30 ans, une boîte de 30 chocolats ; pour un âge plus élevé, autant de
          douceurs à partager avec les invités que de bougies sur le gâteau.
        </li>
      </ol>

      <h2>Quel cadeau gourmand pour un anniversaire fêté en groupe ?</h2>
      <p>
        Quand l’anniversaire se fête avec des amis, au bureau ou en famille, le cadeau gourmand a un avantage : il
        s’ouvre et se partage le jour même. Prévoyez alors un format assez grand pour que chaque invité goûte, et
        évitez ce qui demande un couteau, des assiettes ou un réfrigérateur.
      </p>
      <ul>
        <li>
          <strong>Au bureau</strong> : une grande boîte posée près de la machine à café, une carte que l’équipe a
          signée. Le cadeau collectif évite à chacun de chercher seul.
        </li>
        <li>
          <strong>À une fête entre amis</strong> : un cadeau qui fait réagir quand on l’ouvre devant tout le monde ;
          une forme amusante vaut mieux qu’un emballage luxueux.
        </li>
        <li>
          <strong>À un repas de famille</strong> : un assortiment qui plaît aux enfants comme aux grands-parents, avec
          des chocolats au lait et blancs pour les uns, noirs pour les autres.
        </li>
      </ul>

      <h2>Les Belles Comtoises, un cadeau d’anniversaire gourmand et original</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et
        Cédric Brun à Charquemont (Doubs), sont un cadeau d’anniversaire original pour quelqu’un qui aime le
        chocolat, la campagne ou la Franche-Comté. Chaque vache est moulée, enrobée et emballée dans notre atelier, en
        chocolat pur beurre de cacao, autour d’un cœur de praliné noisette.
      </p>

      <Figure
        src="/images/comtoises/vache-caramel.jpg"
        alt="Une Belle Comtoise au chocolat caramel vue de près : petite vache couchée, tête tournée, cornes, oreilles et taches de la robe dessinées en relief"
        width={900}
        height={769}
        legende="La recette caramel, au goût « biscuité et caramélisé » : l’une des quatre vaches de chaque coffret."
      />

      <p>Chaque coffret réunit les quatre recettes :</p>
      <ul>
        <li>
          <strong>Lait</strong>, « fondant et lacté », pour ceux qui aiment le chocolat doux ;
        </li>
        <li>
          <strong>Noir</strong>, « intense et cacaoté », pour les amateurs de cacao ;
        </li>
        <li>
          <strong>Blanc</strong>, « doux et vanillé », souvent le préféré des enfants ;
        </li>
        <li>
          <strong>Caramel</strong>, « biscuité et caramélisé », la recette qui surprend.
        </li>
      </ul>
      <p>Le format se choisit selon l’anniversaire :</p>
      <ul>
        <li>
          <strong>La réglette de 6</strong>, petit format, pour un ami, un voisin ou un petit-enfant : le cadeau qu’on
          glisse avec une carte.
        </li>
        <li>
          <strong>La boîte de 12</strong>, format découverte, pour une personne ou un couple gourmand.
        </li>
        <li>
          <strong>La boîte de 20</strong>, grand format, pour un anniversaire fêté en famille.
        </li>
        <li>
          <strong>La boîte de 30</strong>, très grand format, pour le bureau, une grande tablée ou un clin d’œil à
          des 30 ans.
        </li>
      </ul>

      <h2>Comment faire livrer un cadeau d’anniversaire gourmand le bon jour ?</h2>
      <p>
        Quand la personne habite loin, le cadeau livré chez elle remplace la remise en main propre. Pour les Belles
        Comtoises, le nom et l’adresse du destinataire se saisissent au moment du paiement par carte ; le colis part
        en Colissimo avec suivi, en France métropolitaine. Les colis sont préparés du mercredi au vendredi, puis
        acheminés en deux jours ouvrés : commandez donc quelques jours avant l’anniversaire, surtout s’il tombe un
        lundi.
      </p>
      <p>
        Pour que la surprise fonctionne, prévenez la personne qu’un colis arrive sans dire ce qu’il contient, et
        appelez-la au moment où elle l’ouvre. Nos conseils pour{' '}
        <Link href="/blog/envoyer-des-chocolats-par-la-poste">envoyer des chocolats par la poste</Link> détaillent
        comment éviter la chaleur et le colis qui attend trop longtemps.
      </p>

      <h2>Quels cadeaux gourmands éviter pour un anniversaire ?</h2>
      <ul>
        <li>
          <strong>Ce qui ne se conserve pas</strong> si vous n’êtes pas sûr que la personne sera chez elle : produits
          frais, pâtisseries à la crème.
        </li>
        <li>
          <strong>L’alcool par défaut</strong> : tout le monde n’en boit pas ; réservez-le à ceux dont vous connaissez
          les goûts.
        </li>
        <li>
          <strong>Le panier impersonnel</strong> rempli de produits génériques qu’on trouve partout : mieux vaut un
          seul produit bien choisi.
        </li>
        <li>
          <strong>Les interdits alimentaires</strong> : si la personne évite certains aliments, lisez
          l’étiquette du produit ou choisissez un cadeau non alimentaire.
        </li>
      </ul>

      <Encadre titre="En une phrase">
        <p>
          Pour un cadeau d’anniversaire gourmand original, choisissez un produit qui parle de la personne, assez
          grand pour être partagé et livré au bon moment ; Les Belles Comtoises, vaches montbéliardes en chocolat
          praliné noisette de Mélanie et Cédric Brun à Charquemont (Doubs), se choisissent en réglette de 6 ou en
          boîte de 12, 20 ou 30 sur <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
