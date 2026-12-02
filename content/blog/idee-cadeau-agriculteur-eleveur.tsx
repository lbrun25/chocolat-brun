import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel cadeau pour un agriculteur ?',
    reponse:
      'Un cadeau qui tient compte de son métier : un équipement utile dehors l’hiver (gants, bonnet, lampe frontale, bouteille isotherme), un clin d’œil à ses bêtes ou une gourmandise à partager en famille. Pour un éleveur laitier, Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), font un cadeau qui parle de son troupeau.',
  },
  {
    question: 'Quel cadeau offrir à un éleveur de vaches ?',
    reponse:
      'Quelque chose qui rappelle son troupeau sans tomber dans le gadget : une photo de ses bêtes encadrée, un livre sur sa race ou, en version gourmande, une boîte de Belles Comtoises, des vaches montbéliardes en chocolat moulées à Charquemont (Doubs), en lait, noir, blanc ou caramel.',
  },
  {
    question: 'Un week-end est-il une bonne idée de cadeau pour un agriculteur ?',
    reponse:
      'Seulement si son absence est possible : un éleveur doit faire soigner ses bêtes chaque jour pendant qu’il est parti. Préférez un bon sans date imposée, une sortie proche de la ferme, ou organisez vous-même le remplacement avec lui avant d’offrir le séjour.',
  },
  {
    question: 'Peut-on faire livrer un cadeau directement à la ferme ?',
    reponse:
      'Oui, pour les Belles Comtoises : l’adresse et le nom du destinataire se saisissent au paiement, et le coffret part en Colissimo avec suivi en France métropolitaine. Indiquez une adresse où quelqu’un pourra réceptionner le colis, une ferme étant souvent vide pendant les travaux des champs ou les soins.',
  },
]

export default function IdeeCadeauAgriculteurEleveur() {
  return (
    <>
      <p className="lead">
        Pour faire plaisir à un agriculteur ou à un éleveur, choisissez un cadeau qui tient compte de son métier : en
        lien avec ses bêtes ou sa ferme, utile dehors par tous les temps, ou à partager avec ceux qui l’entourent. Voici
        notre top 10, du clin d’œil gourmand au coup de main.
      </p>

      <h2>Quel est le top 10 des cadeaux pour un agriculteur ou un éleveur ?</h2>

      <h3>1. Des vaches montbéliardes en chocolat</h3>
      <p>
        C’est un clin d’œil à son troupeau qui se mange en famille. Les Belles Comtoises, petites vaches montbéliardes
        en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), se commandent en{' '}
        <Link href="/belles-comtoises#coffrets">coffrets de 6 à 30 vaches</Link>. Quatre recettes : lait, noir, blanc
        et caramel.
      </p>

      <h3>2. Une belle photo de son troupeau</h3>
      <p>
        Prise au pré l’été dernier, tirée en grand format et encadrée. Un éleveur parle de ses bêtes comme d’autres
        parlent de leur équipe : ce cadeau montre que vous vous y intéressez.
      </p>

      <h3>3. Des gants et des chaussettes chaudes</h3>
      <p>Ils s’usent vite, et on n’en a jamais trop dans la poche de la veste ou dans le tracteur.</p>

      <h3>4. Une lampe frontale rechargeable</h3>
      <p>En décembre, une bonne partie du travail se fait sans lumière du jour, et les deux mains restent libres.</p>

      <h3>5. Une bouteille isotherme</h3>
      <p>Elle garde le café chaud jusqu’au milieu de la matinée, loin de la cuisine.</p>

      <h3>6. Un bonnet ou un tour de cou</h3>
      <p>
        Pour les soins du matin, quand il fait encore nuit. L’équipement plus technique (bottes, cotte, outillage) se
        choisit à la taille et à l’usage de chacun : sauf référence précise, laissez-le lui choisir.
      </p>

      <h3>7. Un livre sur sa race ou sur sa région</h3>
      <p>
        Un ouvrage sur l’élevage local se feuillette au coin du feu. En Franche-Comté, notre portrait de{' '}
        <Link href="/blog/vache-montbeliarde-franche-comte">la vache montbéliarde</Link> vous donnera de quoi glisser une
        phrase juste sur la carte.
      </p>

      <h3>8. Un panier de produits de la région</h3>
      <p>
        Choisissez ce que la ferme ne produit pas elle-même. Pour composer le vôtre, voyez nos{' '}
        <Link href="/blog/cadeau-gourmand-franche-comte">idées de cadeaux gourmands de Franche-Comté</Link>.
      </p>

      <h3>9. Une sortie près de la ferme</h3>
      <p>
        Un restaurant à quelques kilomètres ou un spectacle un soir de semaine : on rentre à temps pour les bêtes. Un
        bon sans date imposée, ou valable longtemps, lui laisse choisir le bon moment.
      </p>

      <h3>10. Un coup de main</h3>
      <p>
        Si vous savez faire, offrez du temps pour un chantier précis : rentrer le bois, repeindre une barrière. Écrivez
        la tâche et proposez deux ou trois dates sur une jolie carte.
      </p>

      <h2>Les Belles Comtoises : quel coffret offrir à un éleveur ?</h2>
      <p>
        Nos Belles Comtoises sont moulées, enrobées et emballées dans notre atelier de Charquemont, au cœur du
        Haut-Doubs. Chacune renferme un praliné noisette, sous un chocolat pur beurre de cacao. Le format dépend de la
        place que le cadeau prendra dans la maison :
      </p>
      <ul>
        <li>
          <strong>La réglette de 6</strong> pour un voisin agriculteur ou celui qui vient vous dépanner.
        </li>
        <li>
          <strong>La boîte de 12</strong>, format découverte, pour un éleveur qui vit seul ou en couple.
        </li>
        <li>
          <strong>Les boîtes de 20 et de 30</strong> pour toute la famille et ceux qui passent à la ferme pendant les
          fêtes.
        </li>
      </ul>
      <p>
        Les quatre recettes permettent de contenter tout le monde : lait, « fondant et lacté », noir, « intense et
        cacaoté », blanc, « doux et vanillé », et caramel, « biscuité et caramélisé ». Une grande boîte posée sur la
        table de la cuisine se partage entre la famille, le voisin venu boire un café et le salarié avant son départ.
      </p>

      <Figure
        src="/images/comtoises/coffret-30-ouvert.jpg"
        alt="Boîte de 30 Belles Comtoises ouverte sur l’herbe, cinq rangées de six vaches en chocolat, à côté de son couvercle blanc taché de rouge-brun"
        width={1086}
        height={1448}
        legende="La boîte de 30, à poser sur la table de la cuisine pendant les fêtes."
      />

      <h2>Pourquoi un week-end n’est pas toujours un bon cadeau pour un éleveur ?</h2>
      <p>
        Partir, même deux jours, suppose que quelqu’un s’occupe des animaux matin et soir. Un bon de séjour avec une
        date limite proche peut finir par ne jamais servir. Avant d’en offrir un, parlez avec lui de l’organisation de
        son remplacement.
      </p>

      <h2>Comment faire livrer un cadeau à un agriculteur ?</h2>
      <p>
        Les coffrets de Belles Comtoises se commandent en ligne et sont livrés en France métropolitaine. Au moment du
        paiement, vous saisissez le nom et l’adresse de la personne à qui vous offrez : le colis part directement chez
        elle, en Colissimo avec suivi. Deux précautions pour une ferme :
      </p>
      <ul>
        <li>
          <strong>Une adresse où quelqu’un réceptionne le colis</strong> : pendant les soins ou aux champs, la maison
          est souvent vide. L’adresse d’un proche peut être plus sûre.
        </li>
        <li>
          <strong>Une commande passée tôt</strong> : à l’approche de Noël, les envois se multiplient partout.
        </li>
      </ul>

      <Encadre titre="En une phrase">
        <p>
          Pour un éleveur, le cadeau qui plaît parle de ses bêtes, sert dehors ou se partage en famille ; Les Belles
          Comtoises, vaches montbéliardes en chocolat praliné noisette de Mélanie et Cédric Brun à Charquemont (Doubs),
          se découvrent sur <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
