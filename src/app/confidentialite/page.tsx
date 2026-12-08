import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Cards";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment Terra Numerica traite les données personnelles collectées par le portail de réservation.",
};

// Les mentions entre crochets doivent être complétées et validées par Terra Numerica (responsable de traitement)
// avant la mise en service du portail de réservation.
const todo = "rounded bg-tn-yellow/25 px-1 font-semibold text-[#8a6400]";

export default function Confidentialite() {
  return (
    <>
      <PageHero eyebrow="Données personnelles" title="Politique de confidentialité" intro="Ce que nous collectons pour gérer vos réservations, pourquoi, combien de temps, et comment exercer vos droits." />
      <Section>
        <div className="prose-tn mx-auto grid max-w-3xl gap-8 leading-relaxed text-tn-muted [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-tn-navy [&_strong]:text-tn-navy">
          <div>
            <h2>Responsable de traitement</h2>
            <p className="mt-2">
              <span className={todo}>[À compléter par Terra Numerica : établissement porteur responsable du traitement (CNRS, Inria ou Université Côte d’Azur), adresse postale, coordonnées du délégué à la protection des données]</span>.
              Contact : <a href={`mailto:${site.email}`} className="font-semibold text-tn-navy underline">{site.email}</a>.
            </p>
          </div>
          <div>
            <h2>Données collectées</h2>
            <ul className="mt-2 list-disc pl-5">
              <li><strong>Votre compte</strong> : prénom, nom, adresse e-mail, téléphone (facultatif), mot de passe (conservé uniquement sous forme chiffrée irréversible, argon2id).</li>
              <li><strong>Vos réservations</strong> : séance choisie, prénom et nom de chaque participant, âge des enfants si vous l’indiquez.</li>
              <li><strong>Données techniques</strong> : un cookie de session strictement nécessaire à la connexion. Aucun cookie publicitaire ni de mesure d’audience. Les vidéos et cartes de services tiers ne sont chargées qu’après votre clic.</li>
            </ul>
          </div>
          <div>
            <h2>Finalités et base légale</h2>
            <p className="mt-2">
              Vos données servent uniquement à gérer vos réservations (confirmation, accueil, information en cas d’annulation) et votre compte.
              Base légale : <span className={todo}>[À valider par Terra Numerica : exécution d’une mission d’intérêt public de diffusion de la culture scientifique, ou mesures précontractuelles à votre demande]</span>.
              Elles ne sont ni vendues, ni cédées, ni utilisées à des fins commerciales.
            </p>
          </div>
          <div>
            <h2>Destinataires</h2>
            <p className="mt-2">
              L’équipe de coordination de Terra Numerica habilitée à gérer les réservations. Sous-traitants techniques : hébergement du site (Vercel), base de données
              <span className={todo}> [fournisseur et pays d’hébergement à préciser]</span>, envoi des e-mails (Resend, société établie aux États-Unis :
              transfert encadré par <span className={todo}>[à préciser : clauses contractuelles types / Data Privacy Framework]</span>). Les e-mails envoyés (confirmation de réservation) contiennent votre nom et celui des participants.
              Toute consultation d’une fiche ou d’une liste d’inscrits par un administrateur est tracée.
            </p>
          </div>
          <div>
            <h2>Durées de conservation</h2>
            <ul className="mt-2 list-disc pl-5">
              <li>Réservations : supprimées automatiquement 12 mois après la séance.</li>
              <li>Comptes jamais activés : supprimés après 7 jours.</li>
              <li>Comptes inactifs : supprimés après 3 ans sans connexion ni réservation.</li>
              <li>Journal des actions d’administration : 1 an.</li>
            </ul>
          </div>
          <div>
            <h2>Vos droits</h2>
            <p className="mt-2">
              Depuis <Link href="/compte" className="font-semibold text-tn-navy underline">votre compte</Link>, vous pouvez à tout moment consulter et corriger vos informations,
              télécharger toutes vos données (droit d’accès et de portabilité) et supprimer votre compte (droit à l’effacement).
              Pour toute autre demande (opposition, limitation), écrivez à <a href={`mailto:${site.email}`} className="font-semibold text-tn-navy underline">{site.email}</a>.
              Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).
            </p>
          </div>
          <div>
            <h2>Sécurité</h2>
            <p className="mt-2">
              Connexion chiffrée (HTTPS), mots de passe hachés avec argon2id, sessions révocables, double authentification obligatoire pour les administrateurs,
              limitation des tentatives de connexion et journalisation des accès aux données personnelles.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
