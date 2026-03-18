import { Outlet,useLocation } from 'react-router-dom';
import './App.css'
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import "leaflet/dist/leaflet.css";


import 'bootstrap/dist/css/bootstrap.min.css';



const  App= ()=> {
  const location = useLocation();

let variant = "home" ;
if(location.pathname.startsWith("/search")){
  variant="search"
}
else if(location.pathname.startsWith("/room")){
  variant ="room";
}
 


  return (
    <>
    <Header  variant={variant} ></Header>
    <Outlet ></Outlet>
    <Footer></Footer>
    </>
    
  )
}

export default App
