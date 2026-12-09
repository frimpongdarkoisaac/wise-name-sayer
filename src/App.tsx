import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { AuthProvider } from "@/contexts/AuthContext";
import RequireSubscription from "@/components/auth/RequireSubscription";
import Auth from "./pages/Auth";
import Pricing from "./pages/Pricing";
import PaymentCallback from "./pages/PaymentCallback";
import Index from "./pages/Index";
import About from "./pages/About";
const Projects = lazy(() => import("./pages/Projects"));
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import HTMLGuide from "./pages/HTMLGuide";
const CSSGuide = lazy(() => import("./pages/CSSGuide"));
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

// HTML Topic Pages
import DocumentStructure from "./pages/topics/html/DocumentStructure";
import TextTypography from "./pages/topics/html/TextTypography";
import LinksNavigation from "./pages/topics/html/LinksNavigation";
import ImagesMedia from "./pages/topics/html/ImagesMedia";
import Lists from "./pages/topics/html/Lists";
import Tables from "./pages/topics/html/Tables";
import Forms from "./pages/topics/html/Forms";
import SemanticHTML from "./pages/topics/html/SemanticHTML";

// CSS Topic Pages
const CSSIntroduction = lazy(() => import("./pages/topics/css/Introduction"));
const CSSSelectors = lazy(() => import("./pages/topics/css/Selectors"));
const CSSStylingText = lazy(() => import("./pages/topics/css/StylingText"));
const CSSBoxModel = lazy(() => import("./pages/topics/css/BoxModel"));
const CSSLayout = lazy(() => import("./pages/topics/css/Layout"));
const CSSFlexbox = lazy(() => import("./pages/topics/css/Flexbox"));
const CSSGrid = lazy(() => import("./pages/topics/css/Grid"));
const CSSBackgroundsBorders = lazy(() => import("./pages/topics/css/BackgroundsBorders"));
const CSSResponsiveDesign = lazy(() => import("./pages/topics/css/ResponsiveDesign"));
const CSSAnimations = lazy(() => import("./pages/topics/css/Animations"));
const CSSBestPractices = lazy(() => import("./pages/topics/css/BestPractices"));

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<RequireSubscription><Suspense fallback={null}><Projects /></Suspense></RequireSubscription>} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/html-guide" element={<HTMLGuide />} />
              <Route path="/css-guide" element={<RequireSubscription><Suspense fallback={null}><CSSGuide /></Suspense></RequireSubscription>} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/payment/callback" element={<PaymentCallback />} />
              
              {/* HTML Topic Routes */}
              <Route path="/html/document-structure" element={<DocumentStructure />} />
              <Route path="/html/text-typography" element={<TextTypography />} />
              <Route path="/html/links-navigation" element={<LinksNavigation />} />
              <Route path="/html/images-media" element={<ImagesMedia />} />
              <Route path="/html/lists" element={<Lists />} />
              <Route path="/html/tables" element={<Tables />} />
              <Route path="/html/forms" element={<Forms />} />
              <Route path="/html/semantic-html" element={<SemanticHTML />} />
              
              {/* CSS Topic Routes */}
              <Route path="/css/introduction" element={<RequireSubscription><Suspense fallback={null}><CSSIntroduction /></Suspense></RequireSubscription>} />
              <Route path="/css/selectors" element={<RequireSubscription><Suspense fallback={null}><CSSSelectors /></Suspense></RequireSubscription>} />
              <Route path="/css/styling-text" element={<RequireSubscription><Suspense fallback={null}><CSSStylingText /></Suspense></RequireSubscription>} />
              <Route path="/css/box-model" element={<RequireSubscription><Suspense fallback={null}><CSSBoxModel /></Suspense></RequireSubscription>} />
              <Route path="/css/layout" element={<RequireSubscription><Suspense fallback={null}><CSSLayout /></Suspense></RequireSubscription>} />
              <Route path="/css/flexbox" element={<RequireSubscription><Suspense fallback={null}><CSSFlexbox /></Suspense></RequireSubscription>} />
              <Route path="/css/grid" element={<RequireSubscription><Suspense fallback={null}><CSSGrid /></Suspense></RequireSubscription>} />
              <Route path="/css/backgrounds-borders" element={<RequireSubscription><Suspense fallback={null}><CSSBackgroundsBorders /></Suspense></RequireSubscription>} />
              <Route path="/css/responsive-design" element={<RequireSubscription><Suspense fallback={null}><CSSResponsiveDesign /></Suspense></RequireSubscription>} />
              <Route path="/css/animations" element={<RequireSubscription><Suspense fallback={null}><CSSAnimations /></Suspense></RequireSubscription>} />
              <Route path="/css/best-practices" element={<RequireSubscription><Suspense fallback={null}><CSSBestPractices /></Suspense></RequireSubscription>} />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
          </AuthProvider>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;