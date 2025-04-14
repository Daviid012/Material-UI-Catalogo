import {Button, Container, Typography, Box, Grid} from '@mui/material';
import Navbar from './components/navbar/Navbar';

import MenuIcon from "@mui/icons-material/Menu";
import InboxIcon from "@mui/icons-material/Inbox";
import DraftsIcon from '@mui/icons-material/Drafts';

import {Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Sales from "./pages/Sales";



const navArrayLinks=[
  {
      title: "Home", 
      path: "/",
      icon: <InboxIcon/>
  },
  {
      title: "Login", path: "/login", icon: <DraftsIcon/>
  },
  {
      title: "Register", path: "/register", icon: <MenuIcon/>
  },
  {
      title: "Sales", path: "/sales", icon: <MenuIcon/>
  },

]

export default function App() { 
  return (
    <>
      <Navbar navArrayLinks={navArrayLinks}/>
      <Container sx={{border:3, boxShadow:3, pb:2}}>
        <Routes>
          <Route 
            path="/" 
            element={<Home/>} 
          />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/sales" element={<Sales/>} />
        </Routes> 

      </Container>
    </>
  );
  } //ednf