import Home from "./pages/Home/Home";
import AutoLangRedirect from "./utils/autoLangRedirect";

const routes = [
  { path: "/:lang", element: <Home /> },
  { path: "*", element: <AutoLangRedirect /> },
];

export default routes;
