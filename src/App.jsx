import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from './components/Layout/Layout';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import Products from './pages/Products/Products';
import Productsd from './pages/Productsd/Productsd';
import Register from './pages/Register/Register';
import NotFound from './pages/NotFound/NotFound';
import './App.css';

function App() {
  const routes = createBrowserRouter([
    {
      path: '/', element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'Products', element: <Products/> },
        { path: "Productsd/:id", element: <Productsd /> },
         { path: 'Register', element: <Register/> },
        { path: '*', element: <NotFound/> },
      ]
    }
  ]);

  return (
    <RouterProvider router={routes} />
  );
}

export default App;
