/**
 * Catalogues d'interface.
 * Toute clé ajoutée dans `fr` doit exister dans `nl`.
 * `en` peut rester partiel : l'anglais n'est pas une langue du MVP.
 */
export const fr = {
  'app.name': 'Les9',
  'app.tagline': 'Squelette local, en français et en néerlandais.',
  'home.kicker': 'Squelette',
  'home.title': 'Les9',
  'home.lead':
    "Le site, l'application et l'API lisent le même catalogue. Aucun contenu réel n'est encore en place.",
  'home.newsTitle': 'Actualités',
  'home.newsEmpty': 'Aucune actualité publiée pour le moment.',
  'home.announcementsTitle': 'Annonces',
  'home.announcementsEmpty': 'Aucune annonce publiée pour le moment.',
  'home.gazettesTitle': 'Gazettes',
  'home.gazettesEmpty': "Aucune gazette n'est ouverte pour le moment.",
  'nav.skip': 'Aller au contenu',
  'nav.label': 'Pages',
  'nav.home': 'Accueil',
  'nav.manifesto': 'Manifeste',
  'nav.charter': 'Charte',
  'nav.roadmap': 'Feuille de route',
  'nav.faq': 'FAQ',
  'nav.join': 'Adhérer',
  'nav.privacy': 'Confidentialité',
  'nav.legal': 'Mentions légales',
  'notice.pending': 'Les textes fondateurs sont publiés en français.',
  'footer.private': 'Pas de traceur. Pas de cookie non essentiel.',
  'home.short': 'Version courte',
  'home.principles': 'Les 10 principes non négociables',
  'home.works': 'Les 7 chantiers prioritaires',
  'home.reserved':
    "Illustration à fournir. Emplacement réservé : aucune image n'est générée.",
  'join.lead':
    "L'adhésion se fait en ligne, en reconnaissant les dix principes non négociables de la Charte.",
  'join.firstName': 'Prénom',
  'join.lastName': 'Nom',
  'join.email': 'Adresse e-mail',
  'join.phone': 'Téléphone mobile',
  'join.phoneHint': 'Format international, par exemple +32 4xx xx xx xx.',
  'join.country': 'Pays',
  'join.city': 'Ville (facultatif)',
  'join.groups': 'Groupes thématiques (facultatif)',
  'join.groupsHint': 'Les chantiers viennent du dossier fondateur.',
  'join.national': 'Groupe national (facultatif)',
  'join.nationalHint': "Indiquez le cercle national souhaité, s'il y a lieu.",
  'join.gdpr':
    "J'accepte que ces informations soient enregistrées pour traiter mon adhésion, comme indiqué dans la politique de confidentialité.",
  'join.submit': "Envoyer l'adhésion",
  'join.sending': 'Envoi en cours.',
  'join.success': "L'adhésion est enregistrée. Aucun e-mail n'est envoyé pour le moment.",
  'join.fail': "L'envoi n'a pas abouti.",
  'join.err.first_name': 'Le prénom est obligatoire.',
  'join.err.last_name': 'Le nom est obligatoire.',
  'join.err.email': "L'adresse e-mail n'est pas valable.",
  'join.err.phone':
    'Le téléphone mobile est obligatoire, au format international (+32 4xx xx xx xx).',
  'join.err.country': 'Le pays est obligatoire.',
  'join.err.city': 'La ville est trop longue.',
  'join.err.groups': "Un groupe thématique indiqué n'est pas reconnu.",
  'join.err.national': 'Le groupe national est trop long.',
  'join.err.charter': 'La case sur les 10 principes de la Charte est obligatoire.',
  'join.err.gdpr': "La case sur l'enregistrement des informations est obligatoire.",
  'join.err.rate': 'Trop de demandes ont été envoyées. Réessayez plus tard.',
  'join.err.unavailable': "Le formulaire n'est pas disponible pour le moment.",
  'lang.switchLabel': 'Langue',
  'lang.fr': 'Français',
  'lang.nl': 'Nederlands',
  'privacy.title': 'Données et vie privée',
  'privacy.lead':
    "Cette version ne collecte pas de compte et n'envoie rien à un service d'analyse.",
  'privacy.minimization':
    'Les données prévues plus tard resteront limitées à ce qui sert le produit, une fois celui-ci défini.',
  'privacy.noAnalytics':
    "Aucun traceur tiers n'est actif par défaut. Les polices viennent de l'appareil, sans service extérieur.",
  'privacy.hosting':
    "Rien n'est hébergé pour l'instant. Le jour où ce sera le cas, l'hébergement devra être dans l'Union européenne.",
  'privacy.noAccount':
    "Pas de compte, pas de publicité, pas de mesure d'audience dans cette version.",
  'footer.note': "Le même contenu pour le site et l'application.",
  'api.notFound': 'Ressource introuvable.',
  'web.notFound': "Cette page n'existe pas.",
  'meta.title': 'Les9',
  'meta.description': 'Squelette Les9. Le contenu reste à définir.',
} as const;

export type MessageKey = keyof typeof fr;

export const nl = {
  'app.name': 'Les9',
  'app.tagline': 'Lokaal skelet, in het Frans en het Nederlands.',
  'home.kicker': 'Skelet',
  'home.title': 'Les9',
  'home.lead':
    'De site, de app en de API lezen dezelfde catalogus. Er staat nog geen echte inhoud.',
  'home.newsTitle': 'Nieuws',
  'home.newsEmpty': 'Er is nog geen nieuws gepubliceerd.',
  'home.announcementsTitle': 'Aankondigingen',
  'home.announcementsEmpty': 'Er is nog geen aankondiging gepubliceerd.',
  'home.gazettesTitle': 'Gazetten',
  'home.gazettesEmpty': 'Er is nog geen gazet geopend.',
  'nav.skip': 'Naar de inhoud',
  'nav.label': "Pagina's",
  'nav.home': 'Start',
  'nav.manifesto': 'Manifest',
  'nav.charter': 'Handvest',
  'nav.roadmap': 'Routekaart',
  'nav.faq': 'FAQ',
  'nav.join': 'Lid worden',
  'nav.privacy': 'Privacy',
  'nav.legal': 'Wettelijke vermeldingen',
  'notice.pending':
    'De stichtende teksten zijn voorlopig alleen in het Frans gepubliceerd. De Franse tekst is de bron.',
  'footer.private': 'Geen tracker. Geen niet-essentiële cookies.',
  'home.short': 'Korte versie',
  'home.principles': 'De 10 niet-onderhandelbare beginselen',
  'home.works': 'De 7 prioritaire werven',
  'home.reserved':
    'Illustratie nog aan te leveren. Voorbehouden plaats: er wordt geen afbeelding gegenereerd.',
  'join.lead':
    'Aansluiten gebeurt online, door de tien niet-onderhandelbare beginselen van het Handvest te erkennen.',
  'join.firstName': 'Voornaam',
  'join.lastName': 'Naam',
  'join.email': 'E-mailadres',
  'join.phone': 'Mobiele telefoon',
  'join.phoneHint': 'Internationale vorm, bijvoorbeeld +32 4xx xx xx xx.',
  'join.country': 'Land',
  'join.city': 'Stad (facultatief)',
  'join.groups': 'Thematische groepen (facultatief)',
  'join.groupsHint': 'De werven komen uit het stichtersdossier.',
  'join.national': 'Nationale groep (facultatief)',
  'join.nationalHint': 'Vermeld desgewenst de gewenste nationale kring.',
  'join.gdpr':
    'Ik aanvaard dat deze gegevens worden bewaard om mijn aansluiting te verwerken, zoals beschreven in het privacybeleid.',
  'join.submit': 'Aansluiting versturen',
  'join.sending': 'Bezig met versturen.',
  'join.success':
    'De aansluiting is geregistreerd. Er wordt voorlopig geen e-mail verstuurd.',
  'join.fail': 'Het versturen is niet gelukt.',
  'join.err.first_name': 'De voornaam is verplicht.',
  'join.err.last_name': 'De naam is verplicht.',
  'join.err.email': 'Het e-mailadres is niet geldig.',
  'join.err.phone':
    'Het mobiele nummer is verplicht, in internationale vorm (+32 4xx xx xx xx).',
  'join.err.country': 'Het land is verplicht.',
  'join.err.city': 'De stad is te lang.',
  'join.err.groups': 'Een opgegeven thematische groep wordt niet herkend.',
  'join.err.national': 'De nationale groep is te lang.',
  'join.err.charter': 'Het vak over de 10 beginselen van het Handvest is verplicht.',
  'join.err.gdpr': 'Het vak over het bewaren van de gegevens is verplicht.',
  'join.err.rate': 'Te veel aanvragen. Probeer het later opnieuw.',
  'join.err.unavailable': 'Het formulier is momenteel niet beschikbaar.',
  'lang.switchLabel': 'Taal',
  'lang.fr': 'Français',
  'lang.nl': 'Nederlands',
  'privacy.title': 'Gegevens en privacy',
  'privacy.lead':
    'Deze versie verzamelt geen account en stuurt niets naar een analysedienst.',
  'privacy.minimization':
    'Gegevens die later nodig zijn, blijven beperkt tot wat het product vraagt, zodra dat vastligt.',
  'privacy.noAnalytics':
    'Er staat standaard geen tracker van derden aan. Lettertypes komen van het toestel, zonder externe dienst.',
  'privacy.hosting':
    'Er wordt nog niets gehost. Als dat gebeurt, moet de hosting in de Europese Unie staan.',
  'privacy.noAccount':
    'Geen account, geen reclame en geen publieksmeting in deze versie.',
  'footer.note': 'Dezelfde inhoud voor de site en de app.',
  'api.notFound': 'Bron niet gevonden.',
  'web.notFound': 'Deze pagina bestaat niet.',
  'meta.title': 'Les9',
  'meta.description': 'Skelet Les9. De inhoud moet nog worden bepaald.',
} as const satisfies Record<MessageKey, string>;

/** Catalogue anglais incomplet, volontairement hors MVP. */
export const en: Partial<Record<MessageKey, string>> = {
  'app.name': 'Les9',
  'home.title': 'Les9',
  'api.notFound': 'Resource not found.',
  'web.notFound': 'This page does not exist.',
  'meta.title': 'Les9',
};

export const messageKeys = Object.keys(fr) as MessageKey[];
