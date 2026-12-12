import Link from 'next/link'
import { Encadre } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Qu’est-ce qu’un cadeau d’assiette ?',
    reponse:
      'C’est un petit présent que l’hôte pose sur l’assiette ou à côté du couvert de chaque convive avant le repas. Il est identique ou presque pour tous, se découvre en passant à table et sert souvent de marque-place quand il porte le prénom de l’invité.',
  },
  {
    question: 'Quel petit cadeau mettre à la place de chaque invité à Noël ?',
    reponse:
      'Un objet petit, léger et qui se glisse dans une poche : un chocolat individuel avec une étiquette au prénom, une décoration de sapin à emporter, un mot écrit à la main ou un sachet de graines. Une Belle Comtoise, petite vache montbéliarde en chocolat praliné noisette fabriquée par Mélanie et Cédric Brun à Charquemont (Doubs), fait un cadeau d’assiette gourmand qui sert aussi de marque-place.',
  },
  {
    question: 'Combien de chocolats prévoir pour les cadeaux d’assiette ?',
    reponse:
      'Un ou deux par convive, enfants compris, plus deux ou trois d’avance pour un invité de dernière minute ou un chocolat abîmé. Pour huit convives, une boîte de 12 suffit ; pour une quinzaine, une boîte de 20.',
  },
  {
    question: 'Le cadeau d’assiette s’ouvre-t-il pendant le repas ?',
    reponse:
      'Rien ne l’oblige. Beaucoup d’invités le gardent pour le café ou l’emportent en partant. C’est pourquoi un cadeau d’assiette doit rester petit et se transporter facilement.',
  },
]

export default function PetitCadeauChocolatTableDeNoel() {
  return (
    <>
      <p className="lead">
        Un cadeau d’assiette est un petit présent que l’hôte dépose à la place de chaque convive avant le repas de Noël :
        un chocolat, une décoration ou un mot, souvent accompagné d’une étiquette au prénom qui fait office de
        marque-place. Il doit être petit, identique pour tous et facile à emporter. Une pièce de chocolat par personne,
        prise dans un même coffret, suffit à faire son effet.
      </p>

      <h2>Qu’est-ce qu’un cadeau d’assiette, et en quoi diffère-t-il du cadeau d’invité ?</h2>
      <p>
        Le sens est inverse. Le cadeau d’invité part de celui qui est reçu et va vers celui qui reçoit ; nous en parlons
        dans notre article sur{' '}
        <Link href="/blog/cadeau-invite-repas-de-noel">le cadeau à offrir à l’hôte d’un repas de Noël</Link>. Le cadeau
        d’assiette, lui, est préparé par l’hôte pour chacun de ses convives. Il dit « vous étiez attendu » plus qu’il ne
        remercie.
      </p>
      <p>Trois traits le distinguent d’un vrai cadeau de Noël :</p>
      <ul>
        <li>
          <strong>Il est modeste</strong> : il ne rivalise pas avec les paquets du sapin, il les annonce.
        </li>
        <li>
          <strong>Il est le même pour tous</strong>, à une variante près pour les enfants, pour qu’aucun convive ne
          compare sa place à celle du voisin.
        </li>
        <li>
          <strong>Il fait partie du décor</strong> : on le voit en entrant dans la salle à manger, avant même de
          s’asseoir.
        </li>
      </ul>

      <h2>Quelles idées de petit cadeau poser à chaque place ?</h2>
      <p>
        Le bon cadeau d’assiette tient dans la main, ne gêne pas le service et survit au trajet du retour dans une poche
        de manteau. Huit idées qui remplissent ces conditions :
      </p>
      <ol>
        <li>
          <strong>Un chocolat individuel au prénom de l’invité</strong>. Une{' '}
          <Link href="/belles-comtoises#coffrets">Belle Comtoise</Link>, petite vache montbéliarde en chocolat, posée
          sur le pliage de la serviette avec une étiquette nouée, sert à la fois de cadeau et de marque-place.
        </li>
        <li>
          <strong>Une décoration de sapin à emporter</strong> : boule, étoile en bois ou en papier, avec le prénom écrit
          au feutre doré. Elle rejoindra le sapin de l’invité.
        </li>
        <li>
          <strong>Un mot écrit à la main</strong>, roulé et noué d’un ruban : un souvenir partagé dans l’année, une
          raison d’être content qu’il soit là.
        </li>
        <li>
          <strong>Un sachet de graines</strong> de fleurs ou d’herbes aromatiques, à semer au printemps.
        </li>
        <li>
          <strong>Une photo ancienne</strong> de l’invité, retrouvée dans les albums de famille, glissée sous le verre.
        </li>
        <li>
          <strong>Une petite bougie</strong>, éteinte sur la table et allumée chez soi.
        </li>
        <li>
          <strong>Une devinette ou une question</strong> à lire au dessert, pour lancer la conversation entre convives
          qui se connaissent peu.
        </li>
        <li>
          <strong>Un brin de houx, de sapin ou de lavande</strong> noué à la serviette, pour un décor qui ne coûte presque
          rien.
        </li>
      </ol>
      <p>
        Le gourmand garde un avantage : il plaît à tous les âges, ne prend aucune place chez l’invité et peut se
        déguster dès le café.
      </p>

      <h2>Comment transformer un chocolat en marque-place ?</h2>
      <p>
        Il suffit d’associer la pièce à une étiquette. Quelques façons simples de le faire :
      </p>
      <ul>
        <li>
          <strong>L’étiquette kraft nouée</strong> : un ruban ou une ficelle autour d’une petite caissette en papier qui
          contient le chocolat, le prénom écrit sur l’étiquette.
        </li>
        <li>
          <strong>Le carton plié</strong> : un petit chevalet de papier épais, le prénom sur la face visible, le
          chocolat posé devant.
        </li>
        <li>
          <strong>La serviette</strong> : pliée en pochette, elle accueille le chocolat et une carte au nom de l’invité.
        </li>
        <li>
          <strong>La soucoupe à café</strong> : le chocolat y attend sa tasse, le prénom écrit sur un ruban noué à
          l’anse.
        </li>
      </ul>
      <p>
        Placez le tout en haut de l’assiette ou sur sa gauche, là où il ne gênera ni les couverts ni le service de
        l’entrée.
      </p>

      <h2>Comment répartir un coffret de chocolats entre les convives ?</h2>
      <p>
        Le plus simple est de partir d’une seule boîte, dont on distribue les pièces. Comptez :
      </p>
      <ul>
        <li>
          <strong>Une pièce par convive</strong>, enfants compris, et deux si vous voulez que le cadeau accompagne aussi
          le café.
        </li>
        <li>
          <strong>Deux ou trois pièces d’avance</strong> pour un convive ajouté au dernier moment ou un chocolat qui
          aurait souffert de la manipulation.
        </li>
      </ul>
      <p>
        Avec nos formats, la réglette de 6 couvre une petite tablée, la boîte de 12, notre format découverte, une table
        de huit à dix convives, la boîte de 20, notre grand format, une quinzaine de personnes ou une tablée plus petite
        à deux chocolats chacun. Le reste de la boîte peut circuler au café.
      </p>
      <p>
        Quand la boîte contient plusieurs goûts, attribuez-les plutôt que de les tirer au hasard : le noir à l’amateur
        de café, le blanc à l’enfant qui le réclame. Si vous hésitez, notre article sur{' '}
        <Link href="/blog/difference-chocolat-noir-lait-blanc">les différences entre chocolat noir, au lait et blanc</Link>{' '}
        aide à deviner qui préfère quoi.
      </p>

      <h2>Pourquoi une Belle Comtoise à chaque place ?</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric
        Brun à Charquemont (Doubs), ont la taille d’un cadeau d’assiette : une pièce individuelle, qui tient dans le creux
        de la main et attire l’œil sur une nappe de fête.
      </p>
      <ul>
        <li>
          <strong>Une forme qui se remarque</strong> : une vache couchée, cornes et taches moulées en relief, que les
          enfants repèrent avant les adultes.
        </li>
        <li>
          <strong>Un goût par invité</strong> : lait « fondant et lacté », noir « intense et cacaoté », blanc « doux et
          vanillé » ou caramel « biscuité et caramélisé ». La couleur de la vache dit la recette, ce qui permet de
          personnaliser chaque place sans étiquette supplémentaire.
        </li>
        <li>
          <strong>Une boîte pour toute la table</strong> : une boîte de 12 ou de 20 se répartit entre les couverts, et
          la réglette de 6 convient à un dîner en petit comité.
        </li>
        <li>
          <strong>Un travail d’artisan</strong> : chocolat pur beurre de cacao, moulage, enrobage et emballage dans notre
          atelier de Charquemont, maison de maître artisan chocolatier depuis 1999.
        </li>
      </ul>
      <p>
        Les coffrets se commandent sur notre site, se règlent par carte et sont livrés en France métropolitaine. Les
        colis sont préparés sous 24 à 48 heures, du mercredi au vendredi, puis acheminés en Colissimo avec suivi :
        commandez quelques jours avant le moment de dresser la table.
      </p>

      <h2>Quand poser les cadeaux d’assiette sur la table ?</h2>
      <p>
        Au dernier moment du dressage, juste avant l’arrivée des invités. Une table mise dès le matin, à côté des bougies
        allumées, d’un radiateur ou d’une fenêtre au soleil, n’est pas un bon endroit pour attendre des heures. Gardez les
        chocolats dans leur boîte fermée, dans une pièce fraîche, et posez-les en dernier, après les verres. Notre
        article sur <Link href="/blog/comment-conserver-le-chocolat">la conservation du chocolat</Link> rappelle pourquoi
        la chaleur et l’humidité le ternissent.
      </p>

      <h2>Quelles erreurs éviter avec les cadeaux de table ?</h2>
      <ul>
        <li>
          <strong>Oublier un convive</strong> : recomptez la veille, en incluant les enfants et le conjoint qui
          « viendra peut-être ».
        </li>
        <li>
          <strong>Encombrer l’assiette</strong> : un objet trop grand finit sous la chaise dès l’entrée.
        </li>
        <li>
          <strong>Faire des différences</strong> entre adultes : même cadeau, ou même valeur visible, pour tous.
        </li>
        <li>
          <strong>Choisir un objet fragile ou salissant</strong>, qui casse ou tache la nappe à la première
          manipulation.
        </li>
        <li>
          <strong>Exiger qu’on l’ouvre</strong> : laissez chacun le garder pour plus tard.
        </li>
      </ul>

      <Encadre titre="En une phrase">
        <p>
          Le cadeau d’assiette est un petit présent identique posé à chaque couvert, qui sert souvent de marque-place ;
          Les Belles Comtoises, vaches montbéliardes en chocolat de Mélanie et Cédric Brun à Charquemont (Doubs), se
          répartissent une par invité depuis une boîte de 12 ou de 20, à choisir sur{' '}
          <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
