import Link from 'next/link'
import { Cta, Encadre, Figure } from '@/components/blog/ArticleBlocks'
import type { QuestionFaq } from '@/content/blog/types'

export const faq: QuestionFaq[] = [
  {
    question: 'Que mettre avec l’addition au restaurant ?',
    reponse:
      'Le plus courant est une petite pièce sucrée emballée, posée dans le porte-addition ou sur la soucoupe de la note : bonbon, petit chocolat, orangette ou sachet de grains de café enrobés. Elle doit se prendre d’une main, se mettre dans une poche et ne pas fondre. Les petits poissons et petits beurres en chocolat de Mélanie et Cédric Brun, fabriqués à Charquemont (Doubs) et emballés un par un, sont faits pour ce geste.',
  },
  {
    question: 'Faut-il offrir un chocolat avec l’addition si l’on en sert déjà avec le café ?',
    reponse:
      'Ce n’est pas nécessaire. Le chocolat de l’addition est surtout utile aux tables qui n’ont pas pris de café, ou pour marquer la fin du repas avec une pièce différente : une orangette après un petit poisson au lait, par exemple. Servir deux fois exactement la même pièce n’ajoute rien.',
  },
  {
    question: 'Combien de chocolats mettre dans le porte-addition ?',
    reponse:
      'Comptez une pièce par convive. Pour une grande tablée qui paie en une seule note, posez une petite coupelle au centre de la table plutôt que d’entasser les chocolats sur le ticket.',
  },
  {
    question: 'Un bocal de bonbons à la caisse, est-ce une bonne idée ?',
    reponse:
      'Pour des pièces emballées une par une, c’est pratique au comptoir d’encaissement, mais le geste perd son caractère d’attention : le client se sert seul. Une pièce remise avec la note par la personne qui a servi la table laisse un meilleur souvenir.',
  },
]

export default function ChocolatFinDeRepasRestaurantAddition() {
  return (
    <>
      <p className="lead">
        Le geste le plus simple au moment de l’addition est une petite pièce sucrée emballée, une par convive, glissée
        dans le porte-addition ou posée sur la soucoupe de la note. Elle adoucit le moment le moins agréable du repas,
        celui où l’on paie, et c’est souvent la dernière chose que le client garde de votre maison. Pour qu’elle compte,
        elle doit tenir dans une poche, ne pas fondre dans la main et être remise par la personne qui a servi la table.
      </p>

      <h2>Pourquoi offrir une petite attention avec l’addition ?</h2>
      <p>
        Un repas au restaurant se termine rarement sur le dessert. Il se termine sur le ticket, le terminal de paiement,
        parfois une attente au comptoir. C’est le moment où le client fait ses comptes, au sens propre comme au figuré.
        Une douceur posée à côté de la note change le ton de cette dernière minute : la maison remercie au lieu de
        seulement encaisser.
      </p>
      <p>Ce geste rend aussi service dans trois cas fréquents :</p>
      <ul>
        <li>
          <strong>la table n’a pas pris de café</strong> et n’a donc rien reçu en fin de repas ;
        </li>
        <li>
          <strong>le repas a eu un accroc</strong> (attente, plat renvoyé) et l’équipe veut finir sur une bonne note sans
          offrir un plat ;
        </li>
        <li>
          <strong>le client part vite</strong>, entre deux rendez-vous, et emporte la douceur pour plus tard.
        </li>
      </ul>

      <h2>Que glisser dans le porte-addition ?</h2>
      <p>
        Le bonbon à la menthe est l’attention que l’on voit le plus souvent avec la note. Il est pratique, mais il passe souvent inaperçu. Le chocolat se remarque davantage et prolonge
        le repas au lieu de le « rincer ».
      </p>
      <p>
        Pour ce moment précis, la pièce doit cocher quatre cases : un emballage individuel, une taille d’une bouchée, une
        forme qui ne casse pas au fond d’une poche, une bonne tenue à température de salle. Les{' '}
        <Link href="/poissons">petits poissons en chocolat</Link> de Mélanie et Cédric Brun répondent à ces quatre
        critères : moulés à Charquemont (Doubs), chacun dans son sachet, en lait, noir, noir au café ou blanc. Ils sont
        pensés pour la salle d’un restaurant, de la soucoupe du café jusqu’au porte-addition.
      </p>
      <p>
        Évitez en revanche ce qui demande une assiette ou une serviette : mignardise nue, truffe roulée dans le cacao,
        fruit frais. Le porte-addition passe de main en main et finit souvent fermé.
      </p>

      <h2>Quel chocolat choisir pour l’addition ?</h2>
      <p>
        Nos quatre gammes pros, fabriquées et emballées pièce par pièce dans l’atelier de Charquemont, se prêtent
        chacune à un usage un peu différent au moment de régler.
      </p>
      <ul>
        <li>
          <strong>Le petit poisson</strong> : la pièce passe-partout, que l’on reconnaît tout de suite. Le lait plaît à
          presque toutes les tables, enfants compris ; le noir au café prolonge un expresso.
        </li>
        <li>
          <strong>Le</strong> <Link href="/petits-beurres">petit beurre en chocolat</Link> : plus plat, il se glisse
          facilement dans un porte-addition fermé ou une pochette de note, et sa silhouette de biscuit fait sourire.
        </li>
        <li>
          <strong>L’</strong><Link href="/orangettes">orangette enrobée de chocolat noir</Link> : une note d’agrume
          fraîche après un repas riche, bienvenue chez ceux qui ont sauté le dessert.
        </li>
        <li>
          <strong>Les grains de café enrobés</strong>, en sachet de trois : pour une table d’amateurs de café ou une
          maison qui torréfie elle-même.
        </li>
      </ul>
      <p>
        Si vous servez déjà un chocolat avec le café, choisissez pour l’addition une autre pièce : le client garde deux
        souvenirs au lieu d’un. Notre comparatif{' '}
        <Link href="/blog/que-servir-avec-le-cafe-restaurant">que servir avec le café au restaurant</Link> aide à
        répartir les rôles entre les deux moments.
      </p>

      <Figure
        src="/images/petits-beurres/presentation.jpg"
        alt="Affiche de la maison Cédric Brun : un grand petit beurre en chocolat au lait à côté de son sachet individuel brun marqué « Chocolat », et les quatre recettes lait, noir, noir café et blanc alignées en bas"
        width={1400}
        height={1979}
        legende="Le petit beurre en chocolat et son sachet individuel : assez plat pour un porte-addition fermé."
      />

      <h2>À quel moment remettre l’attention ?</h2>
      <p>
        Tout dépend de la façon dont vos clients paient. Trois cas de figure se présentent en salle.
      </p>
      <ol>
        <li>
          <strong>L’addition est apportée à table</strong> : la pièce part avec la note, dans le porte-addition ou sur la
          coupelle. C’est le cas le plus simple, à condition de ne pas la poser sur le ticket lui-même, que le client doit
          pouvoir lire.
        </li>
        <li>
          <strong>Le client paie au comptoir</strong> : la pièce est remise en main propre, au moment de rendre la carte
          bancaire ou le ticket. Un petit plateau posé derrière la caisse, hors de portée du public, suffit.
        </li>
        <li>
          <strong>Le terminal vient à table</strong> : on pose la douceur une fois le paiement validé, en remerciant. Le
          geste arrive après l’argent, ce qui le rend plus gratuit encore.
        </li>
      </ol>
      <p>
        Dans tous les cas, évitez de la poser au moment de la commande du café ou pendant le dessert : elle se mélange
        alors aux mignardises et perd son rôle d’au revoir.
      </p>

      <h2>Combien de pièces prévoir par table ?</h2>
      <p>
        La règle la plus lisible est une pièce par convive, enfants compris si les parents sont d’accord. Pour une grande
        table qui règle en une seule fois, une coupelle au centre évite d’entasser les sachets sur la note. Pour une table
        de deux qui partage l’addition en deux paiements, une pièce chacun, remise à chaque paiement.
      </p>
      <p>
        Pour calculer votre besoin sur un mois, partez du nombre de couverts servis, retirez les tables qui reçoivent déjà
        un chocolat avec le café si vous ne doublez pas l’attention, et ajoutez une marge pour l’équipe, qui en goûtera
        forcément.
      </p>

      <h2>Comment l’équipe met-elle le geste en place sans ralentir l’encaissement ?</h2>
      <p>
        Une attention qui dépend de l’humeur du service n’en est plus une. Fixez une règle simple et tenez-la.
      </p>
      <ul>
        <li>
          <strong>Une réserve au bon endroit</strong> : une boîte fermée près du poste où l’on imprime les notes, loin de
          la machine à café, du four et des fenêtres en plein soleil. Les gestes de stockage sont détaillés dans notre
          article sur{' '}
          <Link href="/blog/comment-conserver-le-chocolat">la conservation du chocolat</Link>.
        </li>
        <li>
          <strong>Des porte-additions préparés</strong> : glisser une pièce dans chaque pochette vide avant le service
          fait gagner le geste au moment du coup de feu.
        </li>
        <li>
          <strong>Une phrase commune</strong> : « Un petit chocolat de la maison pour la route » suffit. Le client sait
          qu’il est offert et qu’il peut l’emporter.
        </li>
        <li>
          <strong>Le même geste pour tous</strong> : habitués et clients de passage reçoivent la même pièce, quel que soit
          le montant de la note.
        </li>
      </ul>

      <h2>Ce qu’il vaut mieux éviter</h2>
      <ul>
        <li>Une pièce ramollie ou blanchie : mieux vaut rien qu’un chocolat qui colle aux doigts.</li>
        <li>Le bocal en libre-service rempli de pièces non emballées, que chacun touche.</li>
        <li>
          Une attention réservée aux grosses additions : elle se remarque, et le client de la formule du midi s’en
          souvient aussi.
        </li>
        <li>Un sachet posé sur le terminal ou sur le ticket, qui gêne le paiement.</li>
      </ul>
      <p>
        Pour aller plus loin sur le choix du format et le soin d’un chocolat servi en salle, lisez aussi{' '}
        <Link href="/blog/chocolat-cafe-restaurant-hotel">le petit chocolat servi avec le café</Link>.
      </p>

      <Encadre titre="Équiper vos porte-additions" sombre>
        <p>
          Petits poissons, petits beurres, orangettes et grains de café enrobés sont réservés aux professionnels de la
          restauration et de l’hôtellerie, et livrés en France métropolitaine. Ouvrez un compte avec le SIRET de votre
          établissement pour consulter les tarifs et passer commande sur le site.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Cta href="/poissons" clair>
            Voir les poissons
          </Cta>
          <Cta href="/professionnels" clair>
            Les quatre gammes pros
          </Cta>
        </div>
      </Encadre>
    </>
  )
}
