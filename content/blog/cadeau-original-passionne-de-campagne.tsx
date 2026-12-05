import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel cadeau original pour quelqu’un qui aime la campagne ?',
    reponse:
      'Un cadeau qui se vit ou qui sert dehors plutôt qu’un objet de décoration : un nichoir et un guide des oiseaux, des graines de variétés anciennes, un atelier chez un artisan, un week-end en gîte, ou une gourmandise qui raconte un terroir. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), sont un cadeau gourmand tout trouvé pour un amoureux de la campagne.',
  },
  {
    question: 'Quel cadeau offrir à un néo-rural qui vient de s’installer ?',
    reponse:
      'Pensez à ce qui sert la première année : un outil de jardin solide, des bocaux pour les premières récoltes, un bon chez un commerçant du village pour l’aider à s’y faire connaître, une carte de randonnée de son nouveau secteur. Évitez les objets qu’il faudra encore ranger dans des cartons à peine vidés.',
  },
  {
    question: 'Quel cadeau pour un citadin qui rêve de campagne ?',
    reponse:
      'Apportez-lui la campagne en ville ou emmenez-le à la campagne : quelques plants d’aromatiques pour le balcon, un panier de produits de producteurs, un week-end dans un gîte ou une chambre d’hôtes. Un coffret de vaches en chocolat livré à son adresse lui fait aussi voyager la campagne jusqu’à son appartement.',
  },
  {
    question: 'Peut-on offrir des poules ou un animal à quelqu’un qui vit à la campagne ?',
    reponse:
      'Pas sans lui en avoir parlé. Un animal demande un abri, des soins quotidiens et quelqu’un pour s’en occuper pendant les absences. Si l’envie est là, offrez plutôt le matériel ou un livre sur le sujet, et laissez la personne choisir le moment et les animaux.',
  },
]

export default function CadeauOriginalPassionneDeCampagne() {
  return (
    <>
      <p className="lead">
        Pour quelqu’un qui aime la campagne, le cadeau original est celui qui sert au grand air ou qui en apporte un
        morceau : un nichoir à poser au jardin, des graines anciennes, un atelier chez un artisan, un week-end au vert,
        ou une gourmandise qui raconte un terroir. L’important est de viser ce que la personne vit déjà, ou rêve de vivre,
        plutôt qu’un objet de plus au décor « champêtre ».
      </p>

      <h2>Qui est votre passionné de campagne ?</h2>
      <p>
        Le même mot cache des envies très différentes. Avant de chercher, situez la personne :
      </p>
      <ul>
        <li>
          <strong>Le citadin qui rêve de verdure</strong> : il vit en appartement, compte les jours jusqu’aux vacances
          et parle de « s’installer un jour au calme ».
        </li>
        <li>
          <strong>Le néo-rural</strong>, installé depuis peu dans un village : il découvre l’hiver sans trottoirs
          éclairés, le potager et la vie d’un bourg où tout le monde se connaît.
        </li>
        <li>
          <strong>Le jardinier</strong>, pour qui la campagne commence au fond de son terrain et se mesure en semis.
        </li>
        <li>
          <strong>Le promeneur</strong>, qui connaît chaque chemin à des kilomètres autour de chez lui et sort par tous
          les temps.
        </li>
      </ul>
      <p>
        Si votre proche aime surtout les vaches, nos{' '}
        <Link href="/blog/idee-cadeau-amoureux-des-vaches">idées de cadeaux pour un amoureux des vaches</Link> vont plus
        loin sur ce terrain. Ici, c’est le paysage, le rythme et le goût de la campagne qui comptent.
      </p>

      <h2>Quel est le top 10 des cadeaux originaux pour un amoureux de la campagne ?</h2>

      <h3>1. Une campagne qui se déguste : des vaches en chocolat</h3>
      <p>
        Le cadeau gourmand plaît à tous les profils, et il ne prend pas de place. Les Belles Comtoises, petites vaches
        montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), mettent
        un pâturage du Haut-Doubs sur la table du goûter. Elles se choisissent en{' '}
        <Link href="/belles-comtoises#coffrets">coffrets de 6 à 30 vaches</Link>, en quatre recettes, et se font livrer
        directement chez la personne.
      </p>

      <Figure
        src="/images/accueil/belles-comtoises-paille.webp"
        alt="Quatre Belles Comtoises posées dans la paille : petites vaches couchées en chocolat blanc, caramel, au lait et noir, cornes, naseaux et taches moulés en relief"
        width={1536}
        height={1024}
        legende="Blanc, caramel, lait et noir : les quatre recettes des Belles Comtoises."
      />

      <h3>2. Un nichoir et un guide des oiseaux</h3>
      <p>
        Posé en hiver, un nichoir a le temps d’être adopté au printemps. Ajoutez un petit guide d’identification et la
        personne saura enfin qui chante sous ses fenêtres.
      </p>

      <h3>3. Des graines de variétés anciennes</h3>
      <p>
        Tomates aux formes oubliées, haricots à rames, fleurs pour les abeilles : un assortiment de semences se glisse
        dans une enveloppe et se rêve tout l’hiver, catalogue sur les genoux.
      </p>

      <h3>4. Un outil de jardin qui durera</h3>
      <p>
        Un sécateur ou un transplantoir de bonne facture, qui se répare et s’affûte, vaut mieux qu’un kit complet de
        mauvaise qualité. Demandez discrètement ce qui manque à sa remise.
      </p>

      <h3>5. Un atelier chez un artisan</h3>
      <p>
        Vannerie, pain au levain, taille des arbres fruitiers, cuisine des plantes sauvages : beaucoup d’artisans et
        d’associations proposent des journées d’initiation. Offrez la date, ou un bon à utiliser à la belle saison.
      </p>

      <h3>6. Une paire de jumelles pour les balades</h3>
      <p>
        Pour le promeneur, c’est l’objet qui change une sortie : un chevreuil en lisière, une buse posée sur un piquet.
        Des jumelles légères tiennent dans la poche de la veste.
      </p>

      <h3>7. La carte de randonnée de son secteur</h3>
      <p>
        Une carte détaillée de son coin, éventuellement encadrée, sert à préparer les sorties et fait un beau mur. Pour
        un néo-rural, c’est aussi un bon moyen d’apprendre les noms des hameaux.
      </p>

      <h3>8. Des bocaux pour les récoltes</h3>
      <p>
        Confitures, coulis, légumes du potager : un lot de bocaux et quelques étiquettes jolies accompagnent la première
        saison d’un jardin.
      </p>

      <h3>9. Un panier de producteurs</h3>
      <p>
        Fromage, miel, pain, charcuterie achetés directement à la ferme ou au marché : chaque produit a un visage. Pour
        un panier franc-comtois, voyez nos{' '}
        <Link href="/blog/cadeau-gourmand-franche-comte">idées de cadeaux gourmands de Franche-Comté</Link>.
      </p>

      <h3>10. Un week-end au vert</h3>
      <p>
        Pour le citadin, rien ne remplace un séjour : un gîte au bord d’un pâturage, une chambre d’hôtes dans un
        village. Choisissez une saison où l’on profite du dehors, et laissez-lui fixer les dates.
      </p>

      <h2>Quel cadeau pour un néo-rural qui découvre la vie au village ?</h2>
      <p>
        La première année à la campagne est faite de découvertes, pas toutes faciles : les distances, l’hiver, le
        potager qui ne pousse pas comme prévu. Les cadeaux qui l’aident vraiment :
      </p>
      <ul>
        <li>
          <strong>Ce qui sert dès maintenant</strong> : une bonne lampe torche pour le chemin du bûcher, un paillasson
          solide pour la boue, une boîte à outils de base.
        </li>
        <li>
          <strong>Ce qui l’ancre dans le village</strong> : un bon chez la boulangerie ou l’épicerie du coin, l’adhésion
          à une association locale, un livre sur l’histoire de la commune s’il en existe un.
        </li>
        <li>
          <strong>Ce qui se partage avec les voisins</strong> : une boîte de chocolats à poser sur la table quand on les
          invite pour la première fois, c’est souvent ainsi que commencent les bonnes relations de voisinage.
        </li>
      </ul>

      <h2>Quel coffret de Belles Comtoises pour un passionné de campagne ?</h2>
      <p>
        Nos Belles Comtoises sont moulées, enrobées et emballées dans notre atelier de Charquemont, au cœur du
        Haut-Doubs, une région de pâturages et de fermes comtoises. Sous le chocolat pur beurre de cacao, un praliné
        noisette. Selon la personne :
      </p>
      <ul>
        <li>
          <strong>La réglette de 6</strong>, petit format, à glisser avec un sachet de graines ou un bon pour un atelier.
        </li>
        <li>
          <strong>La boîte de 12</strong>, format découverte, pour un citadin qui goûtera la campagne depuis son canapé.
        </li>
        <li>
          <strong>La boîte de 20</strong>, grand format, pour un néo-rural qui reçoit ses nouveaux voisins.
        </li>
        <li>
          <strong>La boîte de 30</strong>, très grand format, pour une famille entière installée à la campagne.
        </li>
      </ul>
      <p>
        Les quatre recettes couvrent tous les goûts : lait, « fondant et lacté » ; noir, « intense et cacaoté » ; blanc,
        « doux et vanillé » ; caramel, « biscuité et caramélisé ». Le coffret se commande en ligne, et l’adresse du
        destinataire se saisit au paiement : il part en Colissimo avec suivi, en France métropolitaine. À l’approche
        des fêtes, mieux vaut commander tôt ; nos conseils pour{' '}
        <Link href="/blog/envoyer-des-chocolats-par-la-poste">envoyer des chocolats par la poste</Link> expliquent
        comment le colis voyage.
      </p>

      <h2>Quels cadeaux « campagne » vaut-il mieux éviter ?</h2>
      <ul>
        <li>
          <strong>La décoration champêtre en série</strong> : arrosoir en zinc décoratif, pancarte « Vive la campagne »,
          coq en résine. Pour quelqu’un qui vit dehors, c’est souvent le cadeau qui finit au grenier.
        </li>
        <li>
          <strong>Un animal vivant sans accord</strong> : poules, lapin ou chèvre engagent la personne pour des années.
          On en parle d’abord.
        </li>
        <li>
          <strong>Le matériel technique choisi à sa place</strong> : bottes, tronçonneuse, vêtements de travail se
          choisissent à la taille et à l’usage. Mieux vaut un bon chez le commerçant qui les vend.
        </li>
        <li>
          <strong>Le séjour à date fixe</strong> : à la campagne, la météo et les travaux du jardin décident. Un bon
          valable longtemps laisse choisir le bon week-end.
        </li>
      </ul>

      <Encadre titre="En une phrase">
        <p>
          Pour un amoureux de la campagne, offrez ce qui sert dehors ou fait vivre le grand air, et ajoutez une
          campagne qui se déguste : Les Belles Comtoises, montbéliardes en chocolat praliné noisette de Mélanie et
          Cédric Brun à Charquemont (Doubs), à choisir sur <Link href="/belles-comtoises#coffrets">la page des
          coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
