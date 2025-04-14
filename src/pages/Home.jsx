import {Button, Container, Typography, Box, Grid} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import Product from '../components/Product';
import Product2 from '../components/Product2';
import BluuCard from '../components/BluuCard';
import {Alert} from '@mui/material';

export default function Home() {
    return (
        <>
            <h1>App</h1>
            <Alert>
                Exit
            </Alert>
            <Box sx={{
            border:2, 
            p:2,
            borderColor:'yellow',
            bgcolor: 'black',
            color:'white'
            }}>Caja box</Box>
            <Typography 
                variant='h1'
                component='h2'
            >
            Titulo 1
            </Typography>

            <Grid container spacing={2}>
            <Grid 
                item 
                xs={12}
                sm={6}
                md={6}
            >
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                Laborum dolores quia et facilis, sapiente omnis illum expedita 
                quas voluptas odio eveniet iste vero voluptatem perferendis velit minus 
                necessitatibus tempora. Eveniet.
                </p>
            </Grid>
            <Grid 
                item 
                xs={12}
                sm={6}
                md={6}
            >
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                Laborum dolores quia et facilis, sapiente omnis illum expedita 
                quas voluptas odio eveniet iste vero voluptatem perferendis velit minus 
                necessitatibus tempora. Eveniet.
                </p>
            </Grid>
            <Grid 
                item 
                xs={12}
            >
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                Laborum dolores quia et facilis, sapiente omnis illum expedita 
                quas voluptas odio eveniet iste vero voluptatem perferendis velit minus 
                necessitatibus tempora. Eveniet.
                </p>
            </Grid>
            </Grid>
            
            <Typography 
                variant='h1'
                component='span'
            >
            Titulo 2
            </Typography>
            <Typography 
                variant='body1'
                textAlign='center'
                mt={25}
                color='primary'
            >
                Titulo 3
            </Typography>
            <Button 
            variant='contained'
            color='success'
            startIcon={<SaveIcon/>}
            >
                Guardar
            </Button>
            <Button 
            variant='contained'
            color='error'
            endIcon={<CancelIcon/>}
            >
                Cancelar
            </Button>

            <Product
            name="Cool Sneakers"
            description="High-quality sneakers for daily wear."
            price="79.99"
            imageUrl="https://example.com/sneakers.jpg"
            />

            <Product2/>

            <BluuCard/> 
        </>
    );
}