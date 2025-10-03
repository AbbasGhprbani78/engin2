import Home from "./pages/Home/Home";
import Visualizer from "./pages/visualizer/visualizer";
import AutoLangRedirect from "./utils/autoLangRedirect";

const routes = [
  { path: "/:lang", element: <Home /> },
  { path: "/:lang/visualizer", element: <Visualizer /> },
  { path: "*", element: <AutoLangRedirect /> },
];

export default routes;
