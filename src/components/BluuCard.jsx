import {Card, CardMedia, CardContent, CardActions, CardActionArea, Typography, Button } from "@mui/material";

export default function BluuCard() {
    return (
        <Card
            sx={{ 
                transition: "0.2s",
                "&:hover":{
                    transform: "scale(1.05)",
                },
            }}
        >
            
            <CardActionArea>
                <CardMedia component="img" image="https:via.placeholder.com/1000*200"
                    height="200"
                    alt="desc"
                />
                <CardContent>
                    <Typography
                        component="p"
                        variant="body2"
                    >
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                        Voluptates quam voluptas fugit qui quas ab ipsam non accusantium 
                        obcaecati consequatur possimus, accusamus quo, in amet et ipsum.
                    </Typography>
                </CardContent>
            </CardActionArea>
            
            <CardActions>
                <Button variant="contained">Add</Button>
                <Button color="error">Remove</Button>
            </CardActions>
        </Card>
    )
}