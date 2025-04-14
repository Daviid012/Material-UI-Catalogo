import Products from '../components/Products';
import {Button, Container, Typography, Box, Grid} from '@mui/material';


export default function Sales() {
    return (
        <>
            <Typography 
                    variant='h1'
                    component='h2'
                >
                Joyeria
                </Typography>

                <Grid 
                    item 
                    xs={12}
                    sm={6}
                    md={6}
                >
                    <p>En este espacio descubrirá una amplia gama de joyas y relojes 
                        clásicos y novedosos a excelentes precios. Con nosotros encontrará 
                        el regalo perfecto para cualquier ocasión, desde un regalo para 
                        esa persona especial, o simplemente el mejor accesorio para 
                        lucir increíble.
                        ¡Hay una pieza perfecta esperándolo!
                    </p>
                </Grid>
            <Products/>
        </>
    );
}
//Ctrl + D: seleccionar todos los nombres 