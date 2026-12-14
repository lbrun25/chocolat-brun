import Link from 'next/link'
import { Cta, Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'
import { CONDITIONNEMENT } from '@/lib/catalogue'

export const faq: QuestionFaq[] = [
  {
    question: 'Que servir avec un thé dans un salon de thé ?',
    reponse:
      'Une petite douceur posée sur la soucoupe ou à côté de la théière : un biscuit, un chocolat emballé, une orangette. Elle doit se manger en deux bouchées, sans couverts, et s’accorder avec la famille du thé commandé. Les pâtisseries à la part restent sur la carte, à côté.',
  },
  {
    question: 'Quel chocolat va avec quel thé ?',
    reponse:
      'Un thé noir ou un Earl Grey supporte un chocolat noir, et l’orangette fait écho à la bergamote. Un thé vert ou blanc, plus délicat, va mieux avec un chocolat au lait ou blanc. Un thé fumé appelle un noir. Les infusions fruitées et le rooibos s’entendent avec le lait et les agrumes.',
  },
  {
    question: 'Quelle douceur servir avec le thé pour un salon de thé ou un hôtel ?',
    reponse:
      'Une pièce emballée individuellement, qui se pose sur la soucoupe sans se salir. Les orangettes enrobées de chocolat noir et les petits beurres en chocolat de Mélanie et Cédric Brun, fabriqués dans leur atelier de Charquemont (Doubs) et réservés aux professionnels, sont pensés pour accompagner le thé comme le café.',
  },
  {
    question: 'Faut-il servir la même douceur avec le thé et avec le café ?',
    reponse:
      'Ce n’est pas obligatoire. Beaucoup de salons de thé gardent une seule pièce pour simplifier le service, choisie pour aller avec les deux, comme une orangette. D’autres réservent le chocolat au café pour l’expresso et donnent une pièce plus douce avec le thé.',
  },
]

export default function ChocolatSalonDeTheAccompagnement() {
  return (
    <>
      <p className="lead">
        Dans un salon de thé, on sert avec la théière une petite douceur qui se mange en deux bouchées : un biscuit, une
        orangette, un chocolat emballé. Elle ne remplace pas la pâtisserie de la carte ; elle accompagne chaque thé, même
        commandé seul. Le bon choix dépend surtout de la famille du thé : un chocolat noir pour un thé noir ou fumé, une
        pièce plus douce pour un thé vert, blanc ou une infusion. Voici comment l’accorder, la présenter et la gérer au
        quotidien.
      </p>

      <h2>Que sert-on avec le thé dans un salon de thé ?</h2>
      <p>On peut ranger les douceurs servies avec une théière en trois familles.</p>
      <ul>
        <li>
          <strong>La douceur offerte</strong>, posée d’office sur la soucoupe ou le plateau : une pièce, parfois deux.
          C’est elle qui fait dire au client que la maison a pensé à lui.
        </li>
        <li>
          <strong>La formule</strong> : le thé et une pâtisserie au choix à prix fixe, le « thé gourmand » ou le goûter.
          Elle fait monter le ticket moyen l’après-midi.
        </li>
        <li>
          <strong>La pâtisserie à la part</strong> : cake, tarte, scone, sablé, commandés en plus.
        </li>
      </ul>
      <p>
        La douceur offerte est la plus simple à mettre en place et celle qu’on oublie le plus souvent. Elle doit être
        petite, propre à manipuler et prête à servir toute la journée. Une{' '}
        <Link href="/orangettes">orangette enrobée de chocolat noir</Link> dans son sachet individuel, comme celles de
        Mélanie et Cédric Brun à Charquemont (Doubs), coche ces trois cases : elle se pose à côté de la tasse, ne colle
        pas aux doigts et accompagne aussi bien un Earl Grey qu’une infusion d’agrumes.
      </p>

      <h2>Quel chocolat servir avec quel thé ?</h2>
      <p>
        Le principe est le même qu’en cuisine : une boisson puissante accepte un chocolat puissant, une boisson délicate
        demande une pièce qui ne la couvre pas. Quelques repères pour votre carte :
      </p>
      <ul>
        <li>
          <strong>Thé noir nature, petit-déjeuner, Assam</strong> : il a du corps et souvent un peu d’astringence. Un
          chocolat noir ou au lait tient la comparaison.
        </li>
        <li>
          <strong>Earl Grey et thés à la bergamote</strong> : l’agrume du thé rejoint l’écorce d’orange. L’orangette est
          ici l’accord le plus naturel.
        </li>
        <li>
          <strong>Thé vert, thé blanc, thés japonais</strong> : notes végétales et florales, faciles à écraser. Préférez
          un chocolat au lait ou blanc, ou une pièce servie à part pour ne pas brouiller la première tasse.
        </li>
        <li>
          <strong>Oolong</strong> : selon qu’il est peu ou très oxydé, il va du floral au grillé. Les plus oxydés
          s’entendent avec un lait caramélisé ou un noir.
        </li>
        <li>
          <strong>Thés fumés</strong> : un chocolat noir intense, éventuellement noir au café, répond au côté boisé.
        </li>
        <li>
          <strong>Chai et thés épicés</strong> : un noir, ou un lait si le chai est servi avec du lait.
        </li>
        <li>
          <strong>Rooibos et infusions fruitées</strong> : sans amertume, ils vont avec le lait, le blanc et les agrumes.
        </li>
      </ul>
      <p>
        Pour comprendre ce qui sépare ces chocolats en goût et en composition, voyez{' '}
        <Link href="/blog/difference-chocolat-noir-lait-blanc">notre article sur le noir, le lait et le blanc</Link>.
      </p>

      <Figure
        src="/images/orangettes/orangette-the.webp"
        alt="Tasse en verre gravée « Feuille de Thé » remplie de thé ambré, avec devant elle une orangette enrobée de chocolat noir dans son sachet transparent"
        width={1535}
        height={1024}
        legende="Une orangette dans son sachet, posée devant la tasse : l’accompagnement d’un thé noir ou d’un Earl Grey."
      />

      <h2>Orangettes et petits beurres : comment nos gammes pros accompagnent le thé</h2>
      <p>
        Nos quatre gammes professionnelles sont emballées une par une dans l’atelier de Charquemont. Deux d’entre elles
        sont particulièrement à l’aise avec une théière.
      </p>
      <h3>L’orangette, pour les thés noirs et parfumés</h3>
      <p>
        Écorce d’orange confite enrobée de chocolat noir : l’amertume du cacao, l’acidité de l’agrume, la mâche du
        fruit. C’est la pièce qui va avec le plus de thés de la carte, du thé noir nature au Earl Grey, en passant par
        les infusions d’agrumes. Sa forme allongée se pose en travers de la soucoupe sans toucher la tasse.
      </p>
      <h3>Le petit beurre en chocolat, pour l’heure du goûter</h3>
      <p>
        Les <Link href="/petits-beurres">petits beurres en chocolat</Link> reprennent la forme du biscuit qu’on trempe
        dans son thé, mais tout en chocolat : lait, noir, noir au café et blanc. Le clin d’œil fait sourire, et les
        quatre recettes permettent de suivre les repères ci-dessus : le blanc ou le lait pour un thé vert, le noir pour
        un thé fumé.
      </p>
      <p>
        Les <Link href="/poissons">petits poissons</Link>, dans les mêmes recettes, conviennent aux salons qui servent
        aussi beaucoup d’expressos ; les grains de café enrobés, eux, restent réservés aux cafés.
      </p>

      <h2>Comment présenter la douceur avec la théière ?</h2>
      <ul>
        <li>
          <strong>Loin de la chaleur</strong> : la théière et le réchaud chauffent tout ce qui les touche. Posez la pièce
          sur la soucoupe, du côté opposé à la théière, ou sur une petite assiette à part.
        </li>
        <li>
          <strong>Au moment du service</strong>, pas avant : un plateau préparé d’avance sous une lampe ou près de la
          machine à eau chaude fait souffrir le chocolat.
        </li>
        <li>
          <strong>Annoncée</strong> : une phrase du serveur (« une orangette au chocolat noir, pour aller avec votre Earl
          Grey ») transforme un détail en attention.
        </li>
        <li>
          <strong>Écrite sur la carte</strong> : une ligne sous chaque famille de thé, du type « servi avec une
          orangette », montre que l’accord a été pensé.
        </li>
      </ul>

      <h2>Combien de pièces prévoir pour un salon de thé ?</h2>
      <p>
        On compte une pièce par théière servie, deux quand une théière est partagée à deux ou quand le client demande de
        l’eau chaude pour une seconde infusion. Pour les formules, la douceur offerte s’ajoute à la pâtisserie : elle
        reste petite pour ne pas faire double emploi.
      </p>
      <p>
        Un exemple, avec des chiffres fictifs pour poser le calcul : un salon qui sert quarante théières par jour, six
        jours sur sept, utilise environ deux cent quarante pièces par semaine. Un carton de {CONDITIONNEMENT} pièces dure
        alors un peu moins d’une semaine. Notez vos ventes sur quinze jours avant de commander, et gardez une marge pour
        les jours d’affluence.
      </p>
      <p>
        Entre deux livraisons, rangez la réserve au frais, au sec et à l’abri des odeurs, loin des boîtes de thé en vrac
        : le chocolat prend les parfums voisins. Pour la température à viser, reportez-vous à{' '}
        <Link href="/blog/comment-conserver-le-chocolat">notre guide de conservation du chocolat</Link>.
      </p>

      <h2>Et si votre établissement sert surtout du café ?</h2>
      <p>
        Un salon de thé vend souvent autant de cafés que de thés, et un café-restaurant sert du thé toute la journée. Le
        plus simple reste une pièce unique qui convient aux deux boissons, puis une seconde pour les cafés si le volume le
        justifie. Nous avons comparé les solutions côté café dans{' '}
        <Link href="/blog/que-servir-avec-le-cafe-restaurant">notre comparatif de ce qu’on sert avec le café</Link>.
      </p>

      <Encadre titre="Commander pour votre salon de thé" sombre>
        <p>
          Orangettes, petits beurres et poissons sont vendus aux professionnels par cartons de{' '}
          {CONDITIONNEMENT} pièces, emballées une par une dans l’atelier de Mélanie et Cédric Brun à Charquemont et
          livrées en France métropolitaine. Créez votre compte avec le SIRET de votre établissement pour voir les tarifs
          et commander en ligne.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Cta href="/orangettes" clair>
            Découvrir les orangettes
          </Cta>
          <Cta href="/professionnels" clair>
            Toutes les gammes pros
          </Cta>
        </div>
      </Encadre>
    </>
  )
}
