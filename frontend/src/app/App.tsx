import { RouterProvider } from 'react-router-dom';
import { router } from './router/router';
import useHideLayeroBadge from "@/shared/lib/useHideLayeroBadge.ts";

function App() {
  useHideLayeroBadge();
  return <RouterProvider router={router} />;
}

export default App;
