import React from 'react'
import { createBrowserRouter } from 'react-router-dom'

import Dashboard from '../pages/Dashboard'
import Addtask from '../pages/Addtask'
import Notfound from '../pages/Notfound'
import Projectdetails from '../pages/Projectdetails'
import Projects from '../pages/Projects'
import Mainlayout from '../layouts/Mainloayout'
import { addProjectAction } from '../actions/ProjectAction'
import Error from '../pages/Error'

import { Projectloader, ProjectdetailsLoader} from '../loaders/Projectloader'
import Addproject from '../pages/Addproject'

const router = createBrowserRouter([
    {
        path: "/",
        element: <Mainlayout />,
        errorElement: <Error />,
        children: [
        { index: true, element: <Dashboard />},
        { path: "/projects", element: <Projects />, loader: Projectloader },
        { path: "/projects/:id", element: <Projectdetails />, loader: ProjectdetailsLoader },
        { path: "/add-task", element: <Addtask /> },
        { path: "/add-project", element: <Addproject />, action: addProjectAction }
        ]
    },
    {
        path: "*",
        element:  <Notfound />
    }
    
]);



export default router