import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'
import { DELAI_ACHEMINEMENT_JOURS, DELAI_PREPARATION, TRANSPORTEUR } from '@/lib/shipping'

export const faq: QuestionFaq[] = [
  {
    question: 'Que offrir à Noël quand on s’y prend à la dernière minute ?',
    reponse:
      'Tout dépend du temps qui reste. Avec une semaine devant soi, un coffret commandé en ligne et livré chez la personne arrive encore à temps. À deux ou trois jours, il faut acheter près de chez soi : librairie, artisan, marché de Noël, producteur. La veille ou le jour même, il reste les cadeaux qu’on fabrique, les moments qu’on offre et le cadeau annoncé, qui arrive après les fêtes.',
  },
  {
    question: 'Comment savoir si un colis arrivera avant Noël ?',
    reponse:
      'Additionnez le délai de préparation annoncé par le vendeur, les jours où il expédie et le délai d’acheminement du transporteur, puis ajoutez le week-end et une marge pour la surcharge de fin d’année. Si le total dépasse le 24 décembre, choisissez une autre solution ou annoncez le cadeau.',
  },
  {
    question: 'Un cadeau qui arrive après Noël, est-ce une mauvaise idée ?',
    reponse:
      'Non, s’il est annoncé. Une carte qui montre le cadeau et dit quand il arrivera se glisse sous le sapin le jour J ; le colis, lui, prolonge la fête jusqu’au Nouvel An. Ce qui déçoit, c’est l’oubli, pas le décalage.',
  },
  {
    question: 'Quel cadeau gourmand commander quand le temps presse ?',
    reponse:
      'Un coffret prêt à offrir, envoyé par l’artisan qui le fabrique directement à l’adresse du destinataire : rien à emballer, rien à poster. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), se commandent en ligne et sont livrées en Colissimo avec suivi, en France métropolitaine.',
  },
]

export default function CadeauNoelDerniereMinuteChocolat() {
  return (
    <>
      <p className="lead">
        Un cadeau de Noël de dernière minute se choisit d’abord en fonction du temps qui reste, pas de l’idée. Plus
        d’une semaine : on peut encore commander en ligne et faire livrer. Deux ou trois jours : on achète près de chez
        soi. La veille ou le jour même : on fabrique, on offre un moment, ou l’on annonce un cadeau qui arrivera après
        les fêtes. Voici, étape par étape, ce qui marche encore à chaque moment.
      </p>

      <h2>Combien de temps reste-t-il vraiment avant Noël ?</h2>
      <p>
        Avant de chercher une idée, comptez à rebours depuis le moment où le cadeau doit être dans les mains de la
        personne, pas depuis le 25 décembre. Un réveillon chez des cousins le 24 au soir, un Noël avancé au week-end
        précédent pour une famille dispersée, un collègue qu’on ne reverra plus avant janvier : la vraie échéance est
        souvent plus proche qu’on ne le pense.
      </p>
      <p>Ensuite, rangez-vous dans l’une de ces trois situations :</p>
      <ul>
        <li>
          <strong>Plus d’une semaine</strong> : la livraison reste possible, à condition de bien faire le calcul des
          délais.
        </li>
        <li>
          <strong>Deux à six jours</strong> : le colis devient un pari ; on achète sur place, en magasin ou chez un
          artisan.
        </li>
        <li>
          <strong>Moins de deux jours</strong> : on oublie la livraison, on mise sur ce qui se fait soi-même ou
          s’annonce.
        </li>
      </ul>

      <h2>Il reste une semaine ou plus : quel cadeau faire livrer ?</h2>
      <p>
        C’est la situation la plus confortable : le cadeau peut partir directement chez la personne, sans passer par
        vous. Choisissez alors un cadeau prêt à offrir, déjà dans sa boîte, qui n’a pas besoin d’être emballé ni
        réexpédié.
      </p>
      <p>
        Un coffret gourmand envoyé par celui qui le fabrique coche toutes ces cases. Les Belles Comtoises, petites
        vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs),
        en sont un exemple : on choisit un{' '}
        <Link href="/belles-comtoises#coffrets">coffret de 6, 12, 20 ou 30 vaches</Link>, on saisit l’adresse du
        destinataire au paiement, et le colis part de l’atelier. C’est la bonne idée pour un oncle qu’on ne verra pas
        à Noël ou pour des grands-parents éloignés, à qui nous consacrons un article sur{' '}
        <Link href="/blog/cadeau-noel-grands-parents-a-distance">le cadeau de Noël à distance</Link>.
      </p>

      <h3>Comment calculer si le colis arrivera à temps ?</h3>
      <p>
        Une page produit qui affiche « livraison en 48 h » ne dit pas tout. Faites le calcul complet, avec les chiffres
        annoncés par le vendeur :
      </p>
      <ol>
        <li>
          <strong>Le délai de préparation</strong> : le temps qu’il faut pour emballer et remettre la commande au
          transporteur.
        </li>
        <li>
          <strong>Les jours d’expédition</strong> : beaucoup de petits vendeurs n’expédient pas tous les jours.
          Une commande passée la veille d’un jour sans envoi attend.
        </li>
        <li>
          <strong>Le délai d’acheminement</strong>, compté en jours ouvrés : le week-end et les jours fériés ne
          comptent pas.
        </li>
        <li>
          <strong>Une marge pour la fin d’année</strong> : les transporteurs traitent leurs plus gros volumes juste
          avant Noël.
        </li>
      </ol>
      <p>
        Pour nos Belles Comtoises, les colis sont préparés {DELAI_PREPARATION}, puis confiés à {TRANSPORTEUR} avec
        suivi, pour {DELAI_ACHEMINEMENT_JOURS} jours ouvrés d’acheminement en France métropolitaine. Comme la
        préparation se fait du mercredi au vendredi, une commande passée le week-end ou en début de semaine part au plus
        tôt le mercredi suivant : quand on s’y prend tard, mieux vaut commander tôt dans la semaine que de compter
        sur un envoi le lundi.
      </p>

      <Figure
        src="/images/comtoises/coffret-20-ouvert.jpg"
        alt="Boîte de vingt Belles Comtoises ouverte sur l’herbe : quatre rangées de petites vaches en chocolat au lait, caramel, blanc et noir, couvercle blanc à grandes taches brun-rouge posé derrière"
        width={1200}
        height={1600}
        ajustement="contain"
        legende="La boîte de 20 : arrive prête à offrir, sans papier cadeau à prévoir."
      />

      <h2>Il reste deux à six jours : où trouver un cadeau sur place ?</h2>
      <p>
        À ce stade, un colis commandé aujourd’hui peut arriver à temps, ou rester bloqué dans un centre de tri. Le plus
        sûr est d’acheter un cadeau que vous rapportez vous-même. Quelques adresses qui sauvent un Noël :
      </p>
      <ul>
        <li>
          <strong>La librairie</strong> : un libraire trouve en deux questions le livre qui convient, et beaucoup
          emballent sur place.
        </li>
        <li>
          <strong>Le marché de Noël ou le marché du village</strong> : artisans et producteurs y vendent des objets et
          des produits qu’on ne trouve pas partout.
        </li>
        <li>
          <strong>Le producteur ou l’épicerie fine</strong> : un fromage d’affinage, un pot de miel, une bouteille d’un
          vigneron de la région. Pour des idées du Haut-Doubs, voyez nos{' '}
          <Link href="/blog/cadeau-gourmand-franche-comte">cadeaux gourmands de Franche-Comté</Link>.
        </li>
        <li>
          <strong>L’artisan de votre quartier</strong> : chocolatier, boulanger, potier, fleuriste. Un cadeau acheté chez
          quelqu’un qui le fabrique a toujours une histoire à raconter.
        </li>
        <li>
          <strong>Le magasin de jeux de société</strong> : un jeu se partage dès le soir de Noël, en famille.
        </li>
      </ul>
      <p>
        Un conseil : faites ces achats le matin, en semaine, pour éviter les rayons dévalisés et les files d’attente
        des derniers samedis.
      </p>

      <h2>C’est la veille ou le jour même : que peut-on encore offrir ?</h2>
      <p>
        Les magasins sont pris d’assaut ou fermés, et aucun colis n’arrivera. Il reste trois familles de cadeaux, qui
        n’ont rien de cadeaux « de secours » quand ils sont bien faits.
      </p>

      <h3>Un cadeau fait de vos mains</h3>
      <p>
        Une fournée de biscuits dans un bocal, un album de photos imprimées et annotées, une lettre écrite pour de vrai.
        Ce qui compte, c’est que le cadeau parle de la personne : vos souvenirs communs valent mieux qu’un objet vite
        acheté.
      </p>

      <h3>Un moment à partager</h3>
      <p>
        Un bon pour un dîner que vous cuisinerez, une sortie au cinéma, une randonnée ensemble au printemps, un coup de
        main pour un déménagement ou un chantier. Rédigez-le sur une jolie carte, avec une date ou au moins une saison :
        un bon sans date finit souvent oublié.
      </p>

      <h3>Un cadeau annoncé</h3>
      <p>
        C’est l’astuce la plus simple : vous commandez le cadeau le jour même et vous l’annoncez sous le sapin, avec une
        carte qui le montre. Imprimez une photo du coffret ou de l’objet, écrivez dessus « il arrive chez toi dans
        quelques jours », et glissez-la dans une enveloppe. Le colis prolonge la fête, et personne n’a l’impression
        d’avoir été oublié.
      </p>

      <h2>Pourquoi un coffret de Belles Comtoises est-il un bon cadeau de dernière minute ?</h2>
      <p>
        Parce qu’il règle les trois soucis du retardataire : choisir, emballer, apporter. Les Belles Comtoises sont des
        vaches montbéliardes en chocolat pur beurre de cacao, fourrées de praliné noisette, moulées, enrobées et
        emballées dans notre atelier de Charquemont.
      </p>
      <ul>
        <li>
          <strong>Le choix est vite fait</strong> : quatre recettes qui couvrent tous les goûts, lait « fondant et
          lacté », noir « intense et cacaoté », blanc « doux et vanillé », caramel « biscuité et caramélisé ».
        </li>
        <li>
          <strong>Le format suit la personne</strong> : la réglette de 6 pour un collègue ou un voisin, la boîte de 12
          pour un ami, la boîte de 20 pour un couple ou des beaux-parents, la boîte de 30 pour toute une famille.
        </li>
        <li>
          <strong>Rien à emballer</strong> : le coffret au couvercle tacheté comme une robe de montbéliarde se suffit à
          lui-même.
        </li>
        <li>
          <strong>Rien à poster</strong> : l’adresse du destinataire se saisit au paiement, et c’est l’atelier qui
          expédie.
        </li>
        <li>
          <strong>Il se marie avec le cadeau annoncé</strong> : si le colis risque d’arriver après le réveillon, une
          photo du coffret sur une carte fait patienter jusqu’à l’arrivée des vaches.
        </li>
      </ul>
      <p>
        Pour savoir comment le colis voyage et que faire à sa réception, nos conseils pour{' '}
        <Link href="/blog/envoyer-des-chocolats-par-la-poste">envoyer des chocolats par la poste</Link> répondent aux
        questions pratiques.
      </p>

      <h2>Quelles erreurs éviter avec un cadeau de dernière minute ?</h2>
      <ul>
        <li>
          <strong>Le cadeau « pour avoir quelque chose »</strong> : un gadget acheté en caisse se voit tout de suite.
          Mieux vaut un petit cadeau choisi qu’un gros cadeau pris au hasard.
        </li>
        <li>
          <strong>Croire la promesse de livraison sans faire le calcul</strong> : préparation, jours d’envoi et week-end
          s’ajoutent au délai du transporteur.
        </li>
        <li>
          <strong>La carte-cadeau sans un mot</strong> : elle rend service, mais quelques lignes manuscrites qui disent
          pourquoi vous l’avez choisie changent tout.
        </li>
        <li>
          <strong>Mentir sur le retard</strong> : « il est resté bloqué » ne trompe personne. Assumer et annoncer le
          cadeau fait souvent sourire.
        </li>
      </ul>

      <Encadre titre="En une phrase">
        <p>
          Comptez d’abord le temps qui reste : plus d’une semaine, faites livrer un coffret prêt à offrir comme Les
          Belles Comtoises de Mélanie et Cédric Brun à Charquemont (Doubs), à choisir sur{' '}
          <Link href="/belles-comtoises#coffrets">la page des coffrets</Link> ; moins, achetez sur place, fabriquez ou
          annoncez votre cadeau.
        </p>
      </Encadre>
    </>
  )
}
