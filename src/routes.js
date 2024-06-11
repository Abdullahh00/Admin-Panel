/*!

=========================================================
* Light Bootstrap Dashboard React - v2.0.1
=========================================================

* Product Page: https://www.creative-tim.com/product/light-bootstrap-dashboard-react
* Copyright 2022 Creative Tim (https://www.creative-tim.com)
* Licensed under MIT (https://github.com/creativetimofficial/light-bootstrap-dashboard-react/blob/master/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
import Dashboard from "views/Dashboard.js";
import UserProfile from "views/UserProfile.js";
import TableList from "views/TableList.js";
import Typography from "views/Typography.js";
import Icons from "views/Icons.js";
import Maps from "views/Maps.js";
import Notifications from "views/Notifications.js";
import Upgrade from "views/Upgrade.js";
import CreateUser from "views/Createuser";
import VendorList from "views/vendorlist";
import Login from "layouts/Login";
import CreateItem from "views/Createitem";
import EditItem from "views/Edititem";
import Productlist from "views/Productlist";
import Bookinglist from "views/BookingList";
import EditProduct from "views/Editproduct";
import CreateProduct from "views/Createproduct";
import EditBooking from "views/Editbooking";
import CreateVendor from "views/Createvendor";
import EditVendor from "views/Editvendor";

const dashboardRoutes = [
  // {
  //   path: "/",
  //   name: "",
  //   icon: "nc-icon nc-bell-33",
  //   component: Login,
  // },
  // {

  //   upgrade: true,
  //   path: "/upgrade",
  //   name: "Upgrade to PRO",
  //   icon: "nc-icon nc-alien-33",
  //   component: Upgrade,
  //   layout: "/admin"
  // },
  {
    path: "/dashboard",
    name: "Dashboard",
    icon: "nc-icon nc-chart-pie-35",
    component: Dashboard,
    layout: "/admin"
  },
  {
    path: "/Bookings",
    name: "Bookings",
    icon: "nc-icon nc-chart-pie-35",
    component: Bookinglist,
    layout: "/admin"
  },
  {
    path: "/user",
    name: "User Profile",
    icon: "nc-icon nc-circle-09",
    component: UserProfile,
    layout: "/admin"
  },
  {
    path: "/products",
    name: "Product List",
    icon: "nc-icon nc-circle-09",
    component: Productlist,
    layout: "/admin"
  },
  {
    path: "/table",
    name: "Users List",
    icon: "nc-icon nc-notes",
    component: TableList,
    layout: "/admin"
  },
  {
    path: "/typography",
    name: "Services",
    icon: "nc-icon nc-paper-2",
    component: Typography,
    layout: "/admin"
  },
  {
    path: "/icons",
    name: "Icons",
    icon: "nc-icon nc-atom",
    component: Icons,
    layout: "/admin"
  },
  {
    path: "/maps",
    name: "Maps",
    icon: "nc-icon nc-pin-3",
    component: Maps,
    layout: "/admin"
  },
  {
    path: "/notifications",
    name: "Notifications",
    icon: "nc-icon nc-bell-55",
    component: Notifications,
    layout: "/admin"
  },
  {
    path: "/createuser",
   
    component: CreateUser,
    layout: "/admin"
  },
  {
    path: "/vendorlist",
    component: VendorList,
    layout: "/admin"
  },
  {
    path: "/createitem",
    component: CreateItem,
    layout: "/admin"
  },
  {
    path: "/edititem",
    component: EditItem,
    layout: "/admin"
  },
  {
    path: "/createproduct",
    component: CreateProduct,
    layout: "/admin"
  },
  {
    path: "/editproduct",
    component: EditProduct,
    layout: "/admin"
  },
  {
    path: "/editbooking",
    component: EditBooking,
    layout: "/admin"
  },
  {
    path: "/createvendor",
    component: CreateVendor,
    layout: "/admin"
  },
  {
    path: "/editvendor",
    component: EditVendor,
    layout: "/admin"
  },
 
];

export default dashboardRoutes;
