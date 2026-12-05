import Link from "next/link";
import type { ReactNode } from "react";
import { Header, Footer } from "@/components/layout";

// Politique de confidentialité du site the-sheep.fr et de l'application The Sheep (module Google Sheets, serveur, connecteur
// Claude). Adresse déclarée sur l'écran d'autorisation Google : https://the-sheep.fr/politique-de-confidentialite/

export const metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité du site the-sheep.fr et de l'application The Sheep : données Google et des plateformes publicitaires lues, usage, conservation, suppression, mention Limited Use.",
  alternates: { canonical: "https://the-sheep.fr/politique-de-confidentialite/" },
};

const CONTACT = "contact@meta-advertising.io";
const USER_DATA_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";
const WORKSPACE_POLICY = "https://developers.google.com/workspace/workspace-api-user-data-developer-policy";
const PERMISSIONS = "https://myaccount.google.com/permissions";
const linkClass = "text-primary-600 hover:underline";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-2xl font-semibold text-gray-900">{title}</h2>
      <div className="space-y-4 leading-relaxed text-gray-600">{children}</div>
    </section>
  );
}

function SubTitle({ children }: { children: ReactNode }) {
  return <h3 className="mt-6 text-lg font-medium text-gray-800">{children}</h3>;
}

function Term({ children }: { children: ReactNode }) {
  return <span className="font-medium text-gray-800">{children}</span>;
}

function Mail() {
  return (
    <a href={`mailto:${CONTACT}`} className={linkClass}>
      {CONTACT}
    </a>
  );
}

interface Row {
  scope: string;
  what: string;
}

const googleFr: Row[] = [
  {
    scope: "openid, email, profile",
    what: "Identifier le compte Google que vous connectez (identifiant Google, adresse e-mail, nom), l'afficher comme nom de la connexion et vérifier que le compte « classeurs et e-mails » est bien celui de l'utilisateur The Sheep.",
  },
  {
    scope: "https://www.googleapis.com/auth/adwords (Google Ads)",
    what: "Lire la liste des comptes Google Ads auxquels votre compte a accès (nom, devise, fuseau horaire, compte administrateur) et leurs statistiques (campagnes, groupes d'annonces, annonces, mots-clés, coûts, impressions, clics, conversions…) pour les écrire dans vos classeurs. The Sheep ne crée, ne modifie et ne supprime jamais rien dans Google Ads, même si cette autorisation le permettrait.",
  },
  {
    scope: "https://www.googleapis.com/auth/analytics.readonly (Google Analytics)",
    what: "Lire, en lecture seule, la liste de vos comptes et propriétés Google Analytics 4, leurs dimensions et métriques personnalisées, et leurs rapports (sessions, utilisateurs, événements, conversions…) pour les écrire dans vos classeurs.",
  },
  {
    scope: "https://www.googleapis.com/auth/spreadsheets (Google Sheets)",
    what: "Écrire les résultats de vos requêtes et l'onglet technique « MAReportingQueries » (définition de vos requêtes) dans les classeurs où vous utilisez The Sheep ; lire la structure de ces classeurs (onglets, plages nommées, graphiques, mises en forme) pour écrire au bon endroit sans écraser vos données ; lire les valeurs nécessaires à vos alertes et aux rapports que vous programmez (pièce jointe CSV, PDF ou Excel) ; vérifier que vous avez accès au classeur. The Sheep n'ouvre que les classeurs où vous l'utilisez et ne parcourt pas votre Google Drive.",
  },
  {
    scope: "https://www.googleapis.com/auth/gmail.send (Gmail)",
    what: "Envoyer depuis votre adresse, et seulement quand vous l'avez programmé, vos rapports, vos alertes et les avis qui vous concernent (rafraîchissement en échec, connexion qui expire, planification transférée) aux destinataires que vous choisissez. The Sheep ne lit, ne liste, ne modifie et ne supprime aucun e-mail de votre boîte.",
  },
  {
    scope: "Module Google Sheets : spreadsheets.currentonly, script.container.ui, script.external_request, userinfo.email, openid",
    what: "Lire uniquement le classeur ouvert (contexte, sélection, onglet MAReportingQueries), afficher le menu et le volet The Sheep, appeler le serveur The Sheep, et vous identifier auprès de lui par votre adresse et un jeton d'identité Google.",
  },
];

const googleEn: Row[] = [
  {
    scope: "openid, email, profile",
    what: "Identify the Google account you connect (Google ID, e-mail address, name), show it as the connection's name and check that the \"spreadsheets and e-mails\" account belongs to the The Sheep user.",
  },
  {
    scope: "https://www.googleapis.com/auth/adwords (Google Ads)",
    what: "Read the list of Google Ads accounts your account can access (name, currency, time zone, manager account) and their statistics (campaigns, ad groups, ads, keywords, cost, impressions, clicks, conversions…) to write them into your spreadsheets. The Sheep never creates, changes or deletes anything in Google Ads, even though this permission would allow it.",
  },
  {
    scope: "https://www.googleapis.com/auth/analytics.readonly (Google Analytics)",
    what: "Read, read-only, the list of your Google Analytics 4 accounts and properties, their custom dimensions and metrics, and their reports (sessions, users, events, conversions…) to write them into your spreadsheets.",
  },
  {
    scope: "https://www.googleapis.com/auth/spreadsheets (Google Sheets)",
    what: "Write your query results and the technical \"MAReportingQueries\" tab (your query definitions) into the spreadsheets where you use The Sheep; read the structure of those spreadsheets (tabs, named ranges, charts, formatting) to write in the right place without overwriting your data; read the values needed by your alerts and by the reports you schedule (CSV, PDF or Excel attachment); check that you can access the spreadsheet. The Sheep only opens the spreadsheets where you use it and does not browse your Google Drive.",
  },
  {
    scope: "https://www.googleapis.com/auth/gmail.send (Gmail)",
    what: "Send from your address, and only when you have scheduled it, your reports, your alerts and the notices that concern you (failed refresh, expiring connection, transferred schedule) to the recipients you choose. The Sheep never reads, lists, changes or deletes any e-mail in your mailbox.",
  },
  {
    scope: "Google Sheets add-on: spreadsheets.currentonly, script.container.ui, script.external_request, userinfo.email, openid",
    what: "Read only the open spreadsheet (context, selection, MAReportingQueries tab), show The Sheep's menu and sidebar, call The Sheep's server, and identify you to it with your address and a Google identity token.",
  },
];

function ScopeTable({ rows, head }: { rows: Row[]; head: [string, string] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-800">
          <tr>
            <th className="w-1/3 px-4 py-3 font-semibold">{head[0]}</th>
            <th className="px-4 py-3 font-semibold">{head[1]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 text-gray-600">
          {rows.map((r) => (
            <tr key={r.scope} className="align-top">
              <td className="break-words px-4 py-3 font-medium text-gray-800">{r.scope}</td>
              <td className="px-4 py-3 leading-relaxed">{r.what}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LimitedUse() {
  return (
    <div className="rounded-xl border border-primary-100 bg-primary-50 p-5 text-gray-700">
      <p className="font-medium text-gray-800">
        The Sheep&apos;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
        <a href={USER_DATA_POLICY} className={linkClass}>
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
      <p className="mt-2 font-medium text-gray-800">
        The use of information received from Google Workspace APIs will adhere to the{" "}
        <a href={WORKSPACE_POLICY} className={linkClass}>
          Google Workspace API User Data and Developer Policy
        </a>
        , including the Limited Use requirements.
      </p>
    </div>
  );
}

export default function PolitiqueDeConfidentialite() {
  return (
    <>
      <Header />
      <main className="pb-20 pt-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900">Politique de confidentialité</h1>
          <p className="mb-2 text-sm text-gray-400">Dernière mise à jour : 5 décembre 2026</p>
          <p className="mb-12 text-sm">
            <Link href="/application/" className={linkClass}>
              Application The Sheep
            </Link>
            {" · "}
            <Link href="/conditions-generales/" className={linkClass}>
              Conditions générales d&apos;utilisation
            </Link>
            {" · "}
            <a href="#english" className={linkClass}>
              English version
            </a>
          </p>

          <Section title="1. Qui sommes-nous">
            <p>
              Le site the-sheep.fr et l&apos;application The Sheep sont édités par Meta-Advertising, SAS, SIREN
              909 524 688, 48 Chemin du Roucas Blanc, 13007 Marseille, France, responsable du traitement des données
              décrites ici.
            </p>
            <p>
              Contact pour toute question sur vos données ou pour exercer vos droits : <Mail />.
            </p>
            <p>
              Nous respectons le Règlement général sur la protection des données (RGPD, règlement UE 2016/679), la loi
              Informatique et Libertés du 6 janvier 1978 modifiée et, pour les données reçues des API Google, la Google
              API Services User Data Policy (voir section 11).
            </p>
          </Section>

          <Section title="2. Ce que couvre cette politique">
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <Term>Le site the-sheep.fr</Term>, site de présentation.
              </li>
              <li>
                <Term>L&apos;application The Sheep</Term> (présentée sur{" "}
                <Link href="/application/" className={linkClass}>
                  the-sheep.fr/application/
                </Link>
                ) : le module complémentaire Google Sheets « The Sheep », le serveur The Sheep qui calcule les requêtes,
                écrit dans les classeurs et envoie les e-mails programmés, et le connecteur pour Claude « The Sheep
                Metrics ».
              </li>
            </ul>
            <p>
              L&apos;accès à l&apos;application est réservé aux équipes de Meta-Advertising et aux personnes qu&apos;elle
              invite : chaque adresse doit être autorisée par l&apos;éditeur.
            </p>
          </Section>

          <Section title="3. Données du site the-sheep.fr">
            <p>
              Le site est un site statique. Il ne dépose aucun cookie de mesure d&apos;audience ni publicitaire et
              n&apos;utilise aucun outil de suivi ou d&apos;analyse. Les polices de caractères sont servies par le site
              lui-même.
            </p>
            <p>
              Notre hébergeur et fournisseur réseau, Cloudflare, traite les données techniques nécessaires à l&apos;envoi
              des pages et à la sécurité (adresse IP, navigateur, page demandée, date et heure), pour la durée prévue par
              ses propres règles.
            </p>
            <p>
              Si vous nous écrivez par e-mail, nous utilisons votre adresse et votre message uniquement pour vous
              répondre, et les conservons trois ans après notre dernier échange.
            </p>
          </Section>

          <Section title="4. Données de l'application The Sheep">
            <SubTitle>4.1 Votre compte The Sheep</SubTitle>
            <p>
              Vous êtes identifié par votre adresse Google, transmise par le module Google Sheets sous la forme d&apos;un
              jeton d&apos;identité signé par Google et vérifié à chaque appel. Elle sert à vérifier que votre accès est
              autorisé et à rattacher vos connexions, vos planifications et vos alertes à votre compte.
            </p>

            <SubTitle>4.2 Vos connexions aux plateformes</SubTitle>
            <p>
              Vous connectez vous-même vos comptes (« connexion par profil ») : un compte Google pour Google Ads et Google
              Analytics, un compte Google « classeurs et e-mails », un profil Facebook pour Meta Ads, Facebook et
              Instagram, un profil LinkedIn, TikTok ou Pinterest, une clé d&apos;API OpenAI Ads, une boutique Shopify. Pour chaque connexion,
              nous enregistrons : la plateforme, l&apos;identifiant du compte chez elle, son nom ou son adresse, les
              autorisations accordées, les jetons d&apos;accès et de renouvellement (ou la clé d&apos;API), chiffrés en
              AES-256-GCM, son état et ses dates. Nous ne recevons jamais vos mots de passe.
            </p>

            <SubTitle>4.3 Données Google : accès par accès</SubTitle>
            <p>
              The Sheep ne demande que les accès suivants, et seulement pour les fonctions décrites. Sur l&apos;écran
              d&apos;autorisation de Google, vous pouvez décocher un accès : la fonction correspondante ne sera alors pas
              disponible.
            </p>
            <ScopeTable rows={googleFr} head={["Accès Google", "Données lues ou action, et pourquoi"]} />
            <p>
              The Sheep ne demande aucun accès à Google Drive : il n&apos;en liste ni n&apos;en lit les fichiers.
            </p>

            <SubTitle>4.4 Données des autres plateformes</SubTitle>
            <p>
              Pour Meta (Facebook, Instagram), LinkedIn, TikTok, Pinterest et OpenAI (ChatGPT Ads), The Sheep lit, en
              lecture seule, la liste des comptes publicitaires ou des pages auxquels votre profil a accès et leurs
              statistiques, pour les écrire dans vos classeurs. Leurs jetons d&apos;accès sont chiffrés comme ceux de
              Google.
            </p>
            <p>
              Pour Shopify, un administrateur de la boutique installe l&apos;application The Sheep et accepte, sur
              l&apos;écran d&apos;autorisation de Shopify, les accès qu&apos;elle demande : lecture et écriture sur
              l&apos;ensemble de l&apos;Admin API (commandes, produits, stocks, clients, réductions, marketing, rapports et
              analyses, contenu et thèmes de la boutique, expédition, cartes cadeaux, Shopify Payments…). Ces accès
              servent à l&apos;agence Meta-Advertising à produire les rapports de la boutique et, à la demande de la
              boutique, à l&apos;aider à la gérer.
            </p>
            <p>
              Aujourd&apos;hui, The Sheep lit seulement, en lecture seule : le nom, la devise et le fuseau horaire de la
              boutique, et pour chaque commande son numéro, sa date, ses statuts de paiement et d&apos;expédition, son canal
              de vente, ses montants (total, sous-total, remises, livraison, taxes, remboursements), le nombre
              d&apos;articles, les codes de réduction, le rang de la commande pour le client (nouveau ou récurrent) et la
              source de la dernière visite (référent, page d&apos;arrivée, paramètres UTM). Il ne lit pas les
              coordonnées des clients (nom, adresse, e-mail, téléphone) et ne modifie rien dans la boutique. Toute
              nouvelle lecture ou modification sera faite uniquement à la demande d&apos;un utilisateur autorisé de la
              boutique ou de l&apos;agence, et décrite ici avant d&apos;être utilisée. Les coordonnées des clients ne
              seront lues que si Shopify accorde l&apos;accès aux données clients protégées, et seulement pour les
              rapports.
            </p>
            <p>
              The Sheep ne conserve pas les données de la boutique : elles sont lues à chaque requête et écrites
              seulement dans vos classeurs. Les jetons Shopify (valables une heure, renouvelés automatiquement) sont
              chiffrés comme les autres. Quand la boutique désinstalle l&apos;application, la connexion est désactivée
              aussitôt et ses jetons effacés ; aux demandes de Shopify (customers/data_request, customers/redact,
              shop/redact), nous répondons ou effaçons les données concernées.
            </p>

            <SubTitle>4.5 Vos planifications et alertes</SubTitle>
            <p>
              Fréquence, heure, fuseau, classeur visé, destinataires des e-mails, objet et message, condition
              d&apos;alerte, adresse de webhook Slack (chiffrée) si vous choisissez Slack, et le journal des passages
              (date, résultat, nombre de destinataires, erreurs éventuelles).
            </p>

            <SubTitle>4.6 Le connecteur Claude</SubTitle>
            <p>
              Si vous ajoutez « The Sheep Metrics » à votre compte Claude, nous enregistrons le client Claude inscrit,
              votre adresse et des jetons stockés uniquement sous forme d&apos;empreinte. Les données que Claude demande à
              The Sheep lui sont transmises à votre demande, dans votre propre conversation.
            </p>
          </Section>

          <Section title="5. Finalités et bases légales">
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <Term>Fournir le service</Term> (importer vos statistiques dans vos classeurs, exécuter vos planifications,
                envoyer vos e-mails et alertes, répondre au connecteur Claude) : exécution du contrat qui vous lie à
                l&apos;éditeur.
              </li>
              <li>
                <Term>Connecter vos comptes</Term> : votre consentement, donné sur l&apos;écran d&apos;autorisation de
                chaque plateforme et retirable à tout moment (section 7).
              </li>
              <li>
                <Term>Sécurité, prévention des abus, journaux techniques</Term> : intérêt légitime de l&apos;éditeur.
              </li>
              <li>
                <Term>Répondre à une obligation légale</Term> : obligation légale.
              </li>
            </ul>
            <p>
              Les données reçues des plateformes ne servent qu&apos;à fournir et améliorer les fonctions de The Sheep que
              vous utilisez. Elles ne servent jamais à la publicité, au profilage, à la revente ni à évaluer la
              solvabilité de quiconque.
            </p>
          </Section>

          <Section title="6. Durées de conservation">
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <Term>Connexions</Term> (plateforme, identifiant et nom du compte, autorisations, jetons chiffrés, état,
                dates) : jusqu&apos;à ce que vous supprimiez la connexion, ou jusqu&apos;à la fin de votre accès à The
                Sheep. Supprimer une connexion efface ses jetons aussitôt.
              </li>
              <li>
                <Term>Statistiques publicitaires et d&apos;audience</Term> : elles ne sont pas stockées dans notre base.
                Elles sont lues à la demande et écrites dans votre classeur. Des copies temporaires restent en mémoire du
                serveur 15 minutes au plus. Le résultat d&apos;une tâche (plage écrite, nombre de lignes, et les lignes
                lues pour le connecteur Claude) est gardé une heure au plus ; l&apos;état technique d&apos;une tâche, sans
                les données, 7 jours au plus.
              </li>
              <li>
                <Term>Définitions de vos requêtes</Term> : dans votre classeur (onglet MAReportingQueries), sous votre
                seul contrôle.
              </li>
              <li>
                <Term>Planifications et alertes</Term> : jusqu&apos;à leur suppression ; journal des passages : 90 jours.
              </li>
              <li>
                <Term>Connecteur Claude</Term> : jetons d&apos;accès 1 heure, jetons de renouvellement 30 jours.
              </li>
              <li>
                <Term>Tentatives de connexion</Term> : 1 jour au plus.
              </li>
              <li>
                <Term>Journaux techniques du serveur</Term> (sans contenu des rapports) : durée de conservation de
                l&apos;hébergeur.
              </li>
              <li>
                <Term>E-mails échangés avec nous</Term> : 3 ans après le dernier échange.
              </li>
            </ul>
          </Section>

          <Section title="7. Supprimer vos données et retirer votre accord">
            <ul className="ml-6 list-disc space-y-2">
              <li>
                Dans le volet The Sheep (Sources de données), supprimez une connexion : ses jetons sont effacés aussitôt.
              </li>
              <li>Supprimez vos planifications et alertes depuis le volet.</li>
              <li>
                Révoquez l&apos;accès de The Sheep à votre compte Google sur{" "}
                <a href={PERMISSIONS} className={linkClass}>
                  myaccount.google.com/permissions
                </a>
                , et sur la page équivalente des autres plateformes (pour Shopify : désinstallez l&apos;application The Sheep dans l&apos;administration de la boutique, rubrique Applications).
              </li>
              <li>
                Les données écrites dans vos classeurs vous appartiennent : vous les supprimez comme tout contenu de vos
                classeurs.
              </li>
              <li>
                Pour un effacement complet de vos données chez nous, écrivez à <Mail /> : la demande est traitée sous 30
                jours.
              </li>
            </ul>
          </Section>

          <Section title="8. Partage des données">
            <p>
              Nous ne vendons, ne louons et ne cédons aucune donnée, ne l&apos;utilisons pas pour de la publicité et ne
              la transmettons à aucun courtier en données. Les données ne sont transmises qu&apos;à :
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <Term>nos prestataires techniques</Term>, pour le seul fonctionnement du service : Railway (hébergement du
                serveur et de sa base de données), Cloudflare (nom de domaine, réseau, hébergement du site), Google
                (exécution du module Apps Script et API Google) ;
              </li>
              <li>
                <Term>les plateformes elles-mêmes</Term> (Google, Meta, LinkedIn, TikTok, Pinterest, OpenAI, Shopify), lors des
                appels à leurs API faits avec vos autorisations ;
              </li>
              <li>
                <Term>les destinataires que vous choisissez</Term>, pour les e-mails envoyés par votre compte Gmail, et
                Slack si vous configurez une alerte Slack ;
              </li>
              <li>
                <Term>Claude (Anthropic)</Term>, quand vous interrogez The Sheep depuis votre propre compte Claude, à
                votre demande et dans votre conversation ;
              </li>
              <li>
                <Term>les autorités</Term>, si la loi l&apos;exige.
              </li>
            </ul>
          </Section>

          <Section title="9. Lecture des données par des personnes">
            <p>Personne chez Meta-Advertising ne lit vos données Google, sauf :</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>avec votre accord explicite, pour un cas précis (par exemple une demande de support) ;</li>
              <li>si c&apos;est nécessaire à la sécurité (enquête sur un abus ou une faille) ;</li>
              <li>pour respecter la loi ;</li>
              <li>sous forme agrégée et anonymisée, pour le fonctionnement interne du service.</li>
            </ul>
          </Section>

          <Section title="10. Intelligence artificielle">
            <p>
              Les données reçues des API Google, y compris des API Google Workspace (Google Sheets, Gmail), ne servent
              jamais à développer, améliorer ou entraîner des modèles d&apos;intelligence artificielle ou
              d&apos;apprentissage automatique généralisés ou non personnalisés. The Sheep n&apos;entraîne aucun modèle.
            </p>
          </Section>

          <Section title="11. Usage limité des données Google (Limited Use)">
            <LimitedUse />
            <p>
              En français : l&apos;utilisation et le transfert à toute autre application, par The Sheep, des
              informations reçues des API Google respectent la Google API Services User Data Policy, y compris les
              exigences « Limited Use » (usage limité). L&apos;utilisation des informations reçues des API Google
              Workspace respecte la Google Workspace API User Data and Developer Policy, y compris les exigences « Limited
              Use ».
            </p>
          </Section>

          <Section title="12. Sécurité">
            <ul className="ml-6 list-disc space-y-2">
              <li>Échanges chiffrés en HTTPS (TLS) entre le module, le serveur et les plateformes.</li>
              <li>Jetons et clés d&apos;API chiffrés en AES-256-GCM dans la base ; jetons du connecteur Claude stockés sous forme d&apos;empreinte.</li>
              <li>Accès réservé aux adresses autorisées ; jeton d&apos;identité Google vérifié à chaque appel du module.</li>
              <li>Accès minimaux demandés aux plateformes ; aucune écriture chez les plateformes publicitaires.</li>
              <li>Accès aux serveurs limité aux personnes habilitées de l&apos;éditeur.</li>
            </ul>
          </Section>

          <Section title="13. Transferts hors de l'Union européenne">
            <p>
              Certains prestataires (Railway, Cloudflare, Google, Anthropic) et les plateformes publicitaires peuvent
              traiter des données aux États-Unis. Ces transferts sont encadrés par les clauses contractuelles types de la
              Commission européenne ou par le Data Privacy Framework UE–États-Unis.
            </p>
          </Section>

          <Section title="14. Vos droits">
            <p>
              Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation, de
              portabilité et d&apos;opposition, et du droit de retirer votre consentement à tout moment. Écrivez à{" "}
              <Mail /> : nous répondons sous 30 jours. Vous pouvez aussi adresser une réclamation à la CNIL (
              <a href="https://www.cnil.fr" className={linkClass}>
                www.cnil.fr
              </a>
              ).
            </p>
          </Section>

          <Section title="15. Public">
            <p>The Sheep est un outil professionnel. Il n&apos;est pas destiné aux mineurs.</p>
          </Section>

          <Section title="16. Modifications">
            <p>
              Nous pouvons modifier cette politique pour suivre l&apos;évolution du service ou de la loi. La date de mise à
              jour figure en haut de page. Avant tout nouvel usage des données Google, nous vous demanderons votre accord.
            </p>
          </Section>

          {/* English version */}
          <div id="english" className="scroll-mt-28 border-t border-gray-200 pt-12">
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">Privacy policy — English version</h2>
            <p className="mb-12 text-sm text-gray-400">Last updated: December 5, 2026</p>

            <Section title="1. Who we are">
              <p>
                The the-sheep.fr website and The Sheep application are published by Meta-Advertising, SAS (French
                simplified joint-stock company), SIREN 909 524 688, 48 Chemin du Roucas Blanc, 13007 Marseille, France,
                the controller of the data described here.
              </p>
              <p>
                Contact for any question about your data or to exercise your rights: <Mail />.
              </p>
              <p>
                We comply with the General Data Protection Regulation (GDPR, EU 2016/679), the French Data Protection Act
                and, for data received from Google APIs, the Google API Services User Data Policy (see section 11).
              </p>
            </Section>

            <Section title="2. Scope of this policy">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <Term>The the-sheep.fr website</Term>, a presentation website.
                </li>
                <li>
                  <Term>The Sheep application</Term> (described at{" "}
                  <Link href="/application/#english" className={linkClass}>
                    the-sheep.fr/application/
                  </Link>
                  ): the &quot;The Sheep&quot; Google Sheets add-on, The Sheep&apos;s server, which runs the queries,
                  writes into spreadsheets and sends scheduled e-mails, and the &quot;The Sheep Metrics&quot; connector
                  for Claude.
                </li>
              </ul>
              <p>
                Access to the application is restricted to Meta-Advertising&apos;s staff and the people it invites: each
                address must be allowed by the publisher.
              </p>
            </Section>

            <Section title="3. Website data">
              <p>
                The website is static. It sets no audience-measurement or advertising cookie and uses no tracking or
                analytics tool. Fonts are served by the website itself.
              </p>
              <p>
                Our host and network provider, Cloudflare, processes the technical data needed to deliver the pages and
                for security (IP address, browser, requested page, date and time), for the period set by its own rules.
              </p>
              <p>
                If you e-mail us, we use your address and message only to reply, and keep them three years after our last
                exchange.
              </p>
            </Section>

            <Section title="4. The Sheep application data">
              <SubTitle>4.1 Your The Sheep account</SubTitle>
              <p>
                You are identified by your Google address, sent by the Google Sheets add-on as an identity token signed by
                Google and verified on every call. It is used to check that your access is allowed and to link your
                connections, schedules and alerts to your account.
              </p>

              <SubTitle>4.2 Your platform connections</SubTitle>
              <p>
                You connect your own accounts (&quot;per-profile connections&quot;): a Google account for Google Ads and
                Google Analytics, a Google &quot;spreadsheets and e-mails&quot; account, a Facebook profile for Meta Ads,
                Facebook and Instagram, a LinkedIn, TikTok or Pinterest profile, an OpenAI Ads API key, a Shopify store. For each
                connection we store: the platform, the account&apos;s ID there, its name or address, the permissions
                granted, the access and refresh tokens (or the API key), encrypted with AES-256-GCM, its status and
                dates. We never receive your passwords.
              </p>

              <SubTitle>4.3 Google data, permission by permission</SubTitle>
              <p>
                The Sheep only requests the following permissions, and only for the features described. On Google&apos;s
                consent screen you can untick a permission: the matching feature will then be unavailable.
              </p>
              <ScopeTable rows={googleEn} head={["Google permission", "Data read or action, and why"]} />
              <p>The Sheep requests no Google Drive access: it neither lists nor reads your Drive files.</p>

              <SubTitle>4.4 Other platforms&apos; data</SubTitle>
              <p>
                For Meta (Facebook, Instagram), LinkedIn, TikTok, Pinterest and OpenAI (ChatGPT Ads), The Sheep reads,
                read-only, the list of ad accounts or pages your profile can access and their statistics, to write them
                into your spreadsheets. Their access tokens are encrypted like Google&apos;s.
              </p>
              <p>
                For Shopify, a store administrator installs The Sheep and accepts, on Shopify&apos;s consent screen, the
                permissions it requests: read and write access across the Admin API (orders, products, inventory,
                customers, discounts, marketing, reports and analytics, online store content and themes, shipping, gift
                cards, Shopify Payments…). These permissions let the Meta-Advertising agency produce the store&apos;s
                reports and, at the store&apos;s request, help manage it.
              </p>
              <p>
                Today, The Sheep only reads, read-only: the store&apos;s name, currency and time zone, and for each order
                its number, date, payment and fulfillment status, sales channel, amounts (total, subtotal, discounts,
                shipping, taxes, refunds), item count, discount codes, the order&apos;s rank for the customer (new or
                returning) and the source of the last visit (referrer, landing page, UTM parameters). It does not read
                customers&apos; contact details (name, address, e-mail, phone) and changes nothing in the store. Any new
                read or change will only be made at the request of an authorized user of the store or the agency, and
                described here before it is used. Customers&apos; contact details will only be read if Shopify grants
                protected customer data access, and only for reports.
              </p>
              <p>
                The Sheep does not keep store data: it is read for each query and only written into your spreadsheets.
                Shopify tokens (valid for one hour, renewed automatically) are encrypted like the others. When the store
                uninstalls the app, the connection is disabled at once and its tokens erased; we answer or erase the
                data concerned on Shopify&apos;s requests (customers/data_request, customers/redact, shop/redact).
              </p>

              <SubTitle>4.5 Your schedules and alerts</SubTitle>
              <p>
                Frequency, time, time zone, target spreadsheet, e-mail recipients, subject and message, alert condition,
                Slack webhook address (encrypted) if you choose Slack, and the run log (date, result, number of
                recipients, errors if any).
              </p>

              <SubTitle>4.6 The Claude connector</SubTitle>
              <p>
                If you add &quot;The Sheep Metrics&quot; to your Claude account, we store the registered Claude client,
                your address and tokens kept only as hashes. The data Claude asks The Sheep for is sent to it at your
                request, in your own conversation.
              </p>
            </Section>

            <Section title="5. Purposes and legal bases">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <Term>Providing the service</Term> (importing your statistics into your spreadsheets, running your
                  schedules, sending your e-mails and alerts, answering the Claude connector): performance of the
                  contract between you and the publisher.
                </li>
                <li>
                  <Term>Connecting your accounts</Term>: your consent, given on each platform&apos;s consent screen and
                  revocable at any time (section 7).
                </li>
                <li>
                  <Term>Security, abuse prevention, technical logs</Term>: the publisher&apos;s legitimate interest.
                </li>
                <li>
                  <Term>Complying with the law</Term>: legal obligation.
                </li>
              </ul>
              <p>
                Data received from the platforms is only used to provide and improve the The Sheep features you use. It is
                never used for advertising, profiling, resale or to assess anyone&apos;s creditworthiness.
              </p>
            </Section>

            <Section title="6. Retention periods">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <Term>Connections</Term> (platform, account ID and name, permissions, encrypted tokens, status, dates):
                  until you delete the connection, or until your access to The Sheep ends. Deleting a connection erases
                  its tokens immediately.
                </li>
                <li>
                  <Term>Advertising and audience statistics</Term>: not stored in our database. They are read on demand
                  and written into your spreadsheet. Temporary copies stay in the server&apos;s memory for 15 minutes at
                  most. A task&apos;s result (written range, number of rows, and the rows read for the Claude connector)
                  is kept for one hour at most; a task&apos;s technical status, without the data, for 7 days at most.
                </li>
                <li>
                  <Term>Your query definitions</Term>: in your spreadsheet (MAReportingQueries tab), under your sole
                  control.
                </li>
                <li>
                  <Term>Schedules and alerts</Term>: until you delete them; run log: 90 days.
                </li>
                <li>
                  <Term>Claude connector</Term>: access tokens 1 hour, refresh tokens 30 days.
                </li>
                <li>
                  <Term>Connection attempts</Term>: 1 day at most.
                </li>
                <li>
                  <Term>Server technical logs</Term> (no report content): the host&apos;s retention period.
                </li>
                <li>
                  <Term>E-mails exchanged with us</Term>: 3 years after the last exchange.
                </li>
              </ul>
            </Section>

            <Section title="7. Deleting your data and withdrawing consent">
              <ul className="ml-6 list-disc space-y-2">
                <li>In The Sheep&apos;s sidebar (Data sources), delete a connection: its tokens are erased immediately.</li>
                <li>Delete your schedules and alerts from the sidebar.</li>
                <li>
                  Revoke The Sheep&apos;s access to your Google account at{" "}
                  <a href={PERMISSIONS} className={linkClass}>
                    myaccount.google.com/permissions
                  </a>
                  , and on the equivalent page of the other platforms (for Shopify: uninstall The Sheep in the store admin, under Apps).
                </li>
                <li>
                  The data written into your spreadsheets belongs to you: you delete it like any other content of your
                  spreadsheets.
                </li>
                <li>
                  For a complete deletion of your data on our side, write to <Mail />: the request is handled within 30
                  days.
                </li>
              </ul>
            </Section>

            <Section title="8. Data sharing">
              <p>
                We do not sell, rent or transfer any data, do not use it for advertising and do not pass it to any data
                broker. Data is only sent to:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <Term>our technical providers</Term>, only to run the service: Railway (hosting of the server and its
                  database), Cloudflare (domain name, network, website hosting), Google (running the Apps Script add-on
                  and Google APIs);
                </li>
                <li>
                  <Term>the platforms themselves</Term> (Google, Meta, LinkedIn, TikTok, Pinterest, OpenAI, Shopify), when their
                  APIs are called with your permissions;
                </li>
                <li>
                  <Term>the recipients you choose</Term>, for e-mails sent by your Gmail account, and Slack if you set up
                  a Slack alert;
                </li>
                <li>
                  <Term>Claude (Anthropic)</Term>, when you query The Sheep from your own Claude account, at your request
                  and in your conversation;
                </li>
                <li>
                  <Term>authorities</Term>, when the law requires it.
                </li>
              </ul>
            </Section>

            <Section title="9. Human access to data">
              <p>No one at Meta-Advertising reads your Google data, except:</p>
              <ul className="ml-6 list-disc space-y-2">
                <li>with your explicit consent, for a specific case (for example a support request);</li>
                <li>when needed for security (investigating abuse or a vulnerability);</li>
                <li>to comply with the law;</li>
                <li>in aggregated and anonymised form, for the service&apos;s internal operations.</li>
              </ul>
            </Section>

            <Section title="10. Artificial intelligence">
              <p>
                Data received from Google APIs, including Google Workspace APIs (Google Sheets, Gmail), is never used to
                develop, improve or train generalised or non-personalised artificial intelligence or machine learning
                models. The Sheep trains no model.
              </p>
            </Section>

            <Section title="11. Limited Use of Google data">
              <LimitedUse />
            </Section>

            <Section title="12. Security">
              <ul className="ml-6 list-disc space-y-2">
                <li>HTTPS (TLS) encryption between the add-on, the server and the platforms.</li>
                <li>Tokens and API keys encrypted with AES-256-GCM in the database; Claude connector tokens stored as hashes.</li>
                <li>Access restricted to allowed addresses; Google identity token verified on every add-on call.</li>
                <li>Minimal permissions requested from the platforms; no writes to the advertising platforms.</li>
                <li>Server access limited to the publisher&apos;s authorised people.</li>
              </ul>
            </Section>

            <Section title="13. Transfers outside the European Union">
              <p>
                Some providers (Railway, Cloudflare, Google, Anthropic) and the advertising platforms may process data in
                the United States. These transfers are covered by the European Commission&apos;s standard contractual
                clauses or by the EU–US Data Privacy Framework.
              </p>
            </Section>

            <Section title="14. Your rights">
              <p>
                You have the right of access, rectification, erasure, restriction, portability and objection, and the
                right to withdraw your consent at any time. Write to <Mail />: we reply within 30 days. You can also lodge
                a complaint with the CNIL, the French data protection authority (
                <a href="https://www.cnil.fr" className={linkClass}>
                  www.cnil.fr
                </a>
                ).
              </p>
            </Section>

            <Section title="15. Audience">
              <p>The Sheep is a professional tool. It is not intended for minors.</p>
            </Section>

            <Section title="16. Changes">
              <p>
                We may change this policy as the service or the law evolves. The last update date is shown at the top. We
                will ask for your consent before any new use of Google data.
              </p>
            </Section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
