import { createBrowserRouter, Outlet, RouterProvider } from 'react-router'
import { Navbar } from '../components/layout/navbar'
import { Sidebar } from '../components/layout/sidebar'
import { HomePage } from '../pages/home'
import { NotFoundPage } from '../pages/not-found'
import { TestPage } from '../pages/tests'

function AppLayout() { return <><Navbar /><div className="app-layout"><Sidebar /><Outlet /></div></> }

const router = createBrowserRouter([{ path: '/', Component: AppLayout, children: [{ index: true, Component: HomePage }, { path: 'tests/:library', Component: TestPage }, { path: '*', Component: NotFoundPage }] }])

export function AppRoutes() { return <RouterProvider router={router} /> }