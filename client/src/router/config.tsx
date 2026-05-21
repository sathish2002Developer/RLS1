import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import About from "../pages/about/page";
import Services from "../pages/services/page";
import Contact from "../pages/contact/page";
import Modepro from "../pages/company/modepro/page";
import RLFC from "../pages/company/rlfc/page";
import Extrovis from "../pages/company/extrovis/page";
import ESGSustainability from "../pages/esg/sustainability/page";
import ESGSocialImpact from "../pages/esg/social-impact/page";
import ESGGovernance from "../pages/esg/governance/page";
import InvestorAnnualReports from "../pages/investor/annual-reports/page";
import InvestorPresentations from "../pages/investor/presentations/page";
import InvestorStockInformation from "../pages/investor/stock-information/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/services",
    element: <Services />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/company/modepro",
    element: <Modepro />,
  },
  {
    path: "/company/rlfc",
    element: <RLFC />,
  },
  {
    path: "/company/extrovis",
    element: <Extrovis />,
  },
  {
    path: "/esg/sustainability",
    element: <ESGSustainability />,
  },
  {
    path: "/esg/social-impact",
    element: <ESGSocialImpact />,
  },
  {
    path: "/esg/governance",
    element: <ESGGovernance />,
  },
  {
    path: "/investor/annual-reports",
    element: <InvestorAnnualReports />,
  },
  {
    path: "/investor/presentations",
    element: <InvestorPresentations />,
  },
  {
    path: "/investor/stock-information",
    element: <InvestorStockInformation />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;