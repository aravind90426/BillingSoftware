import { Routes, Route, useLocation ,  Navigate} from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import Category from "./pages/manageCategory/Category";
import Users from "./pages/manageUsers/Users";
import Explore from "./pages/explore/Explore";
import Items from "./pages/manageItems/Items";
import NotFound from "./pages/notFound/NotFound";
import Menubar from "./components/Menubar";
import { Toaster } from "react-hot-toast";
import Login from "./login/Login";
import OrderHistory from './pages/OrderHistory/OrderHistory';
import { AppContext } from "./context/AppContext"
import { useContext } from "react";

const App = () => {

  const { auth } = useContext(AppContext);
  const location = useLocation();

  const LoginRoute = ({ element }) => {
    if (auth.token) {
      return <Navigate to = "/dashboard" replace />;
    }
    return element;
    
  }

  const ProtectedRoute = ({ element, allowedRoles }) => {
    if (!auth.token) {
       return <Navigate to ="/login" replace />
    }
    if (allowedRoles && !allowedRoles.includes(auth.role)) {
      return  <Navigate to = "/dashboard" replace />;
    }

    return element;
  }
  return (
    <div>
         {location.pathname !=='/login' && <Menubar />}
          
           <Toaster/>
          <Routes>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route path="/explore" element={<Explore />}></Route>
        
             {/* Admin only use it */}
             <Route path="/category" element={<ProtectedRoute element={<Category />} allowedRoles={["ROLE_ADMIN"]} />} />
            <Route path="/users" element={<ProtectedRoute element={<Users />} allowedRoles={["ROLE_ADMIN"]} />} />
            <Route path="/items" element={<ProtectedRoute element={<Items />} allowedRoles={["ROLE_ADMIN"]} />} />
          
    
           <Route path="/login" element={<LoginRoute element={<Login />} />} />
            <Route path="/orders" element={<OrderHistory />}> </Route>
             <Route path="/" element={<Dashboard />}></Route>
          
          <Route path="*" element={<NotFound />} />

              
              </Routes>
           
      
        
      </div>
  );
}
export default App;