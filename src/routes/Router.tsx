import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import { ErrorPage } from '@/routes/ErrorPage/ErrorPage';

import { Energy } from './Energy/Energy';
import { Home } from './Home/Home';
import { Reminders } from './Reminders/Reminders';
import { Root } from './Root';
import { Weather } from './Weather/Weather';
import { ROUTES } from './routes';

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: ROUTES.ENERGY,
        element: <Energy />,
      },
      {
        path: ROUTES.WEATHER,
        element: <Weather />,
      },
      {
        // Root renders this screen, as it stays alive between visits.
        path: ROUTES.CAR,
        element: null,
      },
      {
        path: ROUTES.REMINDERS,
        element: <Reminders />,
      },
    ],
  },
]);

const Router = () => {
  return <RouterProvider router={router} />;
};

export { Router };
