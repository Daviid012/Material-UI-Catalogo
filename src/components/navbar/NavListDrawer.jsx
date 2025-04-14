
import { Box, List, ListItem, ListItemIcon, ListItemText, ListItemButton } from "@mui/material";

export default function NavListDrawer({navArrayLinks, NavLink, setOpen}) {
    return (
            <Box
            sx={{width:250}}>
                <nav>
                    <List>
                        {
                            navArrayLinks.map((item) =>(
                                <ListItem 
                                    disablePadding 
                                    key={item.title}
                                >
                                    <ListItemButton
                                        component={NavLink}
                                        to={item.path}
                                        onClick={() => setOpen(false)}
                                    >
                                        <ListItemIcon>{item.icon}</ListItemIcon>
                                        <ListItemText primary={item.title}/>      
                                    </ListItemButton>
                                </ListItem>
                            ))
                        }                  
                    </List>              
                </nav>
             </Box>
    );
}