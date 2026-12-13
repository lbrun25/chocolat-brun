import Link from 'next/link'
import { Cta, Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'
import { CONDITIONNEMENT } from '@/lib/catalogue'

export const faq: QuestionFaq[] = [
  {
    question: 'Que mettre dans un panier de bienvenue de gîte ?',
    reponse:
      'De quoi se faire une boisson chaude (café, thé, sucre), de l’eau, une douceur emballée une par une, un produit de la région et un mot écrit à la main avec les informations utiles du premier soir. Tout doit tenir hors du réfrigérateur et rester fermé jusqu’à l’arrivée des voyageurs.',
  },
  {
    question: 'Faut-il offrir un cadeau de bienvenue en chambre d’hôtes ?',
    reponse:
      'Rien ne l’impose : c’est un usage, pas une obligation. Mais les voyageurs le remarquent et le mentionnent volontiers dans leurs avis. En chambre d’hôtes, l’hôte est présent : l’attention peut être servie avec la boisson d’arrivée ou déposée sur la table de nuit.',
  },
  {
    question: 'Quel chocolat offrir aux voyageurs d’un gîte ou d’une chambre d’hôtes ?',
    reponse:
      'Une bouchée emballée individuellement, qui se garde sur le plateau jusqu’à l’arrivée et se partage entre tous les occupants. Les petits beurres et les petits poissons en chocolat de Mélanie et Cédric Brun, fabriqués dans leur atelier de Charquemont (Doubs) et réservés aux professionnels, sont faits pour l’accueil des gîtes et chambres d’hôtes.',
  },
  {
    question: 'Combien de chocolats prévoir pour un panier d’accueil ?',
    reponse:
      'Comptez par personne, pas par logement : deux pièces par voyageur pour un gîte (une à l’arrivée, une pour le séjour), une par personne et par nuit en chambre d’hôtes si l’attention est renouvelée. Calculez ensuite sur le nombre de séjours de la saison.',
  },
]

export default function ChocolatAccueilChambreDHotes() {
  return (
    <>
      <p className="lead">
        Un cadeau de bienvenue en chambre d’hôtes ou en gîte, c’est une petite attention qui attend les voyageurs à leur
        arrivée : de quoi se faire un café ou un thé, une douceur, un produit de la région et un mot écrit à la main. Elle
        n’a pas besoin d’être grande. Elle doit être prête avant l’arrivée, tenir seule plusieurs heures et se partager
        entre tous les occupants. Voici quoi y mettre, en quelle quantité et comment l’organiser d’un séjour à l’autre.
      </p>

      <h2>Que mettre dans un panier d’accueil de gîte ou de chambre d’hôtes ?</h2>
      <p>Cinq éléments suffisent. Ils répondent aux besoins des premières heures, quand on pose les valises.</p>
      <ul>
        <li>
          <strong>Une boisson chaude</strong> : café pour la machine du logement, sachets de thé et d’infusion, sucre.
          Après la route, c’est souvent la première chose que l’on cherche.
        </li>
        <li>
          <strong>De l’eau</strong>, une ou deux bouteilles, surtout si les voyageurs arrivent tard et que les commerces
          sont fermés.
        </li>
        <li>
          <strong>Une douceur emballée une par une</strong>. Une bouchée de chocolat comme les{' '}
          <Link href="/petits-beurres">petits beurres en chocolat</Link> de Mélanie et Cédric Brun, moulés et emballés
          dans leur atelier de Charquemont (Doubs), se pose sur le plateau le matin et attend sans souci des voyageurs
          arrivés le soir.
        </li>
        <li>
          <strong>Un produit de la région</strong> : un pot de miel, une confiture, une spécialité du coin. Il dit où
          l’on est mieux qu’une brochure.
        </li>
        <li>
          <strong>Un mot écrit à la main</strong>, avec le code wifi, l’heure d’ouverture de la boulangerie la plus
          proche et un numéro où vous joindre.
        </li>
      </ul>
      <p>
        Ce qui n’y a pas sa place : un produit entamé laissé par les voyageurs précédents, un produit frais posé hors du
        réfrigérateur, un objet publicitaire. Mieux vaut un plateau court et net qu’une corbeille remplie au hasard.
      </p>

      <h2>Gîte ou chambre d’hôtes : l’accueil n’est pas le même</h2>
      <h3>En chambre d’hôtes, vous êtes là</h3>
      <p>
        Vous ouvrez la porte, vous montrez la chambre, vous proposez souvent quelque chose à boire. L’attention peut donc
        être <strong>servie</strong> : un chocolat posé sur la soucoupe du thé d’arrivée, puis une pièce sur la table de
        nuit de la chambre. Au petit-déjeuner, quelques grains de café enrobés de chocolat près des tasses prolongent le
        geste sans rien coûter en temps.
      </p>
      <h3>En gîte, le plateau doit se débrouiller seul</h3>
      <p>
        Les voyageurs arrivent souvent à une heure incertaine, parfois avec une boîte à clés. Le plateau est préparé des
        heures avant et personne ne le surveille. Tout doit donc être fermé, posé sur la table de la cuisine ou du séjour,
        loin du poêle, du radiateur et de la fenêtre exposée au soleil. Et il doit suffire à un groupe : un gîte accueille
        souvent une famille ou plusieurs couples, qui se partagent la même corbeille.
      </p>

      <h2>Quel chocolat choisir pour un plateau d’accueil ?</h2>
      <p>Trois critères comptent davantage que la quantité.</p>
      <ul>
        <li>
          <strong>L’emballage individuel</strong> : il protège le chocolat pendant l’attente, se prend sans toucher les
          autres pièces et se garde pour plus tard, dans une poche de randonnée ou la boîte à gants.
        </li>
        <li>
          <strong>Une forme qui fait sourire</strong> : une bouchée qui ressemble à un biscuit ou à un poisson attire
          l’œil sur le plateau et fait parler les enfants.
        </li>
        <li>
          <strong>Plusieurs recettes</strong> : pour un groupe, mélangez lait, noir et blanc. Chacun trouve la sienne, et
          personne ne se retrouve avec une pièce qu’il ne mange pas. Pour les nuances entre ces chocolats, voyez{' '}
          <Link href="/blog/difference-chocolat-noir-lait-blanc">notre article sur le noir, le lait et le blanc</Link>.
        </li>
      </ul>

      <Figure
        src="/images/petits-beurres/ambiance.jpg"
        alt="Petits beurres en chocolat au lait empilés entre une tasse de thé en verre et une tasse de café noir, un chocolat emballé dans un sachet brun marqué « Chocolat » et des grains de café sur une nappe beige"
        width={1400}
        height={417}
        legende="Le thé ou le café de l’arrivée, et une bouchée emballée à côté : l’essentiel d’un plateau d’accueil."
      />

      <h2>Quelles gammes pros pour l’accueil des gîtes et chambres d’hôtes ?</h2>
      <p>
        Nos quatre gammes professionnelles sont emballées une par une dans l’atelier de Charquemont. Voici comment
        chacune trouve sa place dans un hébergement :
      </p>
      <ul>
        <li>
          <strong>Les petits beurres</strong>, en lait, noir, noir au café et blanc : la pièce du plateau d’accueil. Leur
          forme de biscuit se reconnaît de loin, et ils accompagnent le thé ou le café de l’arrivée.
        </li>
        <li>
          <strong>Les <Link href="/poissons">petits poissons</Link></strong>, dans les mêmes recettes : une petite
          bouchée pour la table de nuit des chambres d’hôtes, ou pour remplir une coupelle dans la pièce commune d’un
          gîte.
        </li>
        <li>
          <strong>Les <Link href="/grains-de-cafe">grains de café enrobés</Link></strong> de chocolat noir, en sachet de
          trois : à poser à côté de la machine à café, pour le premier café du matin.
        </li>
        <li>
          <strong>Les <Link href="/orangettes">orangettes</Link></strong>, écorce d’orange confite enrobée de chocolat
          noir : pour un séjour de fêtes ou un anniversaire signalé à la réservation.
        </li>
      </ul>
      <p>
        Si votre hébergement est en Franche-Comté, ce chocolat fabriqué dans le Haut-Doubs fait aussi office de produit
        régional : dites-le sur votre mot d’accueil. Pour compléter le plateau avec d’autres spécialités comtoises, voyez{' '}
        <Link href="/blog/cadeau-gourmand-franche-comte">nos idées de produits gourmands de Franche-Comté</Link>.
      </p>

      <h2>Combien de chocolats prévoir par séjour ?</h2>
      <p>
        On compte <strong>par personne</strong>, jamais par logement : un plateau prévu pour deux dans un gîte de huit
        couchages crée plus de frustration que d’effet.
      </p>
      <ul>
        <li>
          <strong>En gîte</strong> : deux pièces par voyageur, une pour l’arrivée, une qui reste pour le séjour.
        </li>
        <li>
          <strong>En chambre d’hôtes</strong> : une pièce par personne à l’arrivée, puis une par nuit si vous renouvelez
          l’attention au moment de faire la chambre.
        </li>
      </ul>
      <p>
        Un exemple, avec des chiffres fictifs pour poser le calcul : un gîte de six couchages, loué trente semaines dans
        l’année et occupé en moyenne par cinq personnes, demande dix pièces par séjour, soit trois cents sur la saison.
        Un carton de {CONDITIONNEMENT} pièces couvre alors {Math.floor(CONDITIONNEMENT / 10)} séjours. Pour trois chambres
        d’hôtes, faites le même calcul sur les nuitées occupées, et ajoutez une petite marge pour les séjours prolongés.
      </p>

      <h2>Comment conserver les chocolats entre deux séjours ?</h2>
      <p>
        Le piège propre aux hébergements, c’est la maison qui chauffe et refroidit au rythme des locations. Un placard de
        gîte passe d’une pièce froide en semaine creuse à une cuisine chauffée le samedi : ces écarts sont ce qui marque
        le chocolat.
      </p>
      <ul>
        <li>
          Gardez la réserve <strong>chez vous</strong>, dans une boîte fermée, au frais et au sec, et n’apportez au gîte
          que les pièces du séjour.
        </li>
        <li>
          Ne la rangez pas à côté des produits d’entretien ou des épices : le chocolat prend les odeurs.
        </li>
        <li>Ouvrez les cartons dans l’ordre où ils sont arrivés.</li>
      </ul>
      <p>
        Pour la température et l’humidité à viser, reportez-vous à{' '}
        <Link href="/blog/comment-conserver-le-chocolat">notre guide de conservation du chocolat</Link>.
      </p>

      <h2>Comment rendre l’attention personnelle sans y passer des heures ?</h2>
      <ul>
        <li>
          <strong>Le prénom</strong> relevé sur la réservation, en tête du mot d’accueil.
        </li>
        <li>
          <strong>Le chocolat au lait ou blanc</strong> quand la réservation mentionne des enfants, le noir au café pour
          un séjour de travail.
        </li>
        <li>
          <strong>Une phrase sur l’origine</strong> de ce qui est posé sur le plateau : qui l’a fait, et où.
        </li>
      </ul>
      <p>
        Si votre établissement a un service du soir, comme un petit hôtel, l’attention se déplace vers le lit : nous
        l’avons détaillé dans{' '}
        <Link href="/blog/chocolat-oreiller-hotel-attention-client">notre guide du chocolat sur l’oreiller</Link>.
      </p>

      <Encadre titre="Commander pour votre gîte ou vos chambres d’hôtes" sombre>
        <p>
          Petits beurres, poissons, orangettes et grains de café sont vendus aux professionnels par cartons de{' '}
          {CONDITIONNEMENT} pièces, emballées une par une à Charquemont et livrées en France métropolitaine. Créez votre
          compte avec le SIRET de votre hébergement pour voir les tarifs et commander en ligne.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Cta href="/petits-beurres" clair>
            Découvrir les petits beurres
          </Cta>
          <Cta href="/professionnels" clair>
            Toutes les gammes pros
          </Cta>
        </div>
      </Encadre>
    </>
  )
}
