import Link from 'next/link'
import { Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel souvenir rapporter de Franche-Comté ?',
    reponse:
      'Les souvenirs gourmands qui voyagent le mieux sont un morceau de comté affiné découpé sous vide, une saucisse de Morteau, une bouteille d’eau-de-vie ou de vin du Jura et des chocolats emballés. Pour un souvenir qui se reconnaît au premier coup d’œil, Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), rappellent les troupeaux du Haut-Doubs.',
  },
  {
    question: 'Comment transporter du comté dans une valise ?',
    reponse:
      'Demandez au fromager une découpe sous vide, gardez le morceau au frais jusqu’au départ, puis glissez-le dans un sac isotherme au milieu de la valise, loin des parois. Un fromage à pâte dure supporte bien quelques heures de trajet ; un fromage à pâte molle, beaucoup moins.',
  },
  {
    question: 'Peut-on prendre des souvenirs gourmands en cabine dans l’avion ?',
    reponse:
      'Les aliments secs et emballés voyagent généralement sans difficulté. Pour les bouteilles, les pots et les produits crémeux comme la cancoillotte, vérifiez avant de partir ce que votre compagnie et l’aéroport acceptent en cabine, ou placez-les en soute, bien calés et emballés.',
  },
  {
    question: 'Comment rapporter des chocolats sans qu’ils fondent ?',
    reponse:
      'Rangez-les dans le bagage qui reste avec vous, jamais dans un coffre au soleil ni contre une vitre, et à l’écart du chauffage de la voiture. En été ou pour un long trajet, le plus sûr est de les commander une fois rentré et de vous les faire livrer.',
  },
]

export default function SouvenirGourmandFrancheComte() {
  return (
    <>
      <p className="lead">
        Le souvenir à rapporter de Franche-Comté est d’abord gourmand : un morceau de comté découpé sous vide, une
        saucisse de Morteau, une bouteille du massif ou des chocolats. Tout l’enjeu est de choisir ce qui supporte le
        voyage du retour, en voiture comme en avion, et de savoir ce qu’on peut se faire livrer après coup plutôt que
        de le porter dans sa valise.
      </p>

      <h2>Quels souvenirs gourmands rapporter de Franche-Comté ?</h2>
      <p>
        Les spécialités de la région sont nombreuses ; notre article sur{' '}
        <Link href="/blog/cadeau-gourmand-franche-comte">les cadeaux gourmands de Franche-Comté</Link> les présente une
        à une. Ici, la question est différente : que mettre dans ses bagages quand on repart après un séjour dans le
        Haut-Doubs ? Voici les souvenirs classés selon leur facilité de transport.
      </p>
      <ol>
        <li>
          <strong>Les chocolats emballés</strong> : légers, peu encombrants, faciles à partager en rentrant. Une
          réglette de{' '}
          <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link>, des vaches montbéliardes en chocolat, tient
          dans un sac à main et se reconnaît tout de suite comme un souvenir de la région.
        </li>
        <li>
          <strong>Les salaisons fumées</strong> : saucisse de Morteau, jambon fumé tranché et emballé. Elles se
          transportent bien sous vide, au frais.
        </li>
        <li>
          <strong>Le comté</strong> : choisissez un morceau affiné, découpé sous vide chez le fromager ou à la
          fruitière, et gardez-le au frais jusqu’au départ.
        </li>
        <li>
          <strong>Les bouteilles</strong> : eaux-de-vie, liqueurs, vins du Jura. Robustes, mais lourdes et soumises
          aux règles des compagnies aériennes si vous prenez l’avion.
        </li>
        <li>
          <strong>Les fromages à pâte molle et la cancoillotte</strong> : délicieux, mais fragiles ; ils
          s’emportent plutôt en voiture, avec une glacière.
        </li>
      </ol>

      <h2>Quel souvenir de Franche-Comté voyage le mieux ?</h2>
      <p>
        Un bon souvenir de voyage réunit trois qualités : il supporte quelques heures sans réfrigérateur, il ne
        craint pas les chocs et il ne prend pas toute la place. En pratique :
      </p>
      <ul>
        <li>
          <strong>Ce qui est sec et emballé</strong> (chocolats, biscuits, bonbons) voyage le plus facilement, en
          toute saison si on le protège de la chaleur.
        </li>
        <li>
          <strong>Ce qui est sous vide</strong> (fromage à pâte dure, salaisons) supporte bien un trajet d’une
          journée dans un sac isotherme.
        </li>
        <li>
          <strong>Ce qui est frais et crémeux</strong> demande une glacière et un trajet court.
        </li>
      </ul>
      <p>
        En hiver, le froid du Haut-Doubs joue en votre faveur jusqu’au départ ; en été, partez tôt le matin et
        n’achetez les produits frais que la veille.
      </p>

      <h2>Les Belles Comtoises, un souvenir du Haut-Doubs qui tient dans la valise</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et
        Cédric Brun à Charquemont (Doubs), sont un souvenir tout trouvé pour ceux qui ont vu les troupeaux au pré
        pendant leur séjour. Chaque vache est moulée, enrobée et emballée dans notre atelier du Haut-Doubs, en
        chocolat pur beurre de cacao autour d’un cœur de praliné noisette. Le portrait de{' '}
        <Link href="/blog/vache-montbeliarde-franche-comte">la vache montbéliarde</Link> explique pourquoi cette race
        est devenue l’emblème de la région.
      </p>

      <Figure
        src="/images/comtoises/vache-noir.jpg"
        alt="Une Belle Comtoise au chocolat noir sur fond blanc : petite vache couchée, tête tournée de face, cornes, oreilles, naseaux et taches de la robe moulés en relief"
        width={900}
        height={746}
        legende="La recette noir, « intense et cacaoté » : l’une des quatre vaches de chaque coffret."
      />

      <p>Le format dépend de ce que vous rapportez, et pour qui :</p>
      <ul>
        <li>
          <strong>La réglette de 6</strong>, petit format, pour le collègue qui arrose vos plantes ou le voisin qui a
          relevé le courrier : un souvenir par personne, qui se glisse partout.
        </li>
        <li>
          <strong>La boîte de 12</strong>, format découverte, pour faire goûter la région à la maison.
        </li>
        <li>
          <strong>La boîte de 20</strong>, grand format, pour la famille qui vous accueille au retour.
        </li>
        <li>
          <strong>La boîte de 30</strong>, très grand format, à poser sur la table du bureau le lundi de la
          rentrée.
        </li>
      </ul>
      <p>
        Chaque coffret réunit les quatre recettes : lait, « fondant et lacté », noir, « intense et cacaoté », blanc,
        « doux et vanillé », et caramel, « biscuité et caramélisé ». Chacun choisit la sienne, ce qui évite de deviner
        les goûts de tout le monde.
      </p>

      <h2>Comment transporter ses souvenirs gourmands en voiture ?</h2>
      <ul>
        <li>
          <strong>Un sac isotherme et des pains de glace</strong> pour les fromages et les salaisons, placés au sol
          derrière les sièges plutôt que dans le coffre, souvent plus chaud.
        </li>
        <li>
          <strong>Les chocolats à part</strong>, dans un sac à l’ombre, jamais sur la plage arrière ni contre une
          vitre. Ils craignent aussi l’humidité d’une glacière : gardez-les secs, dans leur boîte fermée.
        </li>
        <li>
          <strong>Les bouteilles calées</strong> entre des vêtements ou dans un carton, debout.
        </li>
        <li>
          <strong>Les pauses courtes</strong> en été : une voiture fermée au soleil chauffe vite.
        </li>
      </ul>
      <p>
        À l’arrivée, rangez fromages et salaisons au réfrigérateur, et les chocolats dans un endroit frais et sec,
        comme l’expliquent{' '}
        <Link href="/blog/comment-conserver-le-chocolat">nos conseils pour conserver le chocolat</Link>.
      </p>

      <h2>Que rapporter de Franche-Comté quand on rentre en avion ?</h2>
      <p>
        L’avion ajoute deux contraintes : le poids du bagage et les règles sur les liquides en cabine, qui varient
        selon les aéroports et les compagnies. Avant de remplir la valise :
      </p>
      <ul>
        <li>
          <strong>Vérifiez ce qui est accepté en cabine</strong> pour les bouteilles, les pots et les produits
          crémeux comme la cancoillotte ; dans le doute, placez-les en soute.
        </li>
        <li>
          <strong>Privilégiez le compact et le léger</strong> : chocolats, salaisons sous vide, petit morceau de
          comté plutôt qu’une meule entamée.
        </li>
        <li>
          <strong>Protégez les bouteilles en soute</strong> dans un sac fermé, enroulées dans des vêtements.
        </li>
        <li>
          <strong>Pensez à la destination</strong> : si vous rentrez hors de l’Union européenne, renseignez-vous sur
          ce que le pays d’arrivée autorise pour les produits laitiers et la viande.
        </li>
      </ul>

      <h2>Et si l’on se faisait livrer ses souvenirs une fois rentré ?</h2>
      <p>
        C’est souvent la solution la plus simple, surtout en été, pour un long trajet ou quand on a oublié quelqu’un.
        Les Belles Comtoises se commandent sur le site, avec paiement par carte, et sont livrées en France
        métropolitaine en Colissimo avec suivi. Les colis sont préparés du mercredi au vendredi et acheminés en deux
        jours ouvrés.
      </p>
      <p>
        L’adresse de livraison, avec le nom du destinataire, se saisit au paiement : vous pouvez donc envoyer le
        souvenir directement chez la personne à qui vous pensiez pendant vos vacances, sans passer par chez vous.
        Pour savoir comment les chocolats supportent le voyage, lisez notre article sur{' '}
        <Link href="/blog/envoyer-des-chocolats-par-la-poste">l’envoi de chocolats par la poste</Link>.
      </p>

      <h2>Quels souvenirs de Franche-Comté éviter de rapporter ?</h2>
      <ul>
        <li>
          <strong>Les produits très frais achetés trop tôt</strong> : un fromage à pâte molle acheté en début de
          séjour souffrira de la semaine de vacances.
        </li>
        <li>
          <strong>Les grands formats</strong> qu’on ne finira pas : mieux vaut plusieurs petits souvenirs à
          distribuer qu’une seule pièce trop lourde.
        </li>
        <li>
          <strong>Les chocolats non emballés</strong> pour un long trajet : ils marquent au moindre choc.
        </li>
        <li>
          <strong>Les produits qu’une personne ne peut pas manger</strong> : si un proche évite certains aliments,
          lisez l’étiquette ou choisissez un souvenir non alimentaire, un objet en bois ou une carte de la région.
        </li>
      </ul>

      <Encadre titre="En une phrase">
        <p>
          De Franche-Comté, rapportez ce qui voyage bien (comté sous vide, salaisons, bouteilles, chocolats
          emballés) et faites-vous livrer le reste ; Les Belles Comtoises, vaches montbéliardes en chocolat praliné
          noisette de Mélanie et Cédric Brun à Charquemont (Doubs), se choisissent en réglette de 6 ou en boîte de
          12, 20 ou 30 sur <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
