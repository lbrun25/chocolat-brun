import Link from 'next/link'
import { Cta, Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'
import { CONDITIONNEMENT } from '@/lib/catalogue'

export const faq: QuestionFaq[] = [
  {
    question: 'Quel goodies gourmand offrir lors d’un séminaire d’entreprise ?',
    reponse:
      'Une petite pièce sucrée emballée une par une, qui se mange en une bouchée ou se glisse dans une poche : petit chocolat, biscuit enrobé, orangette. Elle se pose aux pauses, dans le kit du participant ou sur la table de l’accueil, sans assiette ni serviette. Les petits poissons et petits beurres en chocolat de Mélanie et Cédric Brun, fabriqués à Charquemont (Doubs) et emballés pièce par pièce, sont conçus pour ce type de distribution.',
  },
  {
    question: 'Combien de chocolats prévoir par participant pour un séminaire ?',
    reponse:
      'Un repère prudent : une à deux pièces par personne et par pause, plus une pièce dans le kit d’accueil. Pour une journée avec une pause le matin et une l’après-midi, comptez donc trois à cinq pièces par participant, et gardez une réserve pour l’équipe organisatrice et les intervenants.',
  },
  {
    question: 'Que donner aux visiteurs d’un stand sur un salon professionnel ?',
    reponse:
      'Une douceur emballée remise en main propre, au moment où l’on engage la conversation, plutôt qu’une coupe en libre-service au bord de l’allée. Elle peut aussi accompagner la documentation que le visiteur emporte. Choisissez une pièce qui supporte la chaleur des spots et gardez la réserve à l’ombre, sous le comptoir.',
  },
  {
    question: 'Quel cadeau pour remercier un intervenant de séminaire ?',
    reponse:
      'Un petit coffret qu’il emporte en repartant, remis à la fin de son intervention avec un mot de l’organisateur. La réglette de 6 Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), tient dans un sac de voyage et raconte d’où vient l’invitation.',
  },
]

export default function CadeauSeminaireEntrepriseGourmand() {
  return (
    <>
      <p className="lead">
        Pour un séminaire, un salon ou une journée d’accueil de visiteurs, le cadeau gourmand qui fonctionne le mieux est
        une petite pièce emballée une par une : elle se distribue en nombre, se prend d’une main, se mange tout de suite
        ou s’emporte. Tout le reste tient à trois questions : où la poser dans le déroulé de l’événement, combien en
        prévoir, et comment la garder intacte dans une salle chauffée ou sous les spots d’un stand.
      </p>

      <h2>Quel cadeau gourmand distribuer lors d’un séminaire ou d’un événement ?</h2>
      <p>
        Un événement d’entreprise n’est pas un repas. Les participants sont debout, un badge autour du cou, un carnet ou
        un téléphone à la main. Ce qu’on leur offre doit donc passer cinq tests simples :
      </p>
      <ul>
        <li>
          <strong>Un emballage individuel</strong>, pour que chacun se serve sans toucher les autres pièces, et pour
          pouvoir glisser la douceur dans une poche ou un sac.
        </li>
        <li>
          <strong>Une seule bouchée</strong> : pas de miettes sur les documents, pas besoin d’assiette.
        </li>
        <li>
          <strong>Une bonne tenue à température de salle</strong>, y compris dans une salle de réunion pleine l’après-midi.
        </li>
        <li>
          <strong>Une forme qu’on remarque</strong>, qui fait parler l’événement plutôt qu’un bonbon anonyme.
        </li>
        <li>
          <strong>Un comptage facile</strong> : des pièces identiques se répartissent en kits ou en coupes sans calcul.
        </li>
      </ul>
      <p>
        Les <Link href="/poissons">petits poissons en chocolat</Link> de Mélanie et Cédric Brun répondent à ces critères :
        moulés et emballés un par un dans l’atelier de Charquemont (Doubs), en lait, noir, noir au café ou blanc, ils se
        posent aussi bien sur la table de la pause que dans la pochette du participant. Les{' '}
        <Link href="/petits-beurres">petits beurres en chocolat</Link>, plats, se glissent encore plus facilement dans
        une enveloppe ou un porte-badge.
      </p>

      <h2>Goodies objet ou goodies gourmand : lequel choisir ?</h2>
      <p>
        Stylos, gourdes, tote bags : l’objet publicitaire reste visible longtemps, mais il s’accumule. Beaucoup de
        participants repartent d’un salon avec un sac plein d’objets qu’ils n’ont pas choisis. La douceur fait l’inverse :
        elle ne dure pas, mais elle est presque toujours acceptée et consommée, souvent sur place, au moment où l’on parle
        avec vous.
      </p>
      <p>Les deux ne s’opposent pas. On peut raisonner par public :</p>
      <ul>
        <li>
          <strong>Pour un grand nombre de visiteurs</strong> que vous ne reverrez peut-être pas : la pièce gourmande,
          simple et peu encombrante.
        </li>
        <li>
          <strong>Pour les participants inscrits à un séminaire</strong> : un kit d’accueil où le chocolat accompagne le
          programme et le badge.
        </li>
        <li>
          <strong>Pour quelques personnes clés</strong> (intervenants, hôtes du lieu, partenaires) : un vrai coffret,
          remis en main propre.
        </li>
      </ul>
      <p>
        Le cadeau de fin d’année à vos clients est un autre exercice, avec son calendrier et ses envois : nous le
        traitons dans{' '}
        <Link href="/blog/cadeau-clients-fin-d-annee-chocolat-entreprise">offrir du chocolat à ses clients</Link>.
      </p>

      <h2>Où placer le chocolat pendant un séminaire ?</h2>
      <p>Une journée de séminaire offre plusieurs moments naturels, chacun avec son rôle.</p>
      <ol>
        <li>
          <strong>L’accueil du matin</strong> : à côté du café et des badges, une coupe de pièces emballées met les
          arrivants à l’aise pendant que la salle se remplit.
        </li>
        <li>
          <strong>Le kit du participant</strong> : une ou deux pièces dans la pochette, avec le programme. C’est le geste
          qui touche tout le monde, y compris ceux qui sautent les pauses.
        </li>
        <li>
          <strong>Les pauses</strong> : le chocolat complète ce que prévoit le lieu ou le traiteur, sans le remplacer.
          Pour les plateaux et buffets, voyez nos repères sur{' '}
          <Link href="/blog/mignardise-traiteur-buffet-chocolat">les mignardises en réception traiteur</Link>.
        </li>
        <li>
          <strong>Le séminaire résidentiel</strong> : une pièce posée en chambre le premier soir, avec le programme du
          lendemain, prolonge l’accueil.
        </li>
        <li>
          <strong>Le départ</strong> : une pièce remise à la sortie, avec le support de présentation ou le questionnaire de
          satisfaction, termine la journée sur une note légère.
        </li>
      </ol>
      <p>
        Évitez en revanche de poser les pièces sur les tables de plénière dès le matin : près d’un vidéoprojecteur ou au
        soleil d’une baie vitrée, elles ramollissent avant midi.
      </p>

      <Figure
        src="/images/galerie/poissons-emballes-carton.jpg"
        alt="Carton ouvert rempli de petits poissons en chocolat au lait, chacun dans son sachet transparent individuel"
        width={1200}
        height={1600}
        legende="Emballés un par un, les petits poissons se répartissent en kits ou en coupes sans être manipulés."
      />

      <h2>Comment offrir un chocolat sur un stand de salon ?</h2>
      <p>
        Sur un salon, la coupe posée au bord de l’allée attire surtout les passants pressés, qui se servent sans
        s’arrêter. Pour que la douceur serve votre stand, quelques règles :
      </p>
      <ul>
        <li>
          <strong>Placez la coupe à l’intérieur du stand</strong>, sur le comptoir ou la table de discussion, pas en
          bordure. Le visiteur fait un pas vers vous pour se servir.
        </li>
        <li>
          <strong>Remettez-la en main propre</strong> : « Un chocolat pendant que je vous montre ? » ouvre la conversation
          mieux qu’une plaquette.
        </li>
        <li>
          <strong>Associez-la à ce que le visiteur emporte</strong> : une pièce glissée avec la carte de visite ou la
          documentation rappelle le stand une fois rentré.
        </li>
        <li>
          <strong>Gardez la réserve à l’ombre</strong> : les spots chauffent le comptoir. Ne sortez qu’une petite quantité
          à la fois et rangez le reste dans un carton fermé, sous la table.
        </li>
      </ul>

      <h2>Combien de chocolats prévoir pour un événement ?</h2>
      <p>Quelques repères pour dimensionner sans gaspiller :</p>
      <ul>
        <li>
          <strong>Séminaire d’une journée</strong> : une à deux pièces par participant et par pause, plus une dans le kit.
          Avec deux pauses, comptez trois à cinq pièces par personne.
        </li>
        <li>
          <strong>Séminaire résidentiel</strong> : ajoutez une pièce par chambre et par nuit si vous retenez ce geste.
        </li>
        <li>
          <strong>Stand de salon</strong> : partez du nombre de contacts que vous espérez sur le stand, pas de la
          fréquentation annoncée du salon, puis ajoutez une marge pour l’équipe, qui en distribuera plus qu’elle ne le
          pense.
        </li>
        <li>
          <strong>Accueil de visiteurs dans vos locaux</strong> : une coupe à l’accueil, renouvelée chaque matin, suffit.
        </li>
      </ul>
      <p>
        À titre d’exemple, un carton de {CONDITIONNEMENT} pièces couvre deux pièces par personne pour{' '}
        {CONDITIONNEMENT / 2} participants. Pour un événement récurrent, il vaut mieux commander pour plusieurs dates à la
        fois et stocker correctement.
      </p>

      <h2>Quel chocolat choisir selon le type d’événement ?</h2>
      <p>
        Nos quatre gammes professionnelles, toutes emballées à l’unité dans notre atelier de Charquemont, ne jouent pas
        tout à fait le même rôle :
      </p>
      <ul>
        <li>
          <strong>Le petit poisson</strong> : la pièce passe-partout pour les pauses, l’accueil et les stands. Le lait
          plaît au plus grand nombre, le noir au café accompagne la machine à expresso de la pause.
        </li>
        <li>
          <strong>Le petit beurre en chocolat</strong> : plat et rigide, il trouve sa place dans le kit du participant et
          les pochettes de documentation.
        </li>
        <li>
          <strong>L’</strong><Link href="/orangettes">orangette enrobée de chocolat noir</Link> : une note fraîche pour la
          pause de l’après-midi, quand la salle commence à fatiguer.
        </li>
        <li>
          <strong>Les grains de café enrobés</strong>, en sachet de trois grains : un clin d’œil au café d’accueil du
          matin.
        </li>
      </ul>
      <p>
        Pour l’équipe organisatrice ou les intervenants, un coffret de{' '}
        <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link> fait un remerciement plus personnel : la réglette
        de 6 pour un intervenant qui reprend le train, la boîte de 30 à ouvrir avec l’équipe une fois l’événement
        terminé. Si votre séminaire se tient en Franche-Comté, ces petites{' '}
        <Link href="/blog/vache-montbeliarde-franche-comte">vaches montbéliardes</Link> en chocolat praliné noisette
        rappellent la région à ceux qui viennent de loin.
      </p>

      <h2>Comment faire livrer et conserver les chocolats jusqu’au jour J ?</h2>
      <ul>
        <li>
          <strong>Faites livrer quelques jours avant</strong>, à vos bureaux ou directement au lieu de l’événement après
          accord du gestionnaire de salle, pour avoir le temps de préparer les kits.
        </li>
        <li>
          <strong>Stockez au frais et au sec</strong>, loin des radiateurs et du soleil : jamais dans un coffre de voiture
          ni dans la régie technique. Nos{' '}
          <Link href="/blog/comment-conserver-le-chocolat">conseils de conservation</Link> détaillent les bons gestes.
        </li>
        <li>
          <strong>Préparez les kits la veille</strong>, pas une semaine avant : les pochettes empilées dans une salle
          chauffée font souffrir les pièces du dessous.
        </li>
        <li>
          <strong>Laissez la composition accessible</strong> : gardez un sachet ou le carton avec son étiquette à
          l’accueil, pour répondre aux participants qui veulent la consulter.
        </li>
      </ul>

      <Encadre titre="Commander pour un séminaire ou un salon" sombre>
        <p>
          Petits poissons, petits beurres, orangettes et grains de café enrobés sont vendus aux professionnels, entreprises
          et organisateurs d’événements compris, et livrés en France métropolitaine. Créez un compte avec votre numéro
          SIRET pour consulter les tarifs et commander en ligne.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Cta href="/poissons" clair>
            Voir les poissons
          </Cta>
          <Cta href="/professionnels" clair>
            L’espace professionnels
          </Cta>
        </div>
      </Encadre>
    </>
  )
}
