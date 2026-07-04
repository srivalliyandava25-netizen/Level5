import { Outlet, Link, useNavigation} from 'react-router-dom'


function Mainlayout() {
    const navigation = useNavigation();

    const isLoading = navigation.state === 'loading';
    const isSubmitting = navigation.state === 'submitting';

  return (
    <div>
        <nav>
            <h3>My app</h3>

            <Link to='/'>Dashboard</Link>
            <Link to='/projects'>Projects</Link>
            <Link to='/add-task'>Add Project</Link>
            <Link to='/add-task'>Add Task</Link>
        </nav>

        {(isLoading || isSubmitting) && (
            <div>{isSubmitting ? 'saving..' : 'loading page..'}</div>
        )}


        <main>
            <Outlet />
        </main>
    </div>
  )
}

export default Mainlayout