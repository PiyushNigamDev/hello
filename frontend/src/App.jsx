import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import VNEXMart from '../pages/VNEXMart';
import VNEXHerbal from '../pages/VNEXHerbal';
import VNEXHoliday from '../pages/VNEXHoliday';
import VNEXBandhan from '../pages/VNEXBandhan';
import BEMABazaar from '../pages/BEMABazaar.jsx';
import ContactUs from '../pages/Contactus.jsx';
import Shop from '../pages/Shop.jsx';
import Dashboard from '../Admin/Dashboard.jsx';
import AdminLogin from '../Employee Dashboard/Login.jsx';
import EmployeeRegistrationDashboard from '../Employee Dashboard/Dashboard.jsx';
import AssociateLogin from '../ShopUser/shopUserLogin.jsx';
import AssociateDashboard from '../ShopUser/AssociateDashboard.jsx';
import EmployeeRegistration from '../Employee Dashboard/Dashboard.jsx';
import EmployeeRegister from '../Dashboard/RegistDashboard.jsx';
import ULogin from '../Dashboard/ULogin.jsx';
import RoleDashboard from '../Dashboard/RoleDashboard.jsx';
import ProtectedRoute from '../Dashboard/ProtectedRoute.jsx';
import ManagerDashboard from '../Dashboard/ManagerDasboard.jsx';
import StaffDashboard from '../Dashboard/StaffDashboard.jsx';
import { ShopCategoryPage } from '../pages/shopping.jsx';
import ShopProductPage from '../pages/shopProductPage.jsx';
import UserLogin from '../ShopUser/shopUserLogin.jsx';
import { CatalogProvider } from "./catalogContext.jsx";
export default function App() {
  return (
    <CatalogProvider>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/VNEXMart" element={<VNEXMart />} />
      <Route path="/VNEXHerbal" element={<VNEXHerbal/>} />
      <Route path='/VNEXHoliday' element={<VNEXHoliday/>} />
      <Route path='/VNEXBandhan' element={<VNEXBandhan/>}/>
      <Route path='/BEMABazaar' element={<BEMABazaar/>} />
      <Route path='/Contactus' element={<ContactUs/>} />
      <Route path='/shop' element={<Shop/>} />
      <Route path='/shop/category/:categoryId' element={<ShopCategoryPage />} />
{/* <Route path='/event' element={<Event/>}   /> */}


      <Route path='/dashboard' element={<Dashboard/>}/>


      <Route path='/admin/login' element={<ULogin/>}/>
      <Route path='/employee/dashboard' element={<EmployeeRegistrationDashboard/>}/>
      <Route path='/admin/dashboard' element={<ProtectedRoute allowed={[1]}><EmployeeRegister/></ProtectedRoute>} />
      <Route path='/manager/dashboard' element={<ProtectedRoute allowed={[3]}><ManagerDashboard /></ProtectedRoute>} />
      <Route path='/staff/dashboard' element={<ProtectedRoute allowed={[4]}><StaffDashboard/></ProtectedRoute>} />

      <Route path='/user/login' element={<UserLogin/>} />
      <Route path='/associate/dashboard' element={<AssociateDashboard/>} />   



<Route
  path="/shop/product/:productId"
  element={<ShopProductPage />}
/>


      {/* <Route path='/registeration' element={<EmployeeRegister/>}/> */}

      {/* <Route path='/Ulogin' element={<ULogin/>} /> */}

      {/* <Route path='/man/dashboard' element= {<ProtectedRoute allowed={[3]}><ManagerDashboard /></ProtectedRoute>} /> */}

      {/* <Route path='/shop' element={<ShopPage/>}/> */}
      {/* <Route path='/product/:id' element={<ProductPage/>}/> */}
    </Routes>
    </CatalogProvider>
  );
}

