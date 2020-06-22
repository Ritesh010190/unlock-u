import React, { useState, useEffect, Fragment } from 'react';
import { Typography, List, ListItem, ListItemText, Collapse, Button, ListItemAvatar, Avatar, Box } from '@material-ui/core';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import LinearLoader from '../Common/Loader';

export default function ViewFeedback(props) {

    const { objective, type, id } = props;
    const feedbackOnTypeId = type === 'okr' ? 1 : 2;

    const { okrObjective, okrDetailsList } = objective || { okrObjective: '', okrDetailsList: [] };
    const [checked, setChecked] = useState(false);
    const [loader, setLoader] = useState(true);

    const handleChange = (e) => {
        e.stopPropagation();
        setChecked((prev) => !prev);
    };

    useEffect(() => {
        let data = `${feedbackOnTypeId}/${id}`;
        props.fetchFeedback(data)
    }, []);

    useEffect(() => {
        if (props.fetchFeedbackSuccess) {
            console.log(props.fetchFeedbackSuccess, props.fetchFeedbackResult);
            setLoader(false);
        }
    }, [props]);

    return (
        <div className="feedback-action-area">
            <div className="feedback-head">
                <Typography variant="h4">Received/View Feedback</Typography>
            </div>

            {loader && <LinearLoader />}
            <div className="feedback-body">
                <div className='feedback-objective'>
                    <Typography variant='body2' component='span'>
                        {objective.type === 2 ? 'Organizational' : 'Aspirational'}
                    </Typography>
                    <Typography variant={type === 'okr' ? 'h4' : ''}>{okrObjective}</Typography>
                </div>
                <div className='feedback-keys-list'>
                    {type === 'okr' ? (
                        <Fragment>
                            <Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>
                                {`${okrDetailsList.length} Keys Result(s)`} <FeedbackRightArrow />
                            </Button>
                            <Collapse in={checked}>
                                <List>
                                    {okrDetailsList.map((item) => (
                                        <ListItem>
                                            <ListItemText primary={item.keyDesc} />
                                        </ListItem>
                                    ))}
                                </List>
                            </Collapse>
                        </Fragment>
                    ) : (
                            <List>
                                <ListItem>
                                    <ListItemText primary={okrDetailsList.find((item) => item.keyId === id).keyDesc} />
                                </ListItem>
                            </List>
                        )}
                </div>
                <div className="feedback-comments-area">
                    <div className="feedback-comments">
                        <div className="comments-zoom-out">
                            <Box display="flex" justifyContent="space-between">
                                <Typography variant="body2">Given By: Papa Schango</Typography>
                                <Typography variant="body2">June 1</Typography>
                            </Box>
                            <Typography>At vero eos et accusamus et iusto odio voluptatum deleniti atque. Nam libero tempore, cum soluta nobis est eligendi...</Typography>
                        </div>
                        <div className="comments-zoom-in">
                            <List className="comments-list">
                                <ListItem alignItems="flex-start">
                                    <ListItemAvatar>
                                        <Avatar />
                                    </ListItemAvatar>
                                    <ListItemText
                                        primary="Papa Schango"
                                        secondary={
                                            <Fragment>
                                                <Typography
                                                    component="small"
                                                    variant="body2"
                                                >
                                                    June 1
                                                </Typography>
                                                <Typography component="span">{" At vero eos et accusamus et iusto odio voluptatum deleniti atque. Nam libero tempore, cum soluta nobis est eligendi vero eos et accusamus et iusto odio voluptatum deleniti atque. Nam libero tempore, cum soluta nobis est eligendi"}</Typography>
                                            </Fragment>
                                        }
                                    />
                                </ListItem>
                                <List className="comments-sub-list">
                                    <ListItem>
                                        <ListItemAvatar>
                                            <Avatar />
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary="Brunch this weekend?"
                                            secondary={
                                                <Fragment>
                                                    <Typography
                                                        component="small"
                                                        variant="body2"
                                                    >
                                                        June 1
                                                    </Typography>
                                                    <Typography component="span">
                                                        {"I'll be in your neighborhood doing errands this…"}
                                                    </Typography>
                                                </Fragment>
                                            }
                                        />
                                    </ListItem>
                                    <ListItem>
                                        <ListItemAvatar>
                                            <Avatar />
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary="Brunch this weekend?"
                                            secondary={
                                                <Fragment>
                                                    <Typography
                                                        component="small"
                                                        variant="body2"
                                                    >
                                                        June 1
                                                    </Typography>
                                                    <Typography component="span">
                                                        {"I'll be in your neighborhood doing errands this…"}
                                                    </Typography>
                                                </Fragment>
                                            }
                                        />
                                    </ListItem>
                                </List>
                            </List>
                            <div className="feedback-form-action">
                                <Button className='submitBtn btn1'>
                                    Send
							    </Button>
                                <Button className='cancel-btn btn2'>
                                    Cancel
							    </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
} 