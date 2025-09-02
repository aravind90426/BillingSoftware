import { Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import Category from "./pages/manageCategory/Category";
import Users from "./pages/manageUsers/Users";
import Explore from "./pages/explore/Explore";
import Items from "./pages/manageItems/Items";
import Menubar from "./components/Menubar";
import { Toaster } from "react-hot-toast";
import Login from "./login/Login";
const App = () => {

  const location = useLocation();
  return (
    <div>
         {location.pathname !=='/login' && <Menubar />}
          
           <Toaster/>
          <Routes>
              <Route path="/dashboard" element={<Dashboard />}></Route>
              <Route path="/Category" element={<Category />}></Route>
              <Route path="/users" element={ <Users />}></Route>
              <Route path="/items" element={ <Items/>}></Route>
              <Route path="/explore" element={<Explore />}></Route>
              <Route path ="/login" element ={<Login/>}/>
              <Route path="/" element={<Dashboard />}></Route>
              
              </Routes>
           
      
        
      </div>
  );
}
export default App;