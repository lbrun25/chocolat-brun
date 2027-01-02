import type { ContenuArticle } from './types'
import CadeauFeteDesGrandsMeresChocolat, { faq as faqGrandsMeres } from './cadeau-fete-des-grands-meres-chocolat'
import ChocolatNouvelAnVoeux, { faq as faqVoeux } from './chocolat-nouvel-an-voeux'
import DegustationChocolatALaMaison, { faq as faqDegustation } from './degustation-chocolat-a-la-maison'
import LotsTombolaKermesseGourmands, { faq as faqTombola } from './lots-tombola-kermesse-gourmands'
import CadeauFrancComtoisExpatrie, { faq as faqFrancComtois } from './cadeau-franc-comtois-expatrie'
import SouvenirGourmandFrancheComte, { faq as faqSouvenir } from './souvenir-gourmand-franche-comte'
import CadeauDepartRetraiteAgriculteur, { faq as faqRetraiteAgriculteur } from './cadeau-depart-retraite-agriculteur'
import CadeauAnniversaireGourmandOriginal, { faq as faqAnniversaire } from './cadeau-anniversaire-gourmand-original'
import CadeauRemerciementGourmand, { faq as faqRemerciement } from './cadeau-remerciement-gourmand'
import SuperComiceMorteau2026 from './super-comice-morteau-2026'
import RetourSuperComiceMorteau2026 from './retour-super-comice-morteau-2026'
import VacheMontbeliarde, { faq as faqMontbeliarde } from './vache-montbeliarde-franche-comte'
import CadeauGourmandFrancheComte, { faq as faqCadeau } from './cadeau-gourmand-franche-comte'
import CommentConserverLeChocolat, { faq as faqConserver } from './comment-conserver-le-chocolat'
import ChocolatCafeRestaurantHotel, { faq as faqChr } from './chocolat-cafe-restaurant-hotel'
import ChocolatsDeNoelTraditions, { faq as faqNoel } from './chocolats-de-noel-traditions'
import DifferenceChocolatNoirLaitBlanc, { faq as faqNoirLaitBlanc } from './difference-chocolat-noir-lait-blanc'
import PurBeurreDeCacaoSignification, { faq as faqPurBeurre } from './pur-beurre-de-cacao-signification'
import PralineGiandujaDifference, { faq as faqPralineGianduja } from './praline-gianduja-difference'
import DuCacaoAuChocolatEtapesFabrication, { faq as faqFabrication } from './du-cacao-au-chocolat-etapes-fabrication'
import ChocolatEtCafeAccords, { faq as faqCafeAccords } from './chocolat-et-cafe-accords'
import CadeauClientsFinDAnnee, { faq as faqCadeauClients } from './cadeau-clients-fin-d-annee-chocolat-entreprise'
import IdeeCadeauAgriculteurEleveur, { faq as faqAgriculteur } from './idee-cadeau-agriculteur-eleveur'
import CadeauCollegueNoelSecretSanta, { faq as faqSecretSanta } from './cadeau-collegue-noel-secret-santa'
import CadeauMaitresseNoelFinDAnnee, { faq as faqMaitresse } from './cadeau-maitresse-noel-fin-d-annee'
import MenuDeFetesRestaurant, { faq as faqMenuDeFetes } from './menu-de-fetes-restaurant-attention-clients'
import CadeauNoelGrandsParentsADistance, { faq as faqGrandsParents } from './cadeau-noel-grands-parents-a-distance'
import CadeauInviteRepasDeNoel, { faq as faqInviteNoel } from './cadeau-invite-repas-de-noel'
import IdeeCadeauAmoureuxDesVaches, { faq as faqAmoureuxVaches } from './idee-cadeau-amoureux-des-vaches'
import EnvoyerDesChocolatsParLaPoste, { faq as faqEnvoyerChocolats } from './envoyer-des-chocolats-par-la-poste'
import ChocolatOreillerHotel, { faq as faqOreillerHotel } from './chocolat-oreiller-hotel-attention-client'
import MignardisesCafeGourmandRestaurant, { faq as faqCafeGourmand } from './mignardises-cafe-gourmand-restaurant'
import ChocolatsInsolitesIdees, { faq as faqInsolites } from './chocolats-insolites-idees'
import QueServirAvecLeCafeRestaurant, { faq as faqQueServirCafe } from './que-servir-avec-le-cafe-restaurant'
import CadeauOriginalPassionneDeCampagne, { faq as faqCampagne } from './cadeau-original-passionne-de-campagne'
import CadeauNoelDerniereMinuteChocolat, { faq as faqDerniereMinute } from './cadeau-noel-derniere-minute-chocolat'
import CadeauBeauxParentsNoel, { faq as faqBeauxParents } from './cadeau-beaux-parents-noel'
import CadeauGourmandFamilleNombreuse, { faq as faqFamilleNombreuse } from './cadeau-gourmand-famille-nombreuse'
import PetitCadeauChocolatTableDeNoel, { faq as faqTableDeNoel } from './petit-cadeau-chocolat-table-de-noel'
import ChocolatAccueilChambreDHotes, { faq as faqAccueilChambreDHotes } from './chocolat-accueil-chambre-d-hotes'
import ChocolatSalonDeTheAccompagnement, { faq as faqSalonDeThe } from './chocolat-salon-de-the-accompagnement'
import MignardiseTraiteurBuffetChocolat, { faq as faqTraiteurBuffet } from './mignardise-traiteur-buffet-chocolat'
import CalendrierDeLAventChocolat from './calendrier-de-l-avent-chocolat'
import OrangettesChocolatNoir from './orangettes-chocolat-noir'
import DattesChocolateesNoel2026 from './dattes-chocolatees-noel-2026'
import ChocolatFinDeRepasRestaurantAddition, { faq as faqAddition } from './chocolat-fin-de-repas-restaurant-addition'
import CadeauSeminaireEntrepriseGourmand, { faq as faqSeminaire } from './cadeau-seminaire-entreprise-gourmand'

/** Corps des articles, par slug (voir lib/blog.ts pour les métadonnées). Usage serveur uniquement. */
export const contenus: Record<string, ContenuArticle> = {
  'super-comice-morteau-2026': { Corps: SuperComiceMorteau2026 },
  'retour-super-comice-morteau-2026': { Corps: RetourSuperComiceMorteau2026 },
  'vache-montbeliarde-franche-comte': { Corps: VacheMontbeliarde, faq: faqMontbeliarde },
  'cadeau-gourmand-franche-comte': { Corps: CadeauGourmandFrancheComte, faq: faqCadeau },
  'comment-conserver-le-chocolat': { Corps: CommentConserverLeChocolat, faq: faqConserver },
  'chocolat-cafe-restaurant-hotel': { Corps: ChocolatCafeRestaurantHotel, faq: faqChr },
  'chocolats-de-noel-traditions': { Corps: ChocolatsDeNoelTraditions, faq: faqNoel },
  'difference-chocolat-noir-lait-blanc': { Corps: DifferenceChocolatNoirLaitBlanc, faq: faqNoirLaitBlanc },
  'pur-beurre-de-cacao-signification': { Corps: PurBeurreDeCacaoSignification, faq: faqPurBeurre },
  'praline-gianduja-difference': { Corps: PralineGiandujaDifference, faq: faqPralineGianduja },
  'du-cacao-au-chocolat-etapes-fabrication': { Corps: DuCacaoAuChocolatEtapesFabrication, faq: faqFabrication },
  'chocolat-et-cafe-accords': { Corps: ChocolatEtCafeAccords, faq: faqCafeAccords },
  'cadeau-clients-fin-d-annee-chocolat-entreprise': { Corps: CadeauClientsFinDAnnee, faq: faqCadeauClients },
  'idee-cadeau-agriculteur-eleveur': { Corps: IdeeCadeauAgriculteurEleveur, faq: faqAgriculteur },
  'cadeau-collegue-noel-secret-santa': { Corps: CadeauCollegueNoelSecretSanta, faq: faqSecretSanta },
  'menu-de-fetes-restaurant-attention-clients': { Corps: MenuDeFetesRestaurant, faq: faqMenuDeFetes },
  'cadeau-maitresse-noel-fin-d-annee': { Corps: CadeauMaitresseNoelFinDAnnee, faq: faqMaitresse },
  'cadeau-noel-grands-parents-a-distance': { Corps: CadeauNoelGrandsParentsADistance, faq: faqGrandsParents },
  'cadeau-invite-repas-de-noel': { Corps: CadeauInviteRepasDeNoel, faq: faqInviteNoel },
  'idee-cadeau-amoureux-des-vaches': { Corps: IdeeCadeauAmoureuxDesVaches, faq: faqAmoureuxVaches },
  'envoyer-des-chocolats-par-la-poste': { Corps: EnvoyerDesChocolatsParLaPoste, faq: faqEnvoyerChocolats },
  'chocolat-oreiller-hotel-attention-client': { Corps: ChocolatOreillerHotel, faq: faqOreillerHotel },
  'mignardises-cafe-gourmand-restaurant': { Corps: MignardisesCafeGourmandRestaurant, faq: faqCafeGourmand },
  'chocolats-insolites-idees': { Corps: ChocolatsInsolitesIdees, faq: faqInsolites },
  'que-servir-avec-le-cafe-restaurant': { Corps: QueServirAvecLeCafeRestaurant, faq: faqQueServirCafe },
  'cadeau-original-passionne-de-campagne': { Corps: CadeauOriginalPassionneDeCampagne, faq: faqCampagne },
  'cadeau-noel-derniere-minute-chocolat': { Corps: CadeauNoelDerniereMinuteChocolat, faq: faqDerniereMinute },
  'cadeau-beaux-parents-noel': { Corps: CadeauBeauxParentsNoel, faq: faqBeauxParents },
  'cadeau-gourmand-famille-nombreuse': { Corps: CadeauGourmandFamilleNombreuse, faq: faqFamilleNombreuse },
  'petit-cadeau-chocolat-table-de-noel': { Corps: PetitCadeauChocolatTableDeNoel, faq: faqTableDeNoel },
  'chocolat-accueil-chambre-d-hotes': { Corps: ChocolatAccueilChambreDHotes, faq: faqAccueilChambreDHotes },
  'chocolat-salon-de-the-accompagnement': { Corps: ChocolatSalonDeTheAccompagnement, faq: faqSalonDeThe },
  'mignardise-traiteur-buffet-chocolat': { Corps: MignardiseTraiteurBuffetChocolat, faq: faqTraiteurBuffet },
  'chocolat-fin-de-repas-restaurant-addition': { Corps: ChocolatFinDeRepasRestaurantAddition, faq: faqAddition },
  'cadeau-fete-des-grands-meres-chocolat': { Corps: CadeauFeteDesGrandsMeresChocolat, faq: faqGrandsMeres },
  'chocolat-nouvel-an-voeux': { Corps: ChocolatNouvelAnVoeux, faq: faqVoeux },
  'degustation-chocolat-a-la-maison': { Corps: DegustationChocolatALaMaison, faq: faqDegustation },
  'lots-tombola-kermesse-gourmands': { Corps: LotsTombolaKermesseGourmands, faq: faqTombola },
  'cadeau-franc-comtois-expatrie': { Corps: CadeauFrancComtoisExpatrie, faq: faqFrancComtois },
  'souvenir-gourmand-franche-comte': { Corps: SouvenirGourmandFrancheComte, faq: faqSouvenir },
  'cadeau-depart-retraite-agriculteur': { Corps: CadeauDepartRetraiteAgriculteur, faq: faqRetraiteAgriculteur },
  'cadeau-anniversaire-gourmand-original': { Corps: CadeauAnniversaireGourmandOriginal, faq: faqAnniversaire },
  'cadeau-remerciement-gourmand': { Corps: CadeauRemerciementGourmand, faq: faqRemerciement },
  'cadeau-seminaire-entreprise-gourmand': { Corps: CadeauSeminaireEntrepriseGourmand, faq: faqSeminaire },
  'calendrier-de-l-avent-chocolat': { Corps: CalendrierDeLAventChocolat },
  'orangettes-chocolat-noir': { Corps: OrangettesChocolatNoir },
  'dattes-chocolatees-noel-2026': { Corps: DattesChocolateesNoel2026 },
}
