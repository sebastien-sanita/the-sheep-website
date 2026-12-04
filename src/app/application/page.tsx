import Image from "next/image";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";

// Page d'accueil de l'application The Sheep (adresse déclarée sur l'écran d'autorisation Google) : HTML statique, même
// nom et même logo que l'écran d'autorisation, liens vers la politique de confidentialité et les conditions d'utilisation.

export const metadata = {
  title: "Application The Sheep",
  description:
    "The Sheep importe dans Google Sheets vos données Google Ads, Google Analytics 4, Meta Ads, LinkedIn Ads, TikTok Ads, Pinterest Ads et ChatGPT Ads, avec vos propres comptes.",
  alternates: { canonical: "https://the-sheep.fr/application/" },
};

const PRIVACY = "/politique-de-confidentialite/";
const TERMS = "/conditions-generales/";
const USER_DATA_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";
const WORKSPACE_POLICY = "https://developers.google.com/workspace/workspace-api-user-data-developer-policy";
const CONTACT = "contact@meta-advertising.io";

const linkClass = "font-medium text-primary-600 hover:underline";

interface Row {
  scope: string;
  what: string;
}

const googleFr: Row[] = [
  {
    scope: "Identité (openid, email, profile)",
    what: "Reconnaître le compte Google que vous connectez et l'afficher comme nom de la connexion ; vérifier que le compte « classeurs et e-mails » est bien le vôtre.",
  },
  {
    scope: "Google Ads (adwords)",
    what: "Lire la liste des comptes Google Ads auxquels vous avez accès et leurs statistiques (campagnes, groupes d'annonces, annonces, mots-clés, coûts, clics, conversions…) pour les écrire dans vos classeurs. The Sheep ne crée, ne modifie et ne supprime jamais rien dans Google Ads.",
  },
  {
    scope: "Google Analytics (analytics.readonly)",
    what: "Lire, en lecture seule, vos comptes, propriétés et rapports Google Analytics 4 pour les écrire dans vos classeurs.",
  },
  {
    scope: "Google Sheets (spreadsheets)",
    what: "Écrire les résultats de vos requêtes et l'onglet technique « MAReportingQueries » (définition des requêtes) dans les classeurs où vous utilisez The Sheep ; lire les valeurs nécessaires à vos alertes et aux rapports que vous envoyez par e-mail ; vérifier que vous avez accès au classeur. The Sheep ne parcourt pas votre Google Drive.",
  },
  {
    scope: "Gmail (gmail.send)",
    what: "Envoyer depuis votre adresse, et seulement quand vous l'avez programmé, vos rapports, alertes et avis (échec d'un rafraîchissement, connexion qui expire) aux destinataires que vous choisissez. The Sheep ne lit, ne liste et ne supprime aucun e-mail.",
  },
  {
    scope: "Module Google Sheets (spreadsheets.currentonly, script.container.ui, script.external_request, userinfo.email, openid)",
    what: "Lire seulement le classeur ouvert, afficher le menu et le volet The Sheep, appeler le serveur The Sheep et vous identifier auprès de lui.",
  },
];

const googleEn: Row[] = [
  {
    scope: "Identity (openid, email, profile)",
    what: "Recognise the Google account you connect and show it as the connection's name; check that the \"spreadsheets and e-mails\" account is your own.",
  },
  {
    scope: "Google Ads (adwords)",
    what: "Read the list of Google Ads accounts you can access and their statistics (campaigns, ad groups, ads, keywords, cost, clicks, conversions…) to write them into your spreadsheets. The Sheep never creates, changes or deletes anything in Google Ads.",
  },
  {
    scope: "Google Analytics (analytics.readonly)",
    what: "Read, read-only, your Google Analytics 4 accounts, properties and reports to write them into your spreadsheets.",
  },
  {
    scope: "Google Sheets (spreadsheets)",
    what: "Write your query results and the technical \"MAReportingQueries\" tab (query definitions) into the spreadsheets where you use The Sheep; read the values needed by your alerts and by the reports you e-mail; check that you can access the spreadsheet. The Sheep does not browse your Google Drive.",
  },
  {
    scope: "Gmail (gmail.send)",
    what: "Send from your address, and only when you have scheduled it, your reports, alerts and notices (failed refresh, expiring connection) to the recipients you choose. The Sheep never reads, lists or deletes any e-mail.",
  },
  {
    scope: "Google Sheets add-on (spreadsheets.currentonly, script.container.ui, script.external_request, userinfo.email, openid)",
    what: "Read only the open spreadsheet, show The Sheep's menu and sidebar, call The Sheep's server and identify you to it.",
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
              <td className="px-4 py-3 font-medium text-gray-800">{r.scope}</td>
              <td className="px-4 py-3 leading-relaxed">{r.what}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LegalLinks({ lang }: { lang: "fr" | "en" }) {
  return (
    <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <Link href={PRIVACY} className={linkClass}>
        {lang === "fr" ? "Politique de confidentialité" : "Privacy policy"}
      </Link>
      <Link href={TERMS} className={linkClass}>
        {lang === "fr" ? "Conditions d'utilisation" : "Terms of service"}
      </Link>
      <a href={`mailto:${CONTACT}`} className={linkClass}>
        {CONTACT}
      </a>
    </p>
  );
}

export default function ApplicationPage() {
  return (
    <>
      <Header />
      <main className="pb-20 pt-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* En-tête : même nom et même logo que l'écran d'autorisation Google */}
          <div className="mb-6 flex items-center gap-5">
            <Image src="/the-sheep-logo-120.png" alt="Logo The Sheep" width={120} height={120} priority />
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">The Sheep</h1>
              <p className="mt-2 text-lg text-gray-600">
                Vos données publicitaires et d&apos;audience dans Google Sheets, avec vos propres comptes.
              </p>
            </div>
          </div>
          <div className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-2">
            <LegalLinks lang="fr" />
            <a href="#english" className={`${linkClass} text-sm`}>
              English version
            </a>
          </div>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Ce que fait The Sheep</h2>
            <div className="space-y-4 leading-relaxed text-gray-600">
              <p>
                The Sheep est un module complémentaire Google Sheets (menu Extensions › The Sheep) édité par
                Meta-Advertising. Il importe dans vos classeurs les statistiques de Google Ads, Google Analytics 4,
                Meta Ads (Facebook), Instagram, LinkedIn Ads, TikTok Ads, Pinterest Ads et ChatGPT Ads.
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <span className="font-medium text-gray-800">Connexion par profil :</span> vous connectez vous-même vos
                  comptes (votre compte Google, votre profil Facebook, LinkedIn, TikTok…). The Sheep ne voit que ce que ces
                  comptes voient, et seulement avec les autorisations que vous accordez.
                </li>
                <li>
                  <span className="font-medium text-gray-800">Requêtes :</span> choisissez les comptes, les métriques, les
                  dimensions et la période ; les résultats sont écrits à l&apos;endroit choisi du classeur et se
                  rafraîchissent en un clic.
                </li>
                <li>
                  <span className="font-medium text-gray-800">Planifications et alertes :</span> rafraîchissement
                  automatique, envoi du classeur par e-mail (PDF, Excel, CSV, tableau ou lien) depuis votre propre adresse
                  Gmail, alertes quand une valeur franchit un seuil.
                </li>
                <li>
                  <span className="font-medium text-gray-800">Connecteur Claude « The Sheep Metrics » :</span> interrogez
                  les mêmes données depuis votre propre compte Claude, à votre demande.
                </li>
                <li>
                  <span className="font-medium text-gray-800">Accès réservé :</span> The Sheep est ouvert aux équipes de
                  Meta-Advertising et aux personnes qu&apos;elle invite ; chaque adresse doit être autorisée par
                  l&apos;éditeur.
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Comment The Sheep utilise vos données Google</h2>
            <div className="space-y-4 leading-relaxed text-gray-600">
              <p>
                The Sheep ne demande que les accès nécessaires à ses fonctions, et vous pouvez en décocher sur l&apos;écran
                d&apos;autorisation de Google :
              </p>
              <ScopeTable rows={googleFr} head={["Accès Google", "Ce que The Sheep en fait"]} />
              <p>
                Les statistiques ne sont pas stockées sur nos serveurs : elles sont lues à la demande et écrites dans votre
                classeur. Les jetons de connexion sont chiffrés. Vous pouvez supprimer une connexion à tout moment dans le
                volet (Sources de données) et révoquer l&apos;accès de The Sheep sur{" "}
                <a href="https://myaccount.google.com/permissions" className={linkClass}>
                  myaccount.google.com/permissions
                </a>
                . Détails : <Link href={PRIVACY} className={linkClass}>politique de confidentialité</Link>.
              </p>
              <div className="rounded-xl border border-primary-100 bg-primary-50 p-5">
                <p className="font-medium text-gray-800">
                  The Sheep&apos;s use and transfer to any other app of information received from Google APIs will adhere
                  to the{" "}
                  <a href={USER_DATA_POLICY} className={linkClass}>
                    Google API Services User Data Policy
                  </a>
                  , including the Limited Use requirements.
                </p>
                <p className="mt-2">
                  L&apos;utilisation et le transfert à toute autre application, par The Sheep, des informations reçues des
                  API Google respectent la Google API Services User Data Policy, y compris les exigences « Limited Use »
                  (usage limité). Les informations reçues des API Google Workspace respectent en outre la{" "}
                  <a href={WORKSPACE_POLICY} className={linkClass}>
                    Google Workspace API User Data and Developer Policy
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Éditeur et contact</h2>
            <div className="space-y-2 leading-relaxed text-gray-600">
              <p>
                Meta-Advertising, SAS, SIREN 909 524 688, 48 Chemin du Roucas Blanc, 13007 Marseille, France.
              </p>
              <p>
                Support et données personnelles :{" "}
                <a href={`mailto:${CONTACT}`} className={linkClass}>
                  {CONTACT}
                </a>
              </p>
            </div>
          </section>

          <div className="mb-16 border-t border-gray-200 pt-6">
            <LegalLinks lang="fr" />
          </div>

          {/* English version */}
          <div id="english" className="scroll-mt-28">
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">The Sheep — English version</h2>
            <p className="mb-8 text-lg text-gray-600">
              Your advertising and audience data in Google Sheets, through your own accounts.
            </p>

            <section className="mb-10">
              <h3 className="mb-4 text-2xl font-semibold text-gray-900">What The Sheep does</h3>
              <div className="space-y-4 leading-relaxed text-gray-600">
                <p>
                  The Sheep is a Google Sheets add-on (Extensions › The Sheep menu) published by Meta-Advertising. It
                  imports into your spreadsheets the statistics of Google Ads, Google Analytics 4, Meta Ads (Facebook),
                  Instagram, LinkedIn Ads, TikTok Ads, Pinterest Ads and ChatGPT Ads.
                </p>
                <ul className="ml-6 list-disc space-y-2">
                  <li>
                    <span className="font-medium text-gray-800">Per-profile connections:</span> you connect your own
                    accounts (your Google account, your Facebook, LinkedIn, TikTok profile…). The Sheep only sees what those
                    accounts see, and only with the permissions you grant.
                  </li>
                  <li>
                    <span className="font-medium text-gray-800">Queries:</span> pick the accounts, metrics, dimensions and
                    date range; results are written where you choose in the spreadsheet and refresh in one click.
                  </li>
                  <li>
                    <span className="font-medium text-gray-800">Schedules and alerts:</span> automatic refresh, spreadsheet
                    sent by e-mail (PDF, Excel, CSV, table or link) from your own Gmail address, alerts when a value crosses
                    a threshold.
                  </li>
                  <li>
                    <span className="font-medium text-gray-800">&quot;The Sheep Metrics&quot; connector for Claude:</span>{" "}
                    query the same data from your own Claude account, when you ask.
                  </li>
                  <li>
                    <span className="font-medium text-gray-800">Restricted access:</span> The Sheep is open to
                    Meta-Advertising&apos;s staff and the people it invites; each address must be allowed by the publisher.
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-10">
              <h3 className="mb-4 text-2xl font-semibold text-gray-900">How The Sheep uses your Google data</h3>
              <div className="space-y-4 leading-relaxed text-gray-600">
                <p>
                  The Sheep only requests the access its features need, and you can untick permissions on Google&apos;s
                  consent screen:
                </p>
                <ScopeTable rows={googleEn} head={["Google access", "What The Sheep does with it"]} />
                <p>
                  Statistics are not stored on our servers: they are read on demand and written into your spreadsheet.
                  Connection tokens are encrypted. You can delete a connection at any time in the sidebar (Data sources)
                  and revoke The Sheep&apos;s access at{" "}
                  <a href="https://myaccount.google.com/permissions" className={linkClass}>
                    myaccount.google.com/permissions
                  </a>
                  . Details: <Link href={`${PRIVACY}#english`} className={linkClass}>privacy policy</Link>.
                </p>
                <div className="rounded-xl border border-primary-100 bg-primary-50 p-5">
                  <p className="font-medium text-gray-800">
                    The Sheep&apos;s use and transfer to any other app of information received from Google APIs will
                    adhere to the{" "}
                    <a href={USER_DATA_POLICY} className={linkClass}>
                      Google API Services User Data Policy
                    </a>
                    , including the Limited Use requirements. The use of information received from Google Workspace APIs
                    will adhere to the{" "}
                    <a href={WORKSPACE_POLICY} className={linkClass}>
                      Google Workspace API User Data and Developer Policy
                    </a>
                    , including the Limited Use requirements.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-10">
              <h3 className="mb-4 text-2xl font-semibold text-gray-900">Publisher and contact</h3>
              <div className="space-y-2 leading-relaxed text-gray-600">
                <p>
                  Meta-Advertising, SAS (French simplified joint-stock company), SIREN 909 524 688, 48 Chemin du Roucas
                  Blanc, 13007 Marseille, France.
                </p>
                <p>
                  Support and personal data:{" "}
                  <a href={`mailto:${CONTACT}`} className={linkClass}>
                    {CONTACT}
                  </a>
                </p>
              </div>
            </section>

            <div className="border-t border-gray-200 pt-6">
              <LegalLinks lang="en" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
