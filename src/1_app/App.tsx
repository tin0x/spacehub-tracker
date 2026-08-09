import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from '@app/layout/ui/Layout.tsx';
import { AgenciesListPage } from '@pages/agencies-list-page';
import { ErrorBoundaryPage } from '@pages/error-boundary-page';
import { HomePage } from '@pages/home-page';
import { LaunchesListPage } from '@pages/launches-list-page';
import { DetailsLaunchPage } from '@pages/details-launch-page';
import { NewsListPage } from '@pages/news-list-page';
import { DetailsNewsPage } from '@pages/details-news-page';
import { DetailsSpacecraftPage } from '@pages/details-spacecraft-page';
import { AstronautsListPage } from '@pages/astronauts-list-page';
import { DetailsAstronautPage } from '@pages/details-astronaut-page';
import { DetailsAgencyPage } from '@pages/details-agency-page';
import { NotFoundPage } from '@pages/not-found-page';
import { SpacecraftsListPage } from '@pages/spacecrafts-list-page';

const App = () => {
  const routes = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          errorElement: <ErrorBoundaryPage />,
          children: [
            {
              index: true,
              element: <HomePage />,
            },
            {
              path: 'launches',
              element: <LaunchesListPage />,
            },
            {
              path: 'launches/:id',
              element: <DetailsLaunchPage />,
            },
            {
              path: 'news',
              element: <NewsListPage />,
            },
            {
              path: 'news/:id',
              element: <DetailsNewsPage />,
            },
            {
              path: 'spacecrafts',
              element: <SpacecraftsListPage />,
            },
            {
              path: 'spacecrafts/:id',
              element: <DetailsSpacecraftPage />,
            },
            {
              path: 'astronauts',
              element: <AstronautsListPage />,
            },
            {
              path: 'astronauts/:id',
              element: <DetailsAstronautPage />,
            },
            {
              path: 'agencies',
              element: <AgenciesListPage />,
            },
            {
              path: 'agencies/:id',
              element: <DetailsAgencyPage />,
            },
            {
              path: '*',
              element: <NotFoundPage />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={routes} />;
};

export default App;
