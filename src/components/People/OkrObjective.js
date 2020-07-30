import React from 'react'
import { Card, CardHeader, Avatar, IconButton, CardMedia, CardContent, Typography } from '@material-ui/core';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import UserImg from '../../images/user-img.png';

export default function OkrObjective() {
    return (
        <div className='objective-info'>
            <Card className='objective-info-card'>
                <CardHeader
                    action={
                    <IconButton aria-label="settings" className='more-action-btn'>
                        <MoreVertIcon />
                    </IconButton>
                    }
                />
                <CardContent>
                    
                    <Avatar aria-label="recipe" className='user-img' >
                        <img src={UserImg} alt="user-image" />
                    </Avatar>
                    <div className='user-detail'>
                        <Typography variant='h3'>Scott Margason</Typography>
                        <Typography variant='body'>Designation</Typography>
                        <Typography variant='body'>Department Name</Typography>
                    </div>
                    <Typography variant="body2" color="textSecondary" component="p">
                    This impressive paella is a perfect party dish and a fun meal to cook together with your
                    guests. Add 1 cup of frozen peas along with the mussels, if you like.
                    </Typography>
                </CardContent>
            </Card>
        </div>
    )
}

