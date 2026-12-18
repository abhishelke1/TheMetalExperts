import { Suspense, lazy } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { SUPPORTED_LANGUAGES } from './config/site';
import { getSavedLanguage, I18nProvider } from './i18n/I18nContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const ResidentialPage = lazy(() =>
  import('./pages/ResidentialPage').then((m) => ({ default: m.ResidentialPage }))
);
const IndustrialPage = lazy(() =>
  import('./pages/IndustrialPage').then((m) => ({ default: m.IndustrialPage }))
);
const PartnershipsPage = lazy(() =>
  import('./pages/PartnershipsPage').then((m) => ({ default: m.PartnershipsPage }))
);
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const RequestQuotePage = lazy(() =>
  import('./pages/RequestQuotePage').then((m) => ({ default: m.RequestQuotePage }))
);
const GuidesPage = lazy(() => import('./pages/GuidesPage').then((m) => ({ default: m.GuidesPage })));
const GuideDetailPage = lazy(() =>
  import('./pages/GuideDetailPage').then((m) => ({ default: m.GuideDetailPage }))
);
const CampaignLandingPage = lazy(() =>
  import('./pages/CampaignLandingPage').then((m) => ({ default: m.CampaignLandingPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function PageSuspense({ children }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-graphite-900 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-graphite-700 border-t-spark-500 rounded-full animate-spin" />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

function LanguageShell({ minimal = false }) {
  const { lang } = useParams();
  const location = useLocation();

  if (!SUPPORTED_LANGUAGES.includes(lang)) {
    const preferred = getSavedLanguage();
    return <Navigate to={`/${preferred}${location.pathname}${location.search}`} replace />;
  }

  return (
    <I18nProvider lang={lang}>
      <Layout minimal={minimal}>
        <PageSuspense>
          <Outlet />
        </PageSuspense>
      </Layout>
    </I18nProvider>
  );
}

function RootRedirect() {
  const preferred = getSavedLanguage();
  const { search, hash } = useLocation();
  return <Navigate to={`/${preferred}${search}${hash}`} replace />;
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />

      {/* Distraction-free Campaign Landing Pages */}
      <Route path="/:lang/nashik" element={<LanguageShell minimal />}>
        <Route path=":slug" element={<CampaignLandingPage />} />
      </Route>

      {/* Standard Multilingual Website Routes */}
      <Route path="/:lang" element={<LanguageShell />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="residential-fabrication" element={<ResidentialPage />} />
        <Route path="commercial-industrial-fabrication" element={<IndustrialPage />} />
        <Route path="partnerships" element={<PartnershipsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="request-quote" element={<RequestQuotePage />} />
        <Route path="guides" element={<GuidesPage />} />
        <Route path="guides/:slug" element={<GuideDetailPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Unprefixed fallback redirects to saved language */}
      <Route path="*" element={<LanguageShell />} />
    </Routes>
  );
}

export default App;
