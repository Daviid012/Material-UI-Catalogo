import styled from '@emotion/styled';
import { Paper, Typography, Button } from "@mui/material";
import { Box } from "@mui/system";


export default function Product2() {

    const Img = styled("img")({
        width: 200,
        height: "100%",
        objectFit: "cover",
        objectPosition: "center"
    })
    
    return ( 
        <Paper
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                overflow: "hidden",
                mt: 5,
            }}
        >
            <Img src="https:via.placeholder.com/200" 
                alt="Imagen con Styled"
            />
            <Box sx={{flexGrow: 1, display:"grid", gap: 4}}>
                <Typography variant='h4'> Joyeria </Typography>
                <Typography variant='body1'> ¡Hay una pieza perfecta esperándolo! </Typography>
                <Button variant="contained"> Ver Catalogo </Button>
            </Box>
            <Box 
                sx={{mr:2}}
                component="p"
                >
                $19.99
            </Box>
        </Paper>
    );
}