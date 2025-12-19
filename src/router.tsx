import { createBrowserRouter } from "react-router-dom";
import { Login } from "./pages/auth/Login.tsx";
import { Signup } from "./pages/auth/Signup.tsx";
import { MainLayout } from "./composants/MainLayout.tsx";
import { Home } from "./pages/Home.tsx";
import { Admin } from "./pages/admin/Admin.tsx";
import { MovieCreation } from "./pages/film/MovieCreation.tsx";
import { Movie } from "./pages/film/Movie.tsx"
import ProtectedRoute from "./utils/ProtectedRoute.tsx";
import { GenreCreation } from "./pages/genre/GenreCreation.tsx";
import { DirectorCreation } from "./pages/director/DirectorCreation.tsx";
import { ActorCreation } from "./pages/actor/ActorCreation.tsx";
import { Genre } from "./pages/genre/Genre.tsx";
import { Actor } from "./pages/actor/Actor.tsx";

export const router = createBrowserRouter([
  {
    path: 'auth/login',
    element: <Login/>
  }, {
    path: 'auth/register',
    element: <Signup/>
  }, {
    element: <MainLayout/>,
    children: [
      {
        index: true,
        element: <Home/>,
      }, {
        path: 'film/:id',
        element: <Movie/>
      }, {
      path: 'genre/:id',
      element: <Genre/>
      }, {
        path: 'actor/:id',
        element: <Actor/>
      }, {
        element: <ProtectedRoute/>,
        children: [
          {
            path: 'admin',
            element: <Admin/>,
          }, {
            path: 'admin/film/creation',
            element: <MovieCreation/>
          }, {
            path: 'admin/genre/creation',
            element: <GenreCreation/>
          }, {
            path: 'admin/actor/creation',
            element: <ActorCreation/>
          }, {
            path: 'admin/director/creation',
            element: <DirectorCreation/>
          }]
      }
    ]
  }
])