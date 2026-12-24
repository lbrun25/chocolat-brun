import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel cadeau offrir à un Franc-Comtois qui vit loin de chez lui ?',
    reponse:
      'Le cadeau qui touche un Franc-Comtois parti vivre ailleurs est celui qui lui rend un morceau de son pays : un goût qu’il ne trouve plus près de chez lui, une image de ses paysages ou des nouvelles de son village. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), réunissent le goût et l’image, et se font livrer directement à son adresse en France métropolitaine.',
  },
  {
    question: 'Comment faire plaisir à quelqu’un qui a le mal du pays ?',
    reponse:
      'Offrez-lui quelque chose de précis plutôt que de générique : le fromage de la fruitière qu’il connaît, une photo de sa rue, une recette de famille écrite à la main, un billet pour revenir. Le plus apprécié est souvent ce qu’il pourra partager avec son nouvel entourage, pour raconter d’où il vient.',
  },
  {
    question: 'Peut-on faire livrer des chocolats de Franche-Comté à un proche installé ailleurs en France ?',
    reponse:
      'Oui. Les Belles Comtoises se commandent sur le site de la maison, avec paiement par carte, et sont expédiées en Colissimo avec suivi partout en France métropolitaine. Le nom et l’adresse du destinataire se saisissent au paiement : le coffret arrive directement chez la personne.',
  },
  {
    question: 'Que mettre dans un colis de produits franc-comtois ?',
    reponse:
      'Mélangez ce qui se conserve bien et ce qui a une histoire : des chocolats emballés, des biscuits, une bouteille du massif, une carte postale du village, un article du journal local. Les produits frais comme les fromages à pâte molle voyagent mal par la poste : gardez-les pour sa prochaine visite.',
  },
]

export default function CadeauFrancComtoisExpatrie() {
  return (
    <>
      <p className="lead">
        Pour un Franc-Comtois qui vit loin de chez lui, le cadeau qui touche juste est un morceau de son pays qu’il ne trouve
        pas là où il habite : un goût, un paysage, des nouvelles du village. Le plus réussi se partage avec son nouvel
        entourage, parce qu’il lui permet de raconter d’où il vient. Voici comment choisir, qui peut envoyer quoi, et
        ce qui arrive en bon état.
      </p>

      <h2>Qu’est-ce qui manque le plus à un Franc-Comtois loin de chez lui ?</h2>
      <p>
        Demandez à quelqu’un qui a quitté le Doubs ou le Jura ce qui lui manque, la réponse tient rarement en un mot.
        Trois choses reviennent pourtant souvent :
      </p>
      <ul>
        <li>
          <strong>Les goûts du quotidien</strong> : le comté acheté à la fruitière du coin, la saucisse fumée, la
          cancoillotte sur une pomme de terre. On en trouve parfois ailleurs, mais pas celui de chez soi.
        </li>
        <li>
          <strong>Les paysages</strong> : les sapins, les pâturages, les vaches au pré, la neige qui tient l’hiver sur
          le plateau.
        </li>
        <li>
          <strong>Les gens et les nouvelles</strong> : la fête du village, le marché, ce que devient la boulangerie
          d’à côté.
        </li>
      </ul>
      <p>
        Un bon cadeau touche au moins l’une de ces trois cordes. Pour quelqu’un qui a grandi au milieu des troupeaux,
        une{' '}
        <Link href="/belles-comtoises#coffrets">boîte de vaches montbéliardes en chocolat</Link> réunit les deux
        premières : le goût du praliné et la silhouette des bêtes qu’il voyait au pré.
      </p>

      <h2>Quelles idées de cadeaux pour un Franc-Comtois exilé ?</h2>
      <ol>
        <li>
          <strong>Le produit de « son » fromager ou de « son » boucher</strong> : pas une spécialité au hasard, mais
          celle de la boutique qu’il fréquentait. C’est le détail qui fait la différence.
        </li>
        <li>
          <strong>Une boîte de chocolats en forme de montbéliarde</strong>, à garder pour lui ou à poser sur la table
          pour faire goûter son pays à ses amis.
        </li>
        <li>
          <strong>Une photo encadrée de son village</strong>, prise exprès pour lui, ou une ancienne carte postale
          dénichée dans une brocante.
        </li>
        <li>
          <strong>Un carnet de recettes de famille</strong> recopiées à la main : le gâteau de la grand-mère, la
          fondue du dimanche soir.
        </li>
        <li>
          <strong>Un abonnement numérique au journal local</strong>, pour suivre ce qui se passe au pays.
        </li>
        <li>
          <strong>Un objet du massif</strong> : une pièce en bois tourné, une cloche miniature, un livre de photos
          des montagnes du Jura.
        </li>
        <li>
          <strong>Un billet pour revenir</strong>, ou l’invitation à un repas comtois chez vous lors de son prochain
          passage.
        </li>
      </ol>
      <p>
        Pour la liste complète des spécialités, notre article sur{' '}
        <Link href="/blog/cadeau-gourmand-franche-comte">les cadeaux gourmands de Franche-Comté</Link> les passe en
        revue une à une.
      </p>

      <h2>Qui envoie quoi : s’organiser avec la famille restée au pays</h2>
      <p>
        Un colis du pays se prépare souvent à plusieurs, et c’est tant mieux : chacun apporte ce qu’il a sous la main.
      </p>
      <ul>
        <li>
          <strong>Les proches restés sur place</strong> passent chez le fromager, glissent le journal de la semaine,
          ajoutent un mot écrit par les enfants.
        </li>
        <li>
          <strong>Ceux qui vivent ailleurs</strong> commandent en ligne ce qui peut être expédié directement par le
          fabricant, sans passer par leur propre boîte aux lettres.
        </li>
        <li>
          <strong>Les amis d’enfance</strong> choisissent une photo, un souvenir commun, une blague que lui seul
          comprendra.
        </li>
      </ul>
      <p>
        Pour les questions pratiques (emballage, saison, réception), nos conseils pour{' '}
        <Link href="/blog/envoyer-des-chocolats-par-la-poste">envoyer des chocolats par la poste</Link> détaillent ce
        qui abîme un colis en route et comment l’éviter.
      </p>

      <h2>Les Belles Comtoises, un bout de Haut-Doubs livré chez lui</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et
        Cédric Brun à Charquemont (Doubs), sont un cadeau tout trouvé pour un Franc-Comtois parti vivre ailleurs.
        Chaque vache est moulée, enrobée et emballée dans notre atelier du Haut-Doubs, en chocolat pur beurre de cacao
        autour d’un cœur de praliné noisette. La forme rappelle la race emblématique de la région, dont nous racontons
        l’histoire dans{' '}
        <Link href="/blog/vache-montbeliarde-franche-comte">le portrait de la vache montbéliarde</Link>.
      </p>

      <Figure
        src="/images/comtoises/vache-lait.jpg"
        alt="Une Belle Comtoise au chocolat au lait sur fond blanc : petite vache couchée, tête de face, cornes, oreilles, naseaux et taches de la robe moulés en relief"
        width={900}
        height={746}
        legende="La recette lait, « fondant et lacté » : l’une des quatre vaches de chaque coffret."
      />

      <p>Le format dépend de ce qu’il en fera :</p>
      <ul>
        <li>
          <strong>La réglette de 6</strong>, petit format, glissée dans un colis préparé par la famille ou envoyée
          seule pour dire « on pense à toi ».
        </li>
        <li>
          <strong>La boîte de 12</strong>, format découverte, pour lui seul, à savourer un soir de nostalgie.
        </li>
        <li>
          <strong>La boîte de 20</strong>, grand format, pour le couple ou la famille qui vit avec lui.
        </li>
        <li>
          <strong>La boîte de 30</strong>, très grand format, pour qu’il la pose sur la table du bureau et explique à
          ses collègues ce qu’est une montbéliarde.
        </li>
      </ul>
      <p>
        Chaque coffret réunit les quatre recettes : lait, « fondant et lacté », noir, « intense et cacaoté », blanc,
        « doux et vanillé », et caramel, « biscuité et caramélisé ». Le nom et l’adresse du destinataire se saisissent
        au paiement : le coffret part de Charquemont en Colissimo avec suivi et arrive directement chez lui, en
        France métropolitaine. Les colis sont préparés du mercredi au vendredi et acheminés en deux jours ouvrés.
      </p>

      <h2>Et s’il vit à l’étranger ?</h2>
      <p>
        Nos coffrets ne sont livrés qu’en France métropolitaine. Pour un Franc-Comtois installé hors de France, trois
        solutions restent possibles :
      </p>
      <ul>
        <li>
          <strong>Le lui remettre à sa prochaine visite</strong> : il repartira avec dans sa valise. Notre article sur{' '}
          <Link href="/blog/souvenir-gourmand-franche-comte">les souvenirs à rapporter de Franche-Comté</Link> explique
          ce qui supporte le voyage en voiture ou en avion.
        </li>
        <li>
          <strong>Le faire livrer chez ses parents</strong>, qui le garderont au frais jusqu’à son retour pour les
          fêtes ou les vacances.
        </li>
        <li>
          <strong>Envoyer un colis vous-même</strong>, après vous être renseigné sur ce que le pays de destination
          accepte comme denrées alimentaires : les règles varient d’un pays à l’autre.
        </li>
      </ul>

      <h2>Quand offrir un cadeau du pays à un Franc-Comtois exilé ?</h2>
      <p>Noël n’est pas le seul moment, ni toujours le plus opportun. Le colis du pays fait souvent plus d’effet :</p>
      <ul>
        <li>
          <strong>Le premier hiver après un déménagement</strong>, quand la neige du plateau commence à manquer.
        </li>
        <li>
          <strong>Quand il ne peut pas rentrer</strong> pour une fête de famille ou la fête du village.
        </li>
        <li>
          <strong>Pour son anniversaire</strong>, avec un mot de ceux qui sont restés.
        </li>
        <li>
          <strong>Sans raison</strong>, un mardi de novembre : c’est souvent le cadeau dont on se souvient le plus.
        </li>
      </ul>

      <h2>Quels cadeaux éviter pour un Franc-Comtois loin de chez lui ?</h2>
      <ul>
        <li>
          <strong>Les produits frais envoyés par la poste</strong> : un fromage à pâte molle n’apprécie pas deux jours
          dans un colis.
        </li>
        <li>
          <strong>Les clichés touristiques</strong> qu’il connaît par cœur : il préférera une image de sa propre rue à
          une carte postale générique.
        </li>
        <li>
          <strong>Ce qu’il trouve facilement près de chez lui</strong> : vérifiez d’abord ce qui lui manque vraiment.
        </li>
        <li>
          <strong>Les aliments qu’il ne peut pas manger</strong> : en cas de doute, lisez l’étiquette ou choisissez un
          objet.
        </li>
      </ul>

      <Encadre titre="En une phrase">
        <p>
          À un Franc-Comtois qui vit loin, offrez ce qui lui rappelle précisément son pays, un goût, une image ou des
          nouvelles ; Les Belles Comtoises, vaches montbéliardes en chocolat praliné noisette de Mélanie et Cédric
          Brun à Charquemont (Doubs), se font livrer chez lui en réglette de 6 ou en boîte de 12, 20 ou 30 depuis{' '}
          <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
