import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from '@app/layout/ui/Layout.tsx';
import HomePage from '@pages/home-page/ui/HomePage.tsx';
import NotFoundPage from '@pages/not-found-page/ui/NotFoundPage.tsx';
import LaunchesListPage from '@pages/launches-list-page/ui/LaunchesListPage.tsx';
import SpacecraftsListPage from '@pages/spacecrafts-list-page/ui/SpacecraftsListPage.tsx';
import AstronautsListPage from '@pages/astronauts-list-page/ui/AstronautsListPage.tsx';
import AgenciesListPage from '@pages/agencies-list-page/ui/AgenciesListPage.tsx';
import DetailsNewsPage from '@pages/details-news-page/ui/DetailsNewsPage.tsx';
import DetailsLaunchPage from '@pages/details-launch-page/ui/DetailsLaunchPage.tsx';
import DetailsSpacecraftPage from '@pages/details-spacecraft-page/ui/DetailsSpacecraftPage.tsx';
import DetailsAstronautPage from '@pages/details-astronaut-page/ui/DetailsAstronautPage.tsx';
import DetailsAgencyPage from '@pages/details-agency-page/ui/DetailsAgencyPage.tsx';
import ErrorBoundaryPage from '@pages/error-boundary-page/ui/ErrorBoundaryPage.tsx';
import NewsListPage from '@pages/news-list-page/ui/NewsListPage.tsx';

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
