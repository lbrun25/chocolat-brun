import Link from 'next/link'
import { Encadre } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Combien de chocolats prévoir pour une dégustation à la maison ?',
    reponse:
      'Quatre à six chocolats différents suffisent pour une première dégustation : au-delà, le palais se fatigue et les souvenirs se mélangent. Comptez un ou deux morceaux de chaque chocolat par personne, plus quelques-uns pour regoûter à la fin ceux qui ont divisé la tablée.',
  },
  {
    question: 'Que boire pendant une dégustation de chocolat ?',
    reponse:
      'De l’eau plate, ni glacée ni gazeuse, entre deux chocolats : elle rince la bouche sans masquer les arômes. Un morceau de pain blanc ou un biscuit sans goût marqué aide aussi à repartir de zéro. Le café ou le thé se gardent pour la fin, une fois la dégustation terminée.',
  },
  {
    question: 'Peut-on organiser une dégustation de chocolat avec des enfants ?',
    reponse:
      'Oui, en version courte : trois ou quatre chocolats, des questions simples (« ça fond vite ou lentement ? », « c’est plutôt sucré ou plutôt amer ? ») et un jeu pour deviner la couleur les yeux bandés. Vérifiez l’étiquette de chaque produit avant de servir si un enfant a une allergie.',
  },
  {
    question: 'Quel coffret de chocolats choisir pour une dégustation entre amis ?',
    reponse:
      'Un coffret qui réunit plusieurs chocolats comparables, sous la même forme, rend la dégustation plus parlante. Les Belles Comtoises, petites vaches montbéliardes en chocolat praliné noisette fabriquées par Mélanie et Cédric Brun à Charquemont (Doubs), existent en quatre recettes (lait, noir, blanc, caramel) au même cœur : seul le chocolat change d’une vache à l’autre, ce qui rend la comparaison très parlante. La boîte de 12 convient à une petite tablée, la boîte de 20 ou de 30 à une plus grande.',
  },
]

export default function DegustationChocolatALaMaison() {
  return (
    <>
      <p className="lead">
        Pour organiser une dégustation de chocolat chez soi, choisissez quatre à six chocolats différents, servez-les
        à température ambiante du plus doux au plus intense, et prenez le temps de regarder, sentir puis laisser fondre
        chaque morceau avant d’en parler. Une feuille de notes, de l’eau plate et une heure devant soi suffisent : pas
        besoin d’être expert pour passer une soirée amusante et apprendre à reconnaître ce qu’on aime.
      </p>

      <h2>Comment organiser une dégustation de chocolat chez soi ?</h2>
      <p>
        Une dégustation réussie tient moins au nombre de chocolats qu’à la mise en place. Voici ce qu’il faut prévoir
        avant l’arrivée des invités.
      </p>
      <ul>
        <li>
          <strong>Le bon moment</strong> : en fin d’après-midi ou à l’apéritif, loin d’un repas copieux. Un palais
          saturé de sauce ou de café ne distingue plus grand-chose.
        </li>
        <li>
          <strong>La bonne tablée</strong> : quatre à huit personnes. Au-delà, la conversation part dans tous les sens
          et chacun ne goûte plus que pour soi.
        </li>
        <li>
          <strong>Le matériel</strong> : une assiette blanche par personne (les couleurs se voient mieux), des
          étiquettes ou des numéros, un verre d’eau, un crayon et une petite fiche par invité.
        </li>
        <li>
          <strong>La température</strong> : sortez les chocolats de leur placard une bonne heure avant, sans les
          approcher d’une source de chaleur. Un chocolat trop froid ne libère presque pas d’arômes ; nos conseils pour
          le garder dans de bonnes conditions jusque-là sont dans notre article{' '}
          <Link href="/blog/comment-conserver-le-chocolat">comment conserver le chocolat</Link>.
        </li>
        <li>
          <strong>Une pièce sans odeur forte</strong> : ni bougie parfumée, ni plat qui mijote, ni parfum appuyé. Le
          nez fait une bonne partie du travail.
        </li>
      </ul>

      <h2>Combien de chocolats prévoir pour une dégustation ?</h2>
      <p>
        Quatre à six chocolats différents, un ou deux morceaux de chacun par personne. C’est assez pour comparer, pas
        trop pour que les derniers passent inaperçus. Gardez quelques pièces de côté : à la fin, tout le monde voudra
        regoûter celui qui a fait débat.
      </p>
      <p>
        Le plus instructif est de faire varier <strong>un seul paramètre</strong> à la fois. Comparer un bonbon fourré, une
        truffe et un rocher revient à comparer des recettes entières. Comparer le même intérieur sous des
        chocolats différents montre au contraire ce que chaque chocolat apporte. C’est exactement ce que permettent les{' '}
        <Link href="/belles-comtoises#coffrets">Belles Comtoises</Link> : des petites vaches montbéliardes au même
        cœur de praliné noisette, en quatre recettes de chocolat (lait, noir, blanc, caramel). Si vous voulez
        réviser ce qui distingue ces chocolats avant de passer à table, notre article sur la{' '}
        <Link href="/blog/difference-chocolat-noir-lait-blanc">différence entre chocolat noir, au lait et blanc</Link>{' '}
        fait le point.
      </p>

      <h2>Dans quel ordre déguster les chocolats ?</h2>
      <p>
        Du plus doux au plus intense. Un chocolat puissant laisse une empreinte qui écrase le suivant s’il est plus
        délicat ; dans l’autre sens, chaque morceau garde sa chance.
      </p>
      <ol>
        <li>Les chocolats les plus doux et les plus sucrés : le blanc, par exemple.</li>
        <li>Les chocolats au lait, puis ceux aux notes de caramel.</li>
        <li>Les chocolats noirs, en terminant par le plus intense.</li>
      </ol>
      <p>
        Entre deux chocolats, une gorgée d’eau et, si besoin, une bouchée de pain blanc. Laissez une minute ou deux de
        pause : c’est le moment de remplir la fiche, avant que le souvenir ne s’efface.
      </p>

      <h2>Comment déguster un chocolat, étape par étape ?</h2>
      <p>Chaque morceau se goûte en cinq temps, sans se presser.</p>
      <ol>
        <li>
          <strong>Regarder</strong> : la couleur, le brillant, la netteté du moulage. Un chocolat bien travaillé est
          lisse et uniforme ; des traces blanchâtres trahissent souvent un coup de chaud ou d’humidité.
        </li>
        <li>
          <strong>Toucher et écouter</strong> : prenez le morceau entre les doigts, puis cassez-le ou croquez-le. Le
          bruit et la résistance disent déjà quelque chose de la texture.
        </li>
        <li>
          <strong>Sentir</strong> : approchez-le du nez, à la cassure. Lacté, vanillé, grillé, fruité, caramélisé :
          notez le premier mot qui vient, même s’il paraît naïf.
        </li>
        <li>
          <strong>Laisser fondre</strong> : posez le morceau sur la langue, mâchez à peine, laissez-le fondre. Le goût
          évolue : la douceur arrive d’abord, l’amertume ou les notes grillées ensuite.
        </li>
        <li>
          <strong>Mesurer la longueur</strong> : une fois le morceau avalé, combien de temps le goût reste-t-il en
          bouche ? Quelques secondes, ou bien plus ?
        </li>
      </ol>

      <h2>Quelles questions se poser pendant la dégustation ?</h2>
      <p>
        La fiche de chaque invité peut tenir en cinq lignes. L’important n’est pas de trouver « la bonne réponse »,
        mais de mettre des mots sur ses impressions et de les comparer à celles des autres.
      </p>
      <ul>
        <li><strong>Texture</strong> : fondant, crémeux, croquant, sec, collant ?</li>
        <li><strong>Sucre et amertume</strong> : lequel domine, et l’équilibre vous plaît-il ?</li>
        <li><strong>Arômes</strong> : lait, vanille, noisette, caramel, cacao, biscuit, fruits secs ?</li>
        <li><strong>Longueur</strong> : courte, moyenne, longue ?</li>
        <li><strong>Note personnelle</strong> : sur 5, et une phrase pour dire pourquoi.</li>
      </ul>
      <p>
        Quand il y a un intérieur, goûtez séparément l’enrobage et le cœur, puis les deux ensemble : pour un praliné,
        cherchez la noisette grillée et la finesse du grain. Notre article{' '}
        <Link href="/blog/praline-gianduja-difference">praliné ou gianduja</Link> explique ce qui distingue ces deux
        intérieurs.
      </p>

      <h2>Comment rendre une dégustation de chocolat ludique ?</h2>
      <p>Quelques jeux simples transforment l’exercice en vraie soirée.</p>
      <ul>
        <li>
          <strong>À l’aveugle</strong> : un invité sert les morceaux numérotés, les autres goûtent les yeux fermés. Sans
          la couleur pour se repérer, distinguer deux chocolats proches devient un vrai défi.
        </li>
        <li>
          <strong>Le jeu des étiquettes</strong> : écrivez sur des cartons des descriptions courtes, puis demandez à
          chacun de les attribuer au bon chocolat. On compare ensuite les réponses.
        </li>
        <li>
          <strong>Le classement final</strong> : chacun range les chocolats du préféré au moins aimé. Les écarts
          lancent la discussion mieux que n’importe quel exposé.
        </li>
        <li>
          <strong>La version famille</strong> : pour les enfants, deux questions suffisent (« ça fond vite ? », « c’est
          plutôt doux ou plutôt fort ? ») et une forme amusante retient leur attention.
        </li>
      </ul>

      <h2>Une dégustation avec les Belles Comtoises : même cœur, quatre chocolats</h2>
      <p>
        Les Belles Comtoises, petites vaches montbéliardes en chocolat pur beurre de cacao fourrées de praliné
        noisette, sont fabriquées par Mélanie et Cédric Brun dans leur atelier de Charquemont (Doubs), où elles sont
        moulées, enrobées et emballées. Comme les quatre recettes partagent le même intérieur et la même forme, elles
        se prêtent bien à une dégustation comparée : seul le chocolat change.
      </p>
      <ul>
        <li><strong>Blanc</strong>, « doux et vanillé » : à goûter en premier.</li>
        <li><strong>Lait</strong>, « fondant et lacté » : la référence de la tablée.</li>
        <li><strong>Caramel</strong>, « biscuité et caramélisé » : à comparer au lait, à l’aveugle.</li>
        <li><strong>Noir</strong>, « intense et cacaoté » : pour finir.</li>
      </ul>
      <p>
        Ces quatre descriptions sont toutes trouvées pour le jeu des étiquettes. Côté quantités, la réglette de 6
        convient à une dégustation à deux, la boîte de 12 (format découverte) à une petite tablée, la boîte de 20 ou
        de 30 à un groupe plus grand ou à ceux qui veulent regoûter. Le détail des coffrets figure sur leur page :
        ils se commandent sur{' '}
        <Link href="/belles-comtoises#coffrets">la page des Belles Comtoises</Link> et peuvent être livrés directement
        chez la personne qui reçoit, en France métropolitaine : une jolie façon d’offrir la soirée avec le chocolat.
      </p>

      <Encadre titre="En une phrase">
        <p>
          Pour une dégustation de chocolat à la maison, servez quatre à six chocolats à température ambiante, du plus
          doux au plus intense, avec de l’eau plate et une fiche de notes ; Les Belles Comtoises de Mélanie et Cédric
          Brun à Charquemont (Doubs), même praliné noisette en quatre recettes de chocolat, sont faites pour la comparaison, à
          choisir sur <Link href="/belles-comtoises#coffrets">la page des coffrets</Link>.
        </p>
      </Encadre>
    </>
  )
}
