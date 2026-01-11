import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import Index from "./pages/Index";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import HTMLGuide from "./pages/HTMLGuide";
import CSSGuide from "./pages/CSSGuide";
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
import CSSIntroduction from "./pages/topics/css/Introduction";
import CSSSelectors from "./pages/topics/css/Selectors";
import CSSStylingText from "./pages/topics/css/StylingText";
import CSSBoxModel from "./pages/topics/css/BoxModel";
import CSSLayout from "./pages/topics/css/Layout";
import CSSFlexbox from "./pages/topics/css/Flexbox";
import CSSGrid from "./pages/topics/css/Grid";
import CSSBackgroundsBorders from "./pages/topics/css/BackgroundsBorders";
import CSSResponsiveDesign from "./pages/topics/css/ResponsiveDesign";
import CSSAnimations from "./pages/topics/css/Animations";
import CSSBestPractices from "./pages/topics/css/BestPractices";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/html-guide" element={<HTMLGuide />} />
              <Route path="/css-guide" element={<CSSGuide />} />
              <Route path="/terms" element={<Terms />} />
              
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
              <Route path="/css/introduction" element={<CSSIntroduction />} />
              <Route path="/css/selectors" element={<CSSSelectors />} />
              <Route path="/css/styling-text" element={<CSSStylingText />} />
              <Route path="/css/box-model" element={<CSSBoxModel />} />
              <Route path="/css/layout" element={<CSSLayout />} />
              <Route path="/css/flexbox" element={<CSSFlexbox />} />
              <Route path="/css/grid" element={<CSSGrid />} />
              <Route path="/css/backgrounds-borders" element={<CSSBackgroundsBorders />} />
              <Route path="/css/responsive-design" element={<CSSResponsiveDesign />} />
              <Route path="/css/animations" element={<CSSAnimations />} />
              <Route path="/css/best-practices" element={<CSSBestPractices />} />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;