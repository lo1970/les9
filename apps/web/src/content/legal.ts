import type { Locale } from '@les9/domain';

export type LegalSection = { heading: string; paragraphs: string[] };

const fr = {
  privacyTitle: 'Politique de confidentialité',
  privacyLead:
    'Ce texte décrit uniquement le formulaire d’adhésion. Les passages entre crochets sont des placeholders : ils doivent être complétés avant une mise en ligne.',
  privacy: [
    {
      heading: 'Responsable du traitement',
      paragraphs: ['[Responsable du traitement : à compléter avant publication]'],
    },
    {
      heading: 'Données enregistrées',
      paragraphs: [
        'Le formulaire demande le prénom, le nom, l’adresse e-mail, le téléphone mobile, le pays, la ville si elle est indiquée, les groupes thématiques cochés, le groupe national s’il est indiqué, la confirmation d’avoir lu les 10 principes de la Charte, et la confirmation d’accepter l’enregistrement.',
        'Le téléphone mobile est conservé au format international. Il sert au contact lié à l’adhésion.',
        'La date d’envoi est ajoutée. L’adresse réseau n’est pas écrite dans le fichier des adhésions.',
      ],
    },
    {
      heading: 'Finalité et base',
      paragraphs: [
        'Ces informations servent à enregistrer l’adhésion au mouvement et à contacter la personne à ce sujet, notamment par téléphone mobile. La base est le consentement donné par les deux cases obligatoires.',
        'Aucun e-mail n’est envoyé. Un envoi ultérieur reste à brancher (TODO).',
      ],
    },
    {
      heading: 'Durée et destinataires',
      paragraphs: [
        '[Durée de conservation : à compléter avant publication]',
        'Les données sont destinées au responsable du traitement. Elles ne sont pas cédées à un régie publicitaire ni à un service de mesure d’audience.',
      ],
    },
    {
      heading: 'Cookies et traceurs',
      paragraphs: [
        'Le site ne dépose pas de cookie non essentiel et n’utilise pas de traceur. Il n’y a donc pas de bannière de consentement.',
        'Un compteur technique, sans cookie, limite le nombre d’envois du formulaire pendant une heure. Il ne sert pas à suivre la navigation.',
      ],
    },
    {
      heading: 'Hébergement',
      paragraphs: [
        '[Hébergeur : à compléter avant publication]. Le nom de l’hébergeur n’est pas inventé ici.',
      ],
    },
    {
      heading: 'Droits',
      paragraphs: [
        'Vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou l’opposition, et introduire une réclamation auprès de l’autorité de protection des données.',
        '[Contact pour exercer ces droits : à compléter avant publication]',
      ],
    },
  ] satisfies LegalSection[],
  legalTitle: 'Mentions légales',
  legalLead: 'Mentions minimales. Chaque ligne entre crochets est un placeholder.',
  legal: [
    {
      heading: 'Éditeur',
      paragraphs: ['[Éditeur du site : à compléter avant publication]'],
    },
    {
      heading: 'Publication',
      paragraphs: ['[Directeur de la publication : à compléter avant publication]'],
    },
    {
      heading: 'Contact',
      paragraphs: ['[Contact : à compléter avant publication]'],
    },
    {
      heading: 'Hébergement',
      paragraphs: ['[Hébergeur : à compléter avant publication]'],
    },
    {
      heading: 'Site',
      paragraphs: ['Adresse canonique : https://les9.laurentjans.be'],
    },
  ] satisfies LegalSection[],
};

const nl = {
  privacyTitle: 'Privacybeleid',
  privacyLead:
    'Deze tekst gaat alleen over het aansluitingsformulier. De passages tussen vierkante haken zijn placeholders: ze moeten worden ingevuld vóór een publicatie.',
  privacy: [
    {
      heading: 'Verwerkingsverantwoordelijke',
      paragraphs: ['[Verwerkingsverantwoordelijke: invullen vóór publicatie]'],
    },
    {
      heading: 'Geregistreerde gegevens',
      paragraphs: [
        'Het formulier vraagt de voornaam, de naam, het e-mailadres, de mobiele telefoon, het land, de stad als die is vermeld, de aangevinkte thematische groepen, de nationale groep als die is vermeld, de bevestiging de 10 beginselen van het Handvest te hebben gelezen, en de bevestiging van de registratie.',
        'Het mobiele nummer wordt in internationale vorm bewaard. Het dient voor contact over de aansluiting.',
        'De verzenddatum wordt toegevoegd. Het netwerkadres wordt niet in het aansluitingsbestand geschreven.',
      ],
    },
    {
      heading: 'Doel en grondslag',
      paragraphs: [
        'Deze gegevens dienen om de aansluiting bij de beweging te registreren en de persoon daarover te contacteren, met name via de mobiele telefoon. De grondslag is de toestemming via de twee verplichte vakjes.',
        'Er wordt geen e-mail verstuurd. Een latere verzending moet nog worden aangesloten (TODO).',
      ],
    },
    {
      heading: 'Bewaartermijn en ontvangers',
      paragraphs: [
        '[Bewaartermijn: invullen vóór publicatie]',
        'De gegevens zijn bestemd voor de verwerkingsverantwoordelijke. Ze worden niet doorgegeven aan een advertentienetwerk of een publieksmeting.',
      ],
    },
    {
      heading: 'Cookies en trackers',
      paragraphs: [
        'De site plaatst geen niet-essentiële cookies en gebruikt geen tracker. Er is dus geen cookiebanner.',
        'Een technische teller, zonder cookie, beperkt het aantal formulierverzendingen gedurende een uur. Hij volgt het surfgedrag niet.',
      ],
    },
    {
      heading: 'Hosting',
      paragraphs: [
        '[Host: invullen vóór publicatie]. De naam van de host wordt hier niet verzonnen.',
      ],
    },
    {
      heading: 'Rechten',
      paragraphs: [
        'U kunt inzage, verbetering, wissing, beperking of bezwaar vragen, en een klacht indienen bij de gegevensbeschermingsautoriteit.',
        '[Contact om deze rechten uit te oefenen: invullen vóór publicatie]',
      ],
    },
  ] satisfies LegalSection[],
  legalTitle: 'Wettelijke vermeldingen',
  legalLead:
    'Minimale vermeldingen. Elke regel tussen vierkante haken is een placeholder.',
  legal: [
    {
      heading: 'Uitgever',
      paragraphs: ['[Uitgever van de site: invullen vóór publicatie]'],
    },
    {
      heading: 'Publicatie',
      paragraphs: ['[Publicatieverantwoordelijke: invullen vóór publicatie]'],
    },
    {
      heading: 'Contact',
      paragraphs: ['[Contact: invullen vóór publicatie]'],
    },
    {
      heading: 'Hosting',
      paragraphs: ['[Host: invullen vóór publicatie]'],
    },
    {
      heading: 'Site',
      paragraphs: ['Canoniek adres: https://les9.laurentjans.be'],
    },
  ] satisfies LegalSection[],
};

export function legalCopy(locale: Locale) {
  return locale === 'nl' ? nl : fr;
}
