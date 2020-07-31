import React from 'react'
import { Card, CardHeader, Avatar, IconButton, CardMedia, CardContent, Typography, Button, Popper, Grow, Paper, ClickAwayListener, MenuItem, MenuList, Menu } from '@material-ui/core';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import UserImg from '../../images/user-img.png';
import { CurveLine1 } from '../../config/svg/CurveLine';

export default function OkrObjective() {

    const [open, setOpen] = React.useState(false);
    const anchorRef = React.useRef(null);

    const handleToggle = () => {
        setOpen((prevOpen) => !prevOpen);
    };

    const handleClose = (event) => {
        if (anchorRef.current && anchorRef.current.contains(event.target)) {
        return;
        }

        setOpen(false);
    };

    return (
        <div className='objective-info' id="custom-scroll">
            <div className='objective-info-inner'>
                <Card className='objective-info-inner-card'>
                    <CardHeader
                        action={
                            <IconButton aria-label="settings" className='more-action-btn'>
                                <MoreVertIcon />
                            </IconButton>
                        }
                    />
                    <CardContent className='card-content'>
                        <IconButton aria-label="settings" className='more-action-btn'>
                            <MoreVertIcon />
                        </IconButton>
                        <Avatar aria-label="recipe" className='user-img' >
                            <img src={UserImg} alt="user-image" />
                        </Avatar>
                        <div className='user-detail'>
                            <Typography variant='h3'>Scott Margason</Typography>
                            <Typography variant='body'>Designation</Typography>
                            <Typography variant='body'>Department Name</Typography>
                        </div>
                        <Button className='result-btn' > 1 Objectives, 2 Key Results </Button>
                    </CardContent>
                </Card>
                <Card className='objective-info-inner-card'>
                    <CardHeader
                        action={
                            <IconButton aria-label="settings" className='more-action-btn'>
                                <MoreVertIcon />
                            </IconButton>
                        }
                    />
                    <CardContent className='card-content'>

                        <Avatar aria-label="recipe" className='user-img' >
                            <img src={UserImg} alt="user-image" />
                        </Avatar>
                        <div className='user-detail'>
                            <Typography variant='h3'>Scott Margason</Typography>
                            <Typography variant='body'>Designation</Typography>
                            <Typography variant='body'>Department Name</Typography>
                        </div>
                        <Button className='result-btn' > 1 Objectives, 2 Key Results </Button>
                    </CardContent>
                </Card>
                <Card className='objective-info-inner-card'>
                    <CardHeader
                        action={
                            <IconButton aria-label="settings" className='more-action-btn'>
                                <MoreVertIcon />
                            </IconButton>
                        }
                    />
                    <CardContent className='card-content'>

                        <Avatar aria-label="recipe" className='user-img' >
                            <img src={UserImg} alt="user-image" />
                        </Avatar>
                        <div className='user-detail'>
                            <Typography variant='h3'>Scott Margason</Typography>
                            <Typography variant='body'>Designation</Typography>
                            <Typography variant='body'>Department Name</Typography>
                        </div>
                        <Button className='result-btn' > 1 Objectives, 2 Key Results </Button>
                    </CardContent>
                </Card>
            </div>
            {/* <CurveLine1 /> */}
            <img src={UserImg} className='people-user-img' alt='user-img' />


            <div className='objective-info-inner scrollbar inner-objectives'>

                <Card className='objective-info-inner-card'>
                    <CardHeader
                        action={
                            <IconButton aria-label="settings" className='more-action-btn' ref={anchorRef}
                            aria-controls={open ? 'menu-list-grow' : undefined} aria-haspopup="true"
                            onClick={handleToggle}>
                                <MoreVertIcon />
                            </IconButton>
                        }
                    />
                    <CardContent className='card-content'>
                        <Popper className='objective-popper' open={open} anchorEl={anchorRef.current} role={undefined} transition disablePortal>
                            {({ TransitionProps, placement }) => (
                                <Grow
                                {...TransitionProps}
                                style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
                                >
                                <Paper>
                                    <ClickAwayListener onClickAway={handleClose}>
                                    <MenuList autoFocusItem={open} id="menu-list-grow" >
                                        <MenuItem onClick={handleClose}>View Objective(s)</MenuItem>
                                        <MenuItem onClick={handleClose}>Request 1:1</MenuItem>
                                    </MenuList>
                                    </ClickAwayListener>
                                </Paper>
                                </Grow>
                            )}
                        </Popper>
                        <Avatar aria-label="recipe" className='user-img' >
                            <img src={UserImg} alt="user-image" />
                        </Avatar>
                        <div className='user-detail'>
                            <Typography variant='h3'>Scott Margason</Typography>
                            <Typography variant='body'>Designation</Typography>
                            <Typography variant='body'>Department Name</Typography>
                        </div>
                        <Button className='result-btn' > 1 Objectives, 2 Key Results </Button>
                    </CardContent>
                </Card>
                <Card className='objective-info-inner-card'>
                    <CardHeader
                        action={
                            <IconButton aria-label="settings" className='more-action-btn'>
                                <MoreVertIcon />
                            </IconButton>
                        }
                    />
                    <CardContent className='card-content'>

                        <Avatar aria-label="recipe" className='user-img' >
                            <img src={UserImg} alt="user-image" />
                        </Avatar>
                        <div className='user-detail'>
                            <Typography variant='h3'>Scott Margason</Typography>
                            <Typography variant='body'>Designation</Typography>
                            <Typography variant='body'>Department Name</Typography>
                        </div>
                        <Button className='result-btn' > 1 Objectives, 2 Key Results </Button>
                    </CardContent>
                </Card>
                <Card className='objective-info-inner-card'>
                    <CardHeader
                        action={
                            <IconButton aria-label="settings" className='more-action-btn'>
                                <MoreVertIcon />
                            </IconButton>
                        }
                    />
                    <CardContent className='card-content'>

                        <Avatar aria-label="recipe" className='user-img' >
                            <img src={UserImg} alt="user-image" />
                        </Avatar>
                        <div className='user-detail'>
                            <Typography variant='h3'>Scott Margason</Typography>
                            <Typography variant='body'>Designation</Typography>
                            <Typography variant='body'>Department Name</Typography>
                        </div>
                        <Button className='result-btn' > 1 Objectives, 2 Key Results </Button>
                    </CardContent>
                </Card>
                <Card className='objective-info-inner-card'>
                    <CardHeader
                        action={
                            <IconButton aria-label="settings" className='more-action-btn'>
                                <MoreVertIcon />
                            </IconButton>
                        }
                    />
                    <CardContent className='card-content'>

                        <Avatar aria-label="recipe" className='user-img' >
                            <img src={UserImg} alt="user-image" />
                        </Avatar>
                        <div className='user-detail'>
                            <Typography variant='h3'>Scott Margason</Typography>
                            <Typography variant='body'>Designation</Typography>
                            <Typography variant='body'>Department Name</Typography>
                        </div>
                        <Button className='result-btn' > 1 Objectives, 2 Key Results </Button>
                    </CardContent>
                </Card>
            </div>


        </div>
    )
}

