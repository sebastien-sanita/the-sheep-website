import Link from "next/link";
import type { ReactNode } from "react";
import { Header, Footer } from "@/components/layout";

// Conditions générales d'utilisation du site the-sheep.fr et de l'application The Sheep. Adresse déclarée sur l'écran
// d'autorisation Google : https://the-sheep.fr/conditions-generales/

export const metadata = {
  title: "Conditions générales d'utilisation",
  description:
    "Conditions générales d'utilisation de l'application The Sheep (module Google Sheets, serveur, connecteur Claude) et du site the-sheep.fr.",
  alternates: { canonical: "https://the-sheep.fr/conditions-generales/" },
};

const CONTACT = "contact@meta-advertising.io";
const linkClass = "text-primary-600 hover:underline";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-2xl font-semibold text-gray-900">{title}</h2>
      <div className="space-y-4 leading-relaxed text-gray-600">{children}</div>
    </section>
  );
}

function Mail() {
  return (
    <a href={`mailto:${CONTACT}`} className={linkClass}>
      {CONTACT}
    </a>
  );
}

export default function ConditionsGenerales() {
  return (
    <>
      <Header />
      <main className="pb-20 pt-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900">Conditions générales d&apos;utilisation</h1>
          <p className="mb-2 text-sm text-gray-400">Dernière mise à jour : 4 décembre 2026</p>
          <p className="mb-12 text-sm">
            <Link href="/application/" className={linkClass}>
              Application The Sheep
            </Link>
            {" · "}
            <Link href="/politique-de-confidentialite/" className={linkClass}>
              Politique de confidentialité
            </Link>
            {" · "}
            <a href="#english" className={linkClass}>
              English version
            </a>
          </p>

          <Section title="1. Objet">
            <p>
              Les présentes conditions régissent l&apos;utilisation de l&apos;application The Sheep (le module
              complémentaire Google Sheets « The Sheep », le serveur The Sheep et le connecteur pour Claude « The Sheep
              Metrics », ensemble « le Service ») et du site the-sheep.fr. Le Service est édité par Meta-Advertising, SAS,
              SIREN 909 524 688, 48 Chemin du Roucas Blanc, 13007 Marseille, France (« l&apos;Éditeur »).
            </p>
            <p>
              Le Service importe dans les classeurs Google Sheets de l&apos;utilisateur les statistiques de ses comptes
              publicitaires et d&apos;audience (Google Ads, Google Analytics 4, Meta Ads, Instagram, LinkedIn Ads, TikTok
              Ads, Pinterest Ads, ChatGPT Ads), les rafraîchit, les envoie par e-mail et déclenche des alertes, selon les
              réglages de l&apos;utilisateur. Utiliser le Service vaut acceptation des présentes conditions.
            </p>
          </Section>

          <Section title="2. Accès au Service">
            <p>
              L&apos;accès est réservé aux utilisateurs invités par l&apos;Éditeur : chaque adresse doit être autorisée.
              L&apos;utilisateur installe le module dans Google Sheets et s&apos;identifie avec son compte Google.
              D&apos;éventuelles conditions financières font l&apos;objet d&apos;un accord distinct avec l&apos;Éditeur.
            </p>
          </Section>

          <Section title="3. Comptes et connexions de l'utilisateur">
            <p>
              L&apos;utilisateur connecte lui-même ses comptes (Google, Facebook, LinkedIn, TikTok, Pinterest, clé OpenAI
              Ads). Il garantit avoir le droit d&apos;accéder aux comptes publicitaires, propriétés et classeurs qu&apos;il
              utilise avec le Service, et d&apos;envoyer les e-mails qu&apos;il programme aux destinataires qu&apos;il
              choisit. Il est responsable de la confidentialité de ses comptes et prévient l&apos;Éditeur sans délai de
              tout usage non autorisé. Il peut supprimer une connexion à tout moment dans le volet The Sheep et révoquer
              l&apos;accès sur la page prévue par chaque plateforme.
            </p>
          </Section>

          <Section title="4. Usage acceptable">
            <p>L&apos;utilisateur s&apos;engage à ne pas :</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>utiliser le Service pour accéder à des données qu&apos;il n&apos;est pas autorisé à consulter ;</li>
              <li>envoyer par le Service des e-mails non sollicités ou à des destinataires qui ne les ont pas acceptés ;</li>
              <li>
                contourner les limites du Service ou des plateformes, perturber leur fonctionnement, ou tenter
                d&apos;accéder aux données d&apos;autres utilisateurs ;
              </li>
              <li>utiliser le Service en violation de la loi ou des conditions des plateformes connectées.</li>
            </ul>
          </Section>

          <Section title="5. Données">
            <p>
              L&apos;utilisateur reste propriétaire de ses données, de ses comptes et de ses classeurs. Le Service ne
              traite les données que pour fournir ses fonctions, comme décrit dans la{" "}
              <Link href="/politique-de-confidentialite/" className={linkClass}>
                politique de confidentialité
              </Link>
              , qui fait partie des présentes conditions. L&apos;utilisation des données reçues des API Google respecte la
              Google API Services User Data Policy, y compris les exigences « Limited Use ».
            </p>
          </Section>

          <Section title="6. Services tiers">
            <p>
              Le Service s&apos;appuie sur des services tiers (Google, Meta, LinkedIn, TikTok, Pinterest, OpenAI, Slack,
              Anthropic) régis par leurs propres conditions, que l&apos;utilisateur s&apos;engage à respecter.
              L&apos;Éditeur n&apos;est pas responsable de leur disponibilité, des données qu&apos;ils renvoient ni de
              leurs changements, qui peuvent rendre une fonction du Service indisponible.
            </p>
          </Section>

          <Section title="7. Disponibilité">
            <p>
              Le Service est fourni « en l&apos;état », sans garantie de disponibilité continue ni d&apos;absence
              d&apos;erreur. L&apos;Éditeur peut le faire évoluer, l&apos;interrompre pour maintenance ou en retirer une
              fonction. L&apos;utilisateur vérifie les chiffres importants avant de les utiliser pour une décision.
            </p>
          </Section>

          <Section title="8. Responsabilité">
            <p>
              Dans la limite permise par la loi, l&apos;Éditeur n&apos;est pas responsable des dommages indirects (perte de
              chiffre d&apos;affaires, de données ou d&apos;opportunité) résultant de l&apos;utilisation du Service. Sa
              responsabilité ne peut excéder les sommes éventuellement versées par l&apos;utilisateur au titre du Service
              au cours des douze derniers mois.
            </p>
          </Section>

          <Section title="9. Suspension et fin">
            <p>
              L&apos;utilisateur peut cesser d&apos;utiliser le Service à tout moment et demander l&apos;effacement de ses
              données à <Mail />. L&apos;Éditeur peut suspendre ou retirer un accès en cas de manquement aux présentes
              conditions, de risque pour la sécurité, ou à la fin de la relation avec l&apos;utilisateur. À la fin de
              l&apos;accès, les connexions de l&apos;utilisateur sont supprimées.
            </p>
          </Section>

          <Section title="10. Propriété intellectuelle">
            <p>
              Le Service, son code, ses textes, son nom et son logo appartiennent à l&apos;Éditeur. L&apos;utilisateur
              reçoit un droit d&apos;utilisation personnel, non exclusif et non cessible, pour la durée de son accès.
            </p>
          </Section>

          <Section title="11. Modification des conditions">
            <p>
              L&apos;Éditeur peut modifier les présentes conditions ; la date de mise à jour figure en haut de page.
              Continuer à utiliser le Service après une modification vaut acceptation.
            </p>
          </Section>

          <Section title="12. Droit applicable et contact">
            <p>
              Les présentes conditions sont régies par le droit français. À défaut d&apos;accord amiable, tout litige
              relève des tribunaux de Marseille. Contact : <Mail />.
            </p>
          </Section>

          {/* English version */}
          <div id="english" className="scroll-mt-28 border-t border-gray-200 pt-12">
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">Terms of service — English version</h2>
            <p className="mb-12 text-sm text-gray-400">Last updated: December 4, 2026</p>

            <Section title="1. Purpose">
              <p>
                These terms govern the use of The Sheep application (the &quot;The Sheep&quot; Google Sheets add-on, The
                Sheep&apos;s server and the &quot;The Sheep Metrics&quot; connector for Claude, together &quot;the
                Service&quot;) and of the the-sheep.fr website. The Service is published by Meta-Advertising, SAS (French
                simplified joint-stock company), SIREN 909 524 688, 48 Chemin du Roucas Blanc, 13007 Marseille, France
                (&quot;the Publisher&quot;).
              </p>
              <p>
                The Service imports into the user&apos;s Google Sheets spreadsheets the statistics of their advertising
                and audience accounts (Google Ads, Google Analytics 4, Meta Ads, Instagram, LinkedIn Ads, TikTok Ads,
                Pinterest Ads, ChatGPT Ads), refreshes them, e-mails them and triggers alerts, as set by the user. Using
                the Service means accepting these terms.
              </p>
            </Section>

            <Section title="2. Access to the Service">
              <p>
                Access is restricted to users invited by the Publisher: each address must be allowed. The user installs
                the add-on in Google Sheets and signs in with their Google account. Any financial terms are covered by a
                separate agreement with the Publisher.
              </p>
            </Section>

            <Section title="3. User accounts and connections">
              <p>
                The user connects their own accounts (Google, Facebook, LinkedIn, TikTok, Pinterest, OpenAI Ads key). They
                warrant that they have the right to access the ad accounts, properties and spreadsheets they use with the
                Service, and to send the e-mails they schedule to the recipients they choose. They keep their accounts
                confidential and notify the Publisher without delay of any unauthorised use. They can delete a connection
                at any time in The Sheep&apos;s sidebar and revoke access on each platform&apos;s dedicated page.
              </p>
            </Section>

            <Section title="4. Acceptable use">
              <p>The user agrees not to:</p>
              <ul className="ml-6 list-disc space-y-2">
                <li>use the Service to access data they are not allowed to see;</li>
                <li>send unsolicited e-mails through the Service, or e-mails to recipients who did not agree to them;</li>
                <li>
                  bypass the limits of the Service or of the platforms, disrupt their operation, or try to access other
                  users&apos; data;
                </li>
                <li>use the Service in breach of the law or of the connected platforms&apos; terms.</li>
              </ul>
            </Section>

            <Section title="5. Data">
              <p>
                The user remains the owner of their data, accounts and spreadsheets. The Service only processes data to
                provide its features, as described in the{" "}
                <Link href="/politique-de-confidentialite/#english" className={linkClass}>
                  privacy policy
                </Link>
                , which is part of these terms. The use of data received from Google APIs adheres to the Google API
                Services User Data Policy, including the Limited Use requirements.
              </p>
            </Section>

            <Section title="6. Third-party services">
              <p>
                The Service relies on third-party services (Google, Meta, LinkedIn, TikTok, Pinterest, OpenAI, Slack,
                Anthropic) governed by their own terms, which the user agrees to follow. The Publisher is not responsible
                for their availability, the data they return or their changes, which may make a feature of the Service
                unavailable.
              </p>
            </Section>

            <Section title="7. Availability">
              <p>
                The Service is provided &quot;as is&quot;, with no guarantee of continuous availability or of being
                error-free. The Publisher may change it, interrupt it for maintenance or remove a feature. The user checks
                important figures before relying on them for a decision.
              </p>
            </Section>

            <Section title="8. Liability">
              <p>
                To the extent permitted by law, the Publisher is not liable for indirect damages (loss of revenue, data or
                opportunity) resulting from the use of the Service. Its liability cannot exceed the amounts, if any, paid
                by the user for the Service over the last twelve months.
              </p>
            </Section>

            <Section title="9. Suspension and termination">
              <p>
                The user may stop using the Service at any time and request the deletion of their data at <Mail />. The
                Publisher may suspend or withdraw access in case of breach of these terms, security risk, or at the end of
                the relationship with the user. When access ends, the user&apos;s connections are deleted.
              </p>
            </Section>

            <Section title="10. Intellectual property">
              <p>
                The Service, its code, texts, name and logo belong to the Publisher. The user receives a personal,
                non-exclusive and non-transferable right to use it for the duration of their access.
              </p>
            </Section>

            <Section title="11. Changes to these terms">
              <p>
                The Publisher may change these terms; the last update date is shown at the top. Continuing to use the
                Service after a change means accepting it.
              </p>
            </Section>

            <Section title="12. Governing law and contact">
              <p>
                These terms are governed by French law. Failing an amicable settlement, any dispute falls under the courts
                of Marseille, France. Contact: <Mail />.
              </p>
            </Section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
