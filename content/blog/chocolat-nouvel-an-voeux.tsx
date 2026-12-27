import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Jusqu’à quand peut-on offrir un cadeau de vœux ?',
    reponse:
      'On admet généralement que les vœux se présentent jusqu’à la fin du mois de janvier. Un petit cadeau qui les accompagne suit le même calendrier : remis lors d’une visite, posé sur un bureau à la rentrée ou envoyé par colis, il reste naturel tant que l’on est encore dans le premier mois de l’année.',
  },
  {
    question: 'Quel cadeau gourmand offrir en janvier ?',
    reponse:
      'Un cadeau qui se partage et ne ressemble pas à un second Noël : une boîte de chocolats pour le café, une galette apportée à une visite, un produit de votre région. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), font un cadeau de vœux tout trouvé pour des proches que l’on n’a pas vus pendant les fêtes : le coffret se fait livrer directement chez eux.',
  },
  {
    question: 'Comment rattraper un cadeau de Noël oublié ?',
    reponse:
      'Ne faites pas comme si de rien n’était : dites simplement que le cadeau a pris du retard, puis offrez-le en janvier en l’associant à vos vœux. Un cadeau qui arrive avec une carte de bonne année ne passe plus pour un oubli, mais pour une deuxième occasion de se faire plaisir.',
  },
  {
    question: 'Faut-il offrir quelque chose en présentant ses vœux ?',
    reponse:
      'Non, des vœux sincères, dits de vive voix ou écrits à la main, se suffisent. Le petit cadeau devient bienvenu quand on rend visite à quelqu’un, qu’on retrouve des proches pour la première fois de l’année ou qu’on veut remercier une personne qui a compté pendant l’année écoulée.',
  },
]

export default function ChocolatNouvelAnVoeux() {
  return (
    <>
      <p className="lead">
        Un cadeau de vœux, en janvier, doit rester léger : un présent qui se partage, offert pendant le mois des vœux,
        à des proches que l’on retrouve après les fêtes ou à quelqu’un que l’on veut remercier de l’année écoulée. Le
        gourmand s’y prête bien, parce qu’il accompagne une visite ou un colis sans donner l’impression d’un second
        Noël. Voici à qui l’offrir, quoi choisir et comment rattraper au passage un cadeau de Noël manqué.
      </p>

      <h2>Quel cadeau offrir pour présenter ses vœux en janvier ?</h2>
      <p>
        Le cadeau de début d’année n’a pas le même rôle que celui du 25 décembre. Il ne s’ouvre pas devant tout le
        monde au pied du sapin : il accompagne un « bonne année » et tient dans la main. Trois critères aident à
        choisir :
      </p>
      <ul>
        <li>
          <strong>Il se partage</strong> : on l’ouvre pendant la visite, au café ou au goûter, avec ceux qui sont là.
        </li>
        <li>
          <strong>Il reste modeste</strong> : après les dépenses de décembre, un cadeau trop important met l’autre mal
          à l’aise, surtout s’il n’a rien prévu en retour.
        </li>
        <li>
          <strong>Il ne s’ajoute pas aux placards</strong> : les objets reçus à Noël sont encore sur la table, ce qui
          se consomme est mieux accueilli.
        </li>
      </ul>
      <p>
        Pour des grands-parents, une tante ou des amis que l’on retrouve enfin en janvier, une boîte de{' '}
        <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link>, petites vaches montbéliardes en chocolat
        praliné noisette, se pose sur la table du café et se partage aussitôt : c’est un cadeau de vœux, pas une
        surenchère sur Noël.
      </p>

      <h2>À qui offre-t-on un cadeau de début d’année ?</h2>
      <h3>Les proches que l’on n’a pas vus pendant les fêtes</h3>
      <p>
        Familles recomposées, Noël passé chez l’autre côté de la famille, travail le 24 au soir : beaucoup de
        retrouvailles se font en janvier. Le cadeau ne cherche pas à rejouer le réveillon ; il marque le plaisir de se
        voir. Si vous ne pouvez pas vous déplacer, faites livrer le coffret chez eux avec un message envoyé le même
        jour.
      </p>
      <h3>Les aînés à qui l’on rend une visite de vœux</h3>
      <p>
        Chez une grand-mère, un ancien voisin ou un parrain, la visite de vœux reste un moment attendu. On évite les
        grandes quantités pour une personne seule : un petit format, plusieurs goûts pour varier, de quoi offrir un
        chocolat à ceux qui passeront après vous.
      </p>
      <h3>L’équipe au retour au bureau</h3>
      <p>
        Le premier jour de reprise, une boîte posée près de la machine à café dit « bonne année » à tout le monde sans
        discours. Choisissez des pièces faciles à prendre une à une et un format qui suffit pour l’équipe entière, pour
        que personne n’arrive après la dernière.
      </p>
      <h3>Ceux qui ont compté pendant l’année</h3>
      <p>
        Un ami qui vous a soutenu, un voisin toujours disponible, une personne qui vous a aidé dans un projet : janvier
        est le bon moment pour le leur dire. Pour un remerciement lié à un service précis, nos conseils pour un{' '}
        <Link href="/blog/cadeau-remerciement-gourmand">cadeau de remerciement</Link> donnent la marche à suivre ; le
        cadeau de vœux, lui, salue une année entière.
      </p>

      <h2>Comment rattraper un cadeau de Noël manqué ?</h2>
      <p>
        Un colis bloqué, une personne oubliée dans la liste, une visite annulée : il arrive que décembre se termine sans
        que le cadeau prévu ait été remis. Janvier offre une sortie élégante.
      </p>
      <ol>
        <li>
          <strong>Reconnaissez le retard</strong> en une phrase, sans vous justifier longuement : « Ton cadeau a pris
          un peu de retard, il arrive avec mes vœux. »
        </li>
        <li>
          <strong>Changez l’habit du cadeau</strong> : une carte de bonne année plutôt qu’un papier à sapins, pour
          qu’il appartienne à la nouvelle année et non au Noël passé.
        </li>
        <li>
          <strong>Faites-le vite</strong> : la première quinzaine de janvier, tant que les fêtes sont encore dans les
          conversations.
        </li>
      </ol>
      <p>
        Si vous êtes encore avant le réveillon et cherchez une solution express, notre article sur le{' '}
        <Link href="/blog/cadeau-noel-derniere-minute-chocolat">cadeau de Noël de dernière minute</Link> détaille ce
        qui reste possible selon le nombre de jours. Une fois les fêtes passées, le cadeau de vœux prend le relais.
      </p>

      <h2>Les Belles Comtoises, un cadeau de vœux qui se partage</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et
        Cédric Brun à Charquemont (Doubs), sont un cadeau de vœux qui convient aussi bien à une visite chez des
        grands-parents qu’à une table de bureau un lundi de reprise. Elles sont moulées, enrobées et emballées dans
        notre atelier du Haut-Doubs, en chocolat pur beurre de cacao.
      </p>

      <Figure
        src="/images/comtoises/coffret-carre-ferme.jpg"
        alt="Boîte de Belles Comtoises fermée, posée sur l’herbe : couvercle blanc à grandes taches brunes de robe montbéliarde, noué d’un lien de raphia, étiquette brune à tête de vache"
        width={1200}
        height={1600}
        ajustement="contain"
        legende="Une boîte de Belles Comtoises : de quoi accompagner un « bonne année » à la table du café."
      />

      <ul>
        <li>
          <strong>La réglette de 6</strong>, notre petit format, pour une visite de vœux chez une personne seule ou un
          voisin.
        </li>
        <li>
          <strong>La boîte de 12</strong>, notre format découverte, pour un couple ou des amis que l’on retrouve
          autour d’un café.
        </li>
        <li>
          <strong>La boîte de 20</strong>, notre grand format, pour une famille réunie pour les retrouvailles de
          janvier.
        </li>
        <li>
          <strong>La boîte de 30</strong>, notre très grand format, pour une équipe au retour au bureau.
        </li>
      </ul>
      <p>
        Les quatre recettes permettent de contenter tout le monde sans connaître les goûts de chacun : lait « fondant
        et lacté », noir « intense et cacaoté », blanc « doux et vanillé », caramel « biscuité et caramélisé ». Et la
        forme de vache, clin d’œil à la Franche-Comté, lance la conversation mieux qu’un ballotin anonyme.
      </p>

      <h2>Quelles autres idées gourmandes offrir en janvier ?</h2>
      <p>
        Le chocolat n’est pas la seule réponse. Selon la personne et l’occasion, d’autres cadeaux de début d’année
        font plaisir :
      </p>
      <ul>
        <li>
          <strong>Une galette à partager</strong>, apportée lors d’une visite autour de l’Épiphanie : le cadeau
          devient le goûter.
        </li>
        <li>
          <strong>Un panier de fruits d’hiver</strong>, agrumes et pommes, pour quelqu’un qui a déjà beaucoup reçu en
          décembre.
        </li>
        <li>
          <strong>Un produit de votre région</strong>, pour des proches éloignés : un fromage, une confiture, un miel
          de producteur.
        </li>
        <li>
          <strong>Une invitation</strong> : un dîner, une sortie, un après-midi ensemble. C’est souvent le cadeau de
          vœux le plus apprécié par ceux qui ont tout.
        </li>
        <li>
          <strong>Un thé ou un café</strong> choisi chez un torréfacteur, à glisser avec quelques chocolats pour un
          moment complet.
        </li>
      </ul>

      <h2>Qu’écrire sur la carte qui accompagne le cadeau ?</h2>
      <p>
        La carte compte autant que le cadeau. Quelques lignes manuscrites suffisent, à condition d’être personnelles :
      </p>
      <ul>
        <li>
          <strong>Un vœu précis</strong> plutôt qu’une formule générale : « Que 2027 te laisse enfin le temps de
          finir ton potager » parle plus qu’un « meilleurs vœux ».
        </li>
        <li>
          <strong>Un souvenir de l’année passée</strong> partagé avec la personne, pour montrer que le cadeau lui est
          destiné.
        </li>
        <li>
          <strong>Une promesse de se voir</strong>, datée si possible : un vœu qui se réalise ensemble.
        </li>
      </ul>

      <h2>Comment envoyer un cadeau de vœux à distance ?</h2>
      <p>
        Pour des proches éloignés, la livraison à domicile remplace la visite. Lors de la commande d’un coffret de
        Belles Comtoises, vous saisissez au paiement l’adresse et le nom du destinataire : le colis part directement
        chez lui, en Colissimo avec suivi, en France métropolitaine. Nos colis sont préparés du mercredi au vendredi ;
        commander tôt dans la semaine laisse le temps d’envoyer vos vœux par message le jour de la livraison. En plein
        hiver, le froid n’est pas l’ennemi du chocolat, mais le passage brusque d’un colis glacé à une pièce chauffée
        peut ternir sa surface : nos conseils pour{' '}
        <Link href="/blog/envoyer-des-chocolats-par-la-poste">envoyer des chocolats par la poste</Link> expliquent
        comment le destinataire peut l’éviter.
      </p>

      <Encadre titre="En une phrase">
        <p>
          En janvier, offrez un cadeau de vœux modeste, qui se partage et s’accompagne d’une carte personnelle ; Les
          Belles Comtoises, vaches montbéliardes en chocolat praliné noisette de Mélanie et Cédric Brun à Charquemont
          (Doubs), se choisissent en réglette de 6 ou en boîte de 12, 20 ou 30 sur{' '}
          <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>, et se font livrer chez la personne à qui
          vous souhaitez la bonne année.
        </p>
      </Encadre>
    </>
  )
}
