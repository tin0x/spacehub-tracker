import Layout from '@app/layout/ui/Layout.tsx';
import { AgenciesListPage } from '@pages/agencies-list-page';
import { AstronautsListPage } from '@pages/astronauts-list-page';
import { DetailsAgencyPage } from '@pages/details-agency-page';
import { DetailsAstronautPage } from '@pages/details-astronaut-page';
import { DetailsLaunchPage } from '@pages/details-launch-page';
import { DetailsNewsPage } from '@pages/details-news-page';
import { DetailsSpacecraftPage } from '@pages/details-spacecraft-page';
import { ErrorBoundaryPage } from '@pages/error-boundary-page';
import { HomePage } from '@pages/home-page';
import { LaunchesListPage } from '@pages/launches-list-page';
import { NewsListPage } from '@pages/news-list-page';
import { NotFoundPage } from '@pages/not-found-page';
import { SpacecraftsListPage } from '@pages/spacecrafts-list-page';
import { createBrowserRouter } from 'react-router-dom';

const route = createBrowserRouter([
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

export default route;
