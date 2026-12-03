import { Routes } from '@angular/router';

/**
 * to hide a footer on a specific page, add the following data to the route:
 * ```typescript
 * {
 *   path: 'special-page',
 *   loadComponent: () => import('./pages/special/special.component').then(m => m.SpecialComponent),
 *   data: { hideFooter: true }
 * }
 * ```
 */

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/landing/landing.component').then((m) => m.LandingComponent),
    title: 'Joya Energy — Joya investit. Vous économisez.',
    data: { hideFooter: false },
  },
  {
    path: 'notre-solution',
    loadComponent: () =>
      import('./pages/notre-solution/notre-solution.component').then(
        (m) => m.NotreSolutionComponent
      ),
    title: 'Installation photovoltaïque sans investissement | Joya Energy',
  },
  {
    path: 'secteurs',
    loadComponent: () =>
      import('./pages/secteurs/secteurs.component').then((m) => m.SecteursComponent),
    title: 'Centrale solaire photovoltaïque par secteur | Joya Energy',
  },
  {
    path: 'plateforme-digitale',
    loadComponent: () =>
      import('./pages/plateforme-digitale/plateforme-digitale.component').then(
        (m) => m.PlateformeDigitaleComponent
      ),
    title: 'Plateforme Photovoltaïque & Suivi Énergétique | Joya Energy',
  },
  {
    path: 'ressources',
    loadComponent: () =>
      import('./pages/ressources/ressources.component').then((m) => m.RessourcesComponent),
    title: 'Transition Énergétique & Outils de Calcul Solaire | Joya Energy',
  },
  {
    path: 'installateur-partenaire',
    loadComponent: () =>
      import('./pages/installateur-partenaire/installateur-partenaire.component').then(
        (m) => m.InstallateurPartenaireComponent
      ),
    title: 'Devenir Installateur Partenaire Solaire PV | Joya Energy',
    data: { hideFooter: false },
  },
  {
    path: 'installateurs',
    redirectTo: 'installateur-partenaire',
    pathMatch: 'full',
  },
  {
    path: 'blog',
    loadComponent: () =>
      import('./pages/blogs/blogs.component').then((m) => m.BlogsComponent),
    title: 'Facture STEG, Délestage & Solaire : Le Blog | Joya Energy',
  },
  {
    path: 'blog/:id',
    loadComponent: () =>
      import('./blogs/blog-detail/blog-detail.component').then((m) => m.BlogDetailComponent),
    title: 'Article | JOYA Energy',
  },
  {
    path: 'blogs',
    redirectTo: 'blog',
    pathMatch: 'full',
  },
  {
    // Legacy URLs kept as real routes so prerender/crawlers keep working.
    path: 'blogs/:id',
    loadComponent: () =>
      import('./blogs/blog-detail/blog-detail.component').then((m) => m.BlogDetailComponent),
    title: 'Article | JOYA Energy',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact Projet Photovoltaïque Tunisie | Joya Energy',
  },
  {
    path: 'pre-audit-solaire',
    loadComponent: () =>
      import('./pages/pre-audit-solaire/pre-audit-solaire.component').then(
        (m) => m.PreAuditSolaireComponent
      ),
    title: 'Pré-simulateur solaire | JOYA Energy',
    data: { hideFooter: true },
  },
  {
    path: 'analyse_facture/resultats',
    redirectTo: 'analyse-facture/resultats',
    pathMatch: 'full',
  },
  {
    path: 'analyse_facture',
    redirectTo: 'analyse-facture',
    pathMatch: 'full',
  },
  {
    path: 'analyse-facture/resultats',
    loadComponent: () =>
      import('./pages/analyse-facture-resultats/analyse-facture-resultats.component').then(
        (m) => m.AnalyseFactureResultatsComponent
      ),
    title: 'Résultats analyse facture | JOYA Energy',
    data: { hideFooter: true },
  },
  {
    path: 'analyse-facture',
    loadComponent: () =>
      import('./pages/solar-audit/solar-audit.component').then((m) => m.SolarAuditComponent),
    title: 'Analyse facture | JOYA Energy',
    data: { hideFooter: true },
  },
  {
    path: 'audit-solaire',
    loadComponent: () =>
      import('./pages/solar-audit/solar-audit.component').then((m) => m.SolarAuditComponent),
    title: 'Simulation facture STEG et économies solaires | Joya Energy',
    data: { hideFooter: true },
  },
  {
    path: 'comparaison-financements',
    loadComponent: () =>
      import('./pages/comparaison-financements/comparaison-financements.component').then(
        (m) => m.ComparaisonFinancementsComponent
      ),
    title: 'Crédit STEG photovoltaïque : comparez vos options | Joya Energy',
    data: { hideFooter: true },
  },
  {
    path: 'bilan-carbon',
    loadComponent: () =>
      import('./pages/bilan-carbon/bilan-carbon.component').then((m) => m.BilanCarbonComponent),
    title: 'Calcul bilan carbone gratuit | Joya Energy',
    data: { hideFooter: true },
  },
  {
    // SEO-doc alias (same page as /bilan-carbon)
    path: 'bilan-carbone',
    loadComponent: () =>
      import('./pages/bilan-carbon/bilan-carbon.component').then((m) => m.BilanCarbonComponent),
    title: 'Calcul bilan carbone gratuit | Joya Energy',
    data: { hideFooter: true },
  },
  {
    path: 'simulateur-subventions',
    loadComponent: () =>
      import('./pages/simulateur-subventions/simulateur-subventions.component').then(
        (m) => m.SimulateurSubventionsComponent
      ),
    title: 'Simulateur des subventions FTE | JOYA Energy',
    data: { hideFooter: true },
  },
  {
    path: 'audit-energetique',
    loadComponent: () =>
      import('./pages/energy-audit/energy-audit.component').then((m) => m.EnergyAuditComponent),
    title: 'Audit énergétique pour entreprises | Joya Energy',
    data: { hideFooter: true },
  },
  {
    path: 'privacy',
    loadComponent: () =>
      import('./pages/confidentialite/confidentialite.component').then(
        (m) => m.ConfidentialiteComponent
      ),
    title: 'Confidentialité | JOYA Energy',
  },
  {
    path: 'data-policy',
    loadComponent: () =>
      import('./pages/politique-donnees/politique-donnees.component').then(
        (m) => m.PolitiqueDonneesComponent
      ),
    title: 'Politique de données | JOYA Energy',
  },
  {
    path: 'faq',
    loadComponent: () => import('./pages/faq/faq.component').then((m) => m.FaqComponent),
    title: 'FAQ | JOYA Energy',
  },
  {
    path: 'status',
    loadComponent: () => import('./pages/status/status.component').then((m) => m.StatusComponent),
    title: 'État des services | JOYA Energy',
  },
  {
    path: 'prendre-rendez-vous',
    loadComponent: () =>
      import('./pages/prendre-rendez-vous/prendre-rendez-vous.component').then(
        (m) => m.PrendreRendezVousComponent
      ),
    title: 'Prendre rendez-vous | JOYA Energy',
  },
  {
    path: 'admin-joya-2026/leads/login',
    loadComponent: () =>
      import('./pages/lead-monitoring/admin-login.component').then(
        (m) => m.AdminLoginComponent
      ),
    title: 'Connexion Admin | JOYA Energy',
    data: { hideFooter: true },
  },
  {
    path: 'admin-joya-2026/leads',
    loadComponent: () =>
      import('./pages/lead-monitoring/lead-monitoring.component').then(
        (m) => m.LeadMonitoringComponent
      ),
    title: 'Leads | JOYA Energy',
    data: { hideFooter: true },
    canActivate: [
      () => import('./core/guards/admin-auth.guard').then((m) => m.adminAuthGuard),
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
