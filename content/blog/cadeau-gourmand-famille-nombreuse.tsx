import Link from 'next/link'
import { Encadre } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel cadeau offrir à toute une famille pour Noël ?',
    reponse:
      'Un cadeau unique qui se pose au milieu de la tablée et dont chacun profite : une grande boîte de chocolats, un jeu de société pour tous les âges, un album photo de l’année, un panier de produits régionaux ou une sortie à faire ensemble. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), se partagent en boîte de 20 ou de 30 entre petits et grands.',
  },
  {
    question: 'Combien de chocolats prévoir pour une famille nombreuse à Noël ?',
    reponse:
      'Multipliez le nombre de personnes par le nombre de cafés ou de goûters où la boîte sera ouverte. Pour douze convives et deux moments de partage, comptez environ vingt-quatre pièces : une boîte de 30 laisse de la marge pour les retardataires et les gourmands.',
  },
  {
    question: 'Faut-il un cadeau par personne ou un cadeau pour toute la famille ?',
    reponse:
      'Dans une grande famille, un cadeau commun évite une montagne de paquets et les comparaisons. Beaucoup de familles gardent des cadeaux individuels pour les enfants et un tirage au sort entre adultes, et ajoutent un cadeau collectif qui reste sur la table pendant les fêtes.',
  },
  {
    question: 'Quel cadeau gourmand pour une famille avec des enfants ?',
    reponse:
      'Un cadeau dont la forme amuse les enfants et dont le goût plaît aux adultes, qui se prend à la main sans couverts ni découpe : des chocolats individuels moulés en forme d’animal, par exemple, que chacun choisit dans la boîte selon sa couleur préférée.',
  },
]

export default function CadeauGourmandFamilleNombreuse() {
  return (
    <>
      <p className="lead">
        Pour une famille nombreuse, le cadeau qui marche le mieux est un cadeau unique, posé au milieu de la table, dont
        chacun prend sa part : une grande boîte de chocolats, un jeu pour tous les âges, un album de l’année ou un
        panier de produits régionaux. Il se choisit en comptant les personnes et les moments où il sera ouvert, et en
        prévoyant de quoi contenter tous les goûts, du plus jeune au plus âgé.
      </p>

      <h2>Quel cadeau offrir à toute une famille pour Noël ?</h2>
      <p>
        Un bon cadeau de famille a trois qualités : il se partage sans découpe ni dispute, il convient à plusieurs
        générations et il reste disponible pendant les jours de fête. Sept idées qui remplissent ces conditions :
      </p>
      <ol>
        <li>
          <strong>Une grande boîte de chocolats</strong> qui passe de main en main au café. Une boîte de{' '}
          <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link>, des vaches montbéliardes en chocolat praliné
          noisette, amuse les enfants par sa forme et se déguste sans assiette.
        </li>
        <li>
          <strong>Un jeu de société pour tous les âges</strong> : jeu d’ambiance, jeu coopératif ou jeu de cartes simple,
          que l’on peut expliquer en deux minutes à une grand-mère comme à un enfant de sept ans.
        </li>
        <li>
          <strong>L’album photo de l’année</strong>, avec une page par branche de la famille. Il se feuillette à
          plusieurs et revient chaque Noël.
        </li>
        <li>
          <strong>Un panier de produits de votre région</strong>, à ouvrir le lendemain du réveillon, quand le
          réfrigérateur se vide.
        </li>
        <li>
          <strong>Une sortie collective</strong> à organiser après les fêtes : une balade, une visite, un après-midi de
          luge. Le cadeau, c’est la date fixée ensemble.
        </li>
        <li>
          <strong>Un grand puzzle</strong> installé sur une table à part, auquel chacun ajoute quelques pièces entre deux
          repas.
        </li>
        <li>
          <strong>Une boîte de souvenirs</strong> où chacun glisse un mot ou une photo, rouverte au Noël suivant.
        </li>
      </ol>

      <h2>Comment dimensionner un cadeau gourmand pour une grande tablée ?</h2>
      <p>
        L’erreur fréquente est de choisir une boîte d’après son allure plutôt que d’après le nombre de mains qui vont
        s’y servir. Un calcul simple évite la boîte vidée au premier café :
      </p>
      <ul>
        <li>
          <strong>Comptez les personnes</strong>, enfants compris, et celles qui passeront dans la journée : oncles de
          passage, voisins invités au dessert.
        </li>
        <li>
          <strong>Comptez les moments de partage</strong> : le café du réveillon, celui du déjeuner de Noël, le goûter
          des enfants, les jours suivants si la famille reste.
        </li>
        <li>
          <strong>Multipliez</strong>, en comptant une pièce par personne et par moment. Douze convives et deux cafés
          donnent environ vingt-quatre pièces.
        </li>
        <li>
          <strong>Arrondissez au format du dessus</strong> : mieux vaut quelques chocolats qui restent qu’un enfant qui
          arrive quand la boîte est vide.
        </li>
      </ul>
      <p>
        Avec nos formats, cela donne des repères faciles. La boîte de 12, notre format découverte, convient à un petit
        groupe ou à un seul moment de partage. La boîte de 20, notre grand format, tient un réveillon d’une dizaine de
        personnes. La boîte de 30, notre très grand format, accompagne une grande tablée sur plusieurs repas. Au-delà,
        deux boîtes valent mieux qu’une : l’une s’ouvre au réveillon, l’autre reste fermée pour le lendemain.
      </p>

      <h2>Comment contenter tous les goûts, des enfants aux grands-parents ?</h2>
      <p>
        Dans une famille de quinze personnes, il y a forcément un amateur de chocolat noir, quelqu’un qui ne jure que
        par le lait et un enfant qui veut « le blanc ». Un cadeau commun réussi ne choisit pas à leur place : il offre
        plusieurs goûts dans la même boîte et laisse chacun se servir.
      </p>
      <p>
        Pour repérer les préférences sans gâcher la surprise, il suffit d’observer ce que chacun prend dans la boîte de
        chocolats d’un autre repas de famille, ou de demander discrètement à un parent. Si vous connaissez mal les goûts
        du clan, notre article sur{' '}
        <Link href="/blog/difference-chocolat-noir-lait-blanc">les différences entre chocolat noir, au lait et blanc</Link>{' '}
        aide à comprendre pourquoi les uns et les autres n’aiment pas la même chose.
      </p>
      <p>
        Pensez aussi à la forme. Les enfants se servent plus volontiers dans une boîte où chaque pièce est identifiable
        et se prend à la main ; les plus âgés apprécient une pièce qui se croque en une ou deux bouchées, sans couteau.
      </p>

      <h2>Comment organiser un cadeau collectif entre frères et sœurs ?</h2>
      <p>
        Dans une famille nombreuse, le cadeau de toute la tablée est souvent offert par plusieurs : les enfants à leurs
        parents, les cousins à la grand-mère qui reçoit. Quelques règles évitent les malentendus :
      </p>
      <ul>
        <li>
          <strong>Une seule personne commande</strong> et les autres la remboursent. Fixez la participation avant
          l’achat, pas après.
        </li>
        <li>
          <strong>Le cadeau se signe au nom de tous</strong>, y compris de ceux qui ne pourront pas venir.
        </li>
        <li>
          <strong>Il arrive chez celui qui reçoit</strong>, pas chez celui qui commande : saisissez directement l’adresse
          de la maison où la famille se retrouve.
        </li>
        <li>
          <strong>Il s’ouvre ensemble</strong>, au moment où la tablée est au complet, plutôt qu’à l’arrivée des
          premiers.
        </li>
      </ul>

      <h2>Pourquoi des Belles Comtoises pour une famille nombreuse ?</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric
        Brun à Charquemont (Doubs), sont un cadeau pensé pour être partagé : chaque vache est une pièce individuelle, que
        l’on prend à la main et qui se reconnaît à sa couleur.
      </p>
      <ul>
        <li>
          <strong>Quatre recettes dans la même boîte</strong> : le lait « fondant et lacté », le noir « intense et
          cacaoté », le blanc « doux et vanillé » et le caramel « biscuité et caramélisé ». Chacun trouve la sienne, et
          les enfants choisissent leur vache à la couleur.
        </li>
        <li>
          <strong>Un format pour la grande tablée</strong> : la boîte de 30, notre très grand format, accompagne
          plusieurs repas de fêtes ; la boîte de 20 suffit pour un réveillon ; la réglette de 6 sert de petit cadeau à
          ceux qui repartent les premiers.
        </li>
        <li>
          <strong>Une forme qui fait parler</strong> : la montbéliarde, vache tachetée de Franche-Comté présentée dans
          notre article sur <Link href="/blog/vache-montbeliarde-franche-comte">la vache montbéliarde</Link>, lance la
          conversation entre générations, des souvenirs de ferme des grands-parents aux questions des petits.
        </li>
        <li>
          <strong>Fabriquées par des artisans</strong> : moulées, enrobées et emballées dans notre atelier de
          Charquemont, en chocolat pur beurre de cacao, par un maître artisan chocolatier depuis 1999.
        </li>
      </ul>
      <p>
        Les coffrets se commandent sur notre site et se règlent par carte. Le colis est préparé sous 24 à 48 heures, du
        mercredi au vendredi, puis envoyé en Colissimo avec suivi, en France métropolitaine, à l’adresse que vous
        indiquez au paiement : celle de la maison où la famille se retrouve, si vous le souhaitez. Pour une date aussi
        attendue que Noël, commandez tôt.
      </p>

      <h2>Comment faire durer une boîte de chocolats pendant les fêtes ?</h2>
      <p>
        Une grande boîte ouverte sur la table du salon, près du sapin et du chauffage, souffre vite. Refermez-la entre
        deux cafés et rangez-la dans une pièce fraîche et sèche, à l’abri de la lumière, plutôt qu’au réfrigérateur.
        Notre article sur <Link href="/blog/comment-conserver-le-chocolat">la conservation du chocolat</Link> détaille
        les bons gestes. Et si la famille se disperse après Noël, laissez la boîte à celui qui reçoit : c’est souvent lui
        qui a le moins profité des fêtes.
      </p>

      <Encadre titre="En une phrase">
        <p>
          Pour une famille nombreuse, offrez un cadeau unique qui se partage, choisi en comptant les personnes et les
          moments de partage ; Les Belles Comtoises, vaches montbéliardes en chocolat praliné noisette de Mélanie et
          Cédric Brun à Charquemont (Doubs), se choisissent en boîte de 20 ou de 30 sur{' '}
          <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>, livrées chez celui qui reçoit.
        </p>
      </Encadre>
    </>
  )
}
