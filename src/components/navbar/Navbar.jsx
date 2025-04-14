import { useState } from "react";
import NavListDrawer from "./NavListDrawer";
import {AppBar, Button, Drawer, Toolbar, IconButton, Typography} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import {Box} from '@mui/system';

import {NavLink} from 'react-router-dom';  //evitar recargar todo

export default function Navbar({navArrayLinks}) {
    const [open, setOpen] = useState(false)
    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <IconButton
                        color="inherit"
                        size="large"
                        onClick={() => setOpen(true)}
                    >
                        <MenuIcon/>
                    </IconButton>
                    <Typography 
                        variant="h6"
                        sx={{flexGrow:1}}
                    >
                        News
                    </Typography>
                    <Box sx={{display:{ xs:"none", sm:"block" }}}>          
                        {navArrayLinks.map(item => (
                                <Button 
                                    color="inherit" 
                                    key={item.title}
                                    component={NavLink}
                                    to={item.path}
                                >
                                    {item.title}
                                </Button>
                            ))
                        }
                    </Box>
                </Toolbar>
            </AppBar>
            {/* <Button
                variant='contained'
                onClick={() => setOpen(true)}
            >
                Open Drawer
            </Button> */}
            <Drawer
                open={open}
                anchor="left"
                onClose={() => setOpen(false)}
            >
                <NavListDrawer 
                    navArrayLinks={navArrayLinks} 
                    NavLink={NavLink}
                    setOpen={setOpen}
                />
            </Drawer>      
        </>
    );
}