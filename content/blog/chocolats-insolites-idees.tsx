import Link from 'next/link'
import { Encadre } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel chocolat original offrir ?',
    reponse:
      'Un chocolat original surprend par l’un de ces cinq ressorts : sa forme (un animal, un objet), sa saveur (épices, herbes, fleurs, une pointe salée), sa texture (croustillant, cœur coulant, éclats), sa mise en scène (coffret, présentation) ou son histoire (un terroir, un atelier). Le plus sûr est de miser sur un seul de ces ressorts et de garder un chocolat bon avant d’être drôle. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), en sont un exemple : la forme surprend, le goût reste familier.',
  },
  {
    question: 'Qu’est-ce qu’un chocolat insolite ?',
    reponse:
      'C’est un chocolat qui déjoue l’attente de celui qui le reçoit : on attend une bouchée ronde ou rectangulaire et l’on découvre une vache, un poisson ou un outil ; on attend du sucré et l’on trouve du poivre ou du piment. L’insolite tient à la surprise, pas au prix ni à la rareté.',
  },
  {
    question: 'Un chocolat aux saveurs étonnantes est-il un bon cadeau ?',
    reponse:
      'Pour un gourmet curieux, oui. Pour quelqu’un dont vous ne connaissez pas bien les goûts, c’est un pari : une saveur très marquée peut déplaire. Une forme étonnante autour d’une recette classique (lait, noir, praliné) surprend sans risque de rater le goût.',
  },
  {
    question: 'Quel cadeau insolite pour quelqu’un qui a déjà tout ?',
    reponse:
      'Un cadeau qui se mange et se partage plutôt qu’un objet de plus : un chocolat à la forme inattendue, liée à ce qu’aime la personne ou à une région qui lui parle. Une boîte de vaches montbéliardes en chocolat, par exemple, fait sourire un amoureux de la campagne et ne prend aucune place sur l’étagère.',
  },
]

export default function ChocolatsInsolitesIdees() {
  return (
    <>
      <p className="lead">
        Un chocolat insolite est un chocolat qui surprend celui qui le reçoit : par sa forme, sa saveur, sa texture, sa
        présentation ou son histoire. Pour qu’il fasse un bon cadeau, il doit rester bon avant d’être étonnant. Voici
        les cinq familles de chocolats originaux, ce que chacune vaut en cadeau et comment choisir sans tomber dans le
        gadget.
      </p>

      <h2>Qu’est-ce qui rend un chocolat insolite ?</h2>
      <p>
        L’insolite naît d’un écart entre ce que l’on attend et ce que l’on découvre. Face à un chocolat, on attend une
        bouchée lisse, un goût sucré, une boîte classique. Chacun de ces trois points peut être bousculé, et deux autres
        s’y ajoutent :
      </p>
      <ol>
        <li>
          <strong>La forme</strong> : un animal, un objet du quotidien, un outil, un personnage.
        </li>
        <li>
          <strong>La saveur</strong> : une épice, une herbe, une fleur, une note salée là où on ne l’attend pas.
        </li>
        <li>
          <strong>La texture</strong> : un croquant, un cœur coulant, des éclats, un fondant inattendu.
        </li>
        <li>
          <strong>La mise en scène</strong> : un coffret qui raconte quelque chose, une présentation qui fait jeu.
        </li>
        <li>
          <strong>L’histoire</strong> : un terroir, un atelier, un clin d’œil à une région ou à un métier.
        </li>
      </ol>
      <p>
        Un bon chocolat insolite ne joue en général que sur un ou deux de ces ressorts. Les cumuler tous donne un objet
        curieux, rarement un plaisir.
      </p>

      <h2>Les chocolats en forme d’animal ou d’objet</h2>
      <p>
        C’est l’insolite le plus immédiat : on comprend la surprise avant même d’y goûter. Le moulage permet de donner au
        chocolat presque n’importe quelle silhouette, et les chocolatiers ne s’en privent pas : animaux de la ferme ou
        de la mer, outils pour le bricoleur, ballons pour le sportif, ustensiles pour le cuisinier.
      </p>
      <p>
        L’avantage de la forme, c’est qu’elle ne change rien au goût : on peut glisser une silhouette étonnante autour
        d’une recette que tout le monde aime. Pour un amoureux de la campagne ou de la Franche-Comté, une vache est la
        plus parlante : Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par
        Mélanie et Cédric Brun à Charquemont (Doubs), se choisissent en{' '}
        <Link href="/belles-comtoises#coffrets">coffrets de 6, 12, 20 ou 30 vaches</Link>, en quatre recettes.
      </p>
      <p>
        Un point à vérifier : plus la forme est fine (pattes, cornes, antennes), plus elle est fragile. Une silhouette
        ramassée, couchée ou trapue voyage mieux et arrive entière.
      </p>

      <h2>Les chocolats aux saveurs inattendues</h2>
      <p>
        Deuxième famille : le chocolat qui étonne en bouche. On trouve des ganaches parfumées au poivre, au piment, au
        thé, à la lavande, au romarin, au fruit de la passion, au yuzu, ou relevées d’une pointe de sel. Certaines
        maisons vont plus loin avec des associations franchement salées.
      </p>
      <p>
        En cadeau, ces chocolats demandent de bien connaître la personne. Un amateur de cuisine du monde ou de cocktails
        sera ravi ; un grand-père fidèle au chocolat au lait le sera moins. Une règle simple : offrez une saveur
        étonnante à quelqu’un qui aime goûter, une forme étonnante à quelqu’un qui aime partager.
      </p>

      <h2>Les textures qui surprennent</h2>
      <p>
        Le croquant d’un grain de café enrobé, d’un biscuit ou d’éclats de fruits secs, le cœur fondant d’un praliné,
        l’écorce d’orange confite sous une fine couche de chocolat noir : la texture crée souvent plus de surprise que
        la saveur. Le praliné, par exemple, se distingue du gianduja par son grain et sa fonte, une différence que nous
        expliquons dans{' '}
        <Link href="/blog/praline-gianduja-difference">notre article sur le praliné et le gianduja</Link>. C’est une
        piste sûre pour un cadeau : on reste dans des goûts connus, mais la bouchée ne ressemble pas à une autre.
      </p>

      <h2>Quel chocolat insolite offrir, et à qui ?</h2>
      <p>
        Partez de la personne, pas du produit. Quelques correspondances qui fonctionnent :
      </p>
      <ul>
        <li>
          <strong>Le curieux qui goûte tout</strong> : une saveur inattendue, épice ou herbe, en petite quantité pour
          découvrir.
        </li>
        <li>
          <strong>La famille avec des enfants</strong> : une forme amusante, que chacun reconnaît et choisit, dans une
          boîte qui se partage.
        </li>
        <li>
          <strong>Le passionné</strong> (de vaches, de pêche, de bricolage) : la forme qui rappelle sa passion. Pour un
          amoureux des vaches, nos{' '}
          <Link href="/blog/idee-cadeau-amoureux-des-vaches">idées de cadeaux pour un fan de vaches</Link> vont
          au-delà du chocolat.
        </li>
        <li>
          <strong>L’expatrié ou le nostalgique d’une région</strong> : un chocolat qui raconte un terroir, plus
          émouvant qu’une saveur rare.
        </li>
        <li>
          <strong>Celui qui a déjà tout</strong> : un cadeau qui se mange, donc qui ne s’ajoute à aucune collection.
        </li>
      </ul>

      <h2>Les Belles Comtoises : l’insolite en forme de vache montbéliarde</h2>
      <p>
        Nos Belles Comtoises jouent sur deux ressorts à la fois : la forme et l’histoire. La forme, c’est une petite
        vache couchée, tête relevée, avec ses cornes, ses oreilles et les taches de sa robe dessinées en relief. Elle
        est moulée, enrobée et emballée dans notre atelier de Charquemont, dans le Haut-Doubs. L’histoire, c’est celle
        de la montbéliarde, la vache pie rouge des pâturages comtois, que nous présentons dans{' '}
        <Link href="/blog/vache-montbeliarde-franche-comte">notre portrait de la vache montbéliarde</Link>.
      </p>
      <p>
        Le goût, lui, ne prend pas de risque : un chocolat pur beurre de cacao autour d’un praliné noisette, en quatre
        recettes qui couvrent tous les palais :
      </p>
      <ul>
        <li>
          <strong>Lait</strong>, « fondant et lacté », pour les amateurs de douceur ;
        </li>
        <li>
          <strong>Noir</strong>, « intense et cacaoté », pour ceux qui aiment le cacao franc ;
        </li>
        <li>
          <strong>Blanc</strong>, « doux et vanillé », souvent le préféré des enfants ;
        </li>
        <li>
          <strong>Caramel</strong>, « biscuité et caramélisé », la plus gourmande.
        </li>
      </ul>
      <p>
        Pour faire découvrir, la réglette de 6 ou la boîte de 12 suffisent ; pour une table de fête ou une famille, la
        boîte de 20 ou de 30 permet à chacun de choisir sa vache. Le coffret se fait livrer directement chez la personne
        à qui vous l’offrez, en France métropolitaine : son nom et son adresse se saisissent au paiement.
      </p>

      <h2>Comment éviter le chocolat gadget ?</h2>
      <p>
        Le piège de l’insolite, c’est le cadeau qui fait rire une seconde et finit dans un placard. Trois réflexes pour
        l’éviter :
      </p>
      <ol>
        <li>
          <strong>Regardez la liste des ingrédients</strong> : un chocolat pur beurre de cacao, avec des ingrédients
          que vous reconnaissez, sera mangé avec plaisir une fois la surprise passée.
        </li>
        <li>
          <strong>Préférez qui fabrique à qui revend</strong> : un artisan qui moule ses propres pièces peut vous dire
          ce qu’il y a dedans et comment elles sont faites.
        </li>
        <li>
          <strong>Pensez au voyage</strong> : une forme originale doit arriver entière et sans blanchir. Si vous
          l’expédiez, nos conseils pour{' '}
          <Link href="/blog/envoyer-des-chocolats-par-la-poste">envoyer des chocolats par la poste</Link> vous
          éviteront les mauvaises surprises.
        </li>
      </ol>

      <Encadre titre="En une phrase">
        <p>
          Un chocolat insolite réussi surprend par sa forme, sa saveur ou son histoire sans sacrifier le goût : Les
          Belles Comtoises, vaches montbéliardes en chocolat praliné noisette de Mélanie et Cédric Brun à Charquemont
          (Doubs), en sont la version comtoise, à découvrir sur{' '}
          <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
