import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider } from 'react-router-dom'

import App from './App.jsx'

import SearchResultPage from './pages/SearchResultPage/SearchResultPage.jsx'
import HomePage from './pages/HomePage/HomePage.jsx'
import RoomPage from './pages/RoomPage/RoomPage.jsx'


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [

      {
         index: true,
        element: <HomePage></HomePage>
      },

      {
        path: "/search",
        element: <SearchResultPage />
      },
      {
        path: "/room/:id",
        element: <RoomPage/>
      }


    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter}></RouterProvider>
  </StrictMode>,
)
