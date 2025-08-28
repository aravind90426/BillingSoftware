import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import Category from "./pages/manageCategory/Category";
import Users from "./pages/manageUsers/Users";
import Explore from "./pages/explore/Explore";
import Items from "./pages/manageItems/Items";
import Menubar from "./components/Menubar";
import { Toaster } from "react-hot-toast";
const App = () => {
  return (
      <div>
          <Menubar />
           <Toaster/>
          <Routes>
              <Route path="/dashboard" element={<Dashboard />}></Route>
              <Route path="/Category" element={<Category />}></Route>
              <Route path="/users" element={ <Users />}></Route>
              <Route path="/items" element={ <Items/>}></Route>
              <Route path ="/explore" element ={<Explore />}></Route>
              <Route path ="/dashboard" element ={<Dashboard/>}></Route>
              </Routes>
           
      
        
      </div>
  );
}
export default App;