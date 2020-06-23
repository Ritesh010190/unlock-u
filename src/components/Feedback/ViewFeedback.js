import React, { useState, useEffect, Fragment } from 'react';
import { Typography, List, ListItem, ListItemText, Collapse, Button, ListItemAvatar, Avatar, Box } from '@material-ui/core';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import LinearLoader from '../Common/Loader';
import { getTime, getUserName } from '../../config/utils';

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
            console.log(props.fetchFeedbackResult.feedbackResponses);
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
                                        <ListItem key={`krDesc${item.keyId}`}>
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

                    {props.fetchFeedbackResult.feedbackResponses && props.fetchFeedbackResult.feedbackResponses.length > 0 ? (
                        props.fetchFeedbackResult.feedbackResponses.map((feedback) => (
                            <div className="feedback-comments" key={`feedback${feedback.feedbackDetailId}`}>
                                <div className="comments-zoom-out">
                                    <Box display="flex" justifyContent="space-between">
                                        <Typography variant="body2">Given By: {feedback.firstName} {feedback.lastName}</Typography>
                                        <Typography variant="body2">{getTime(feedback.createdOn)}</Typography>
                                    </Box>
                                    <Typography>{feedback.feedbackDetail}</Typography>
                                </div>
                                <div className="comments-zoom-in">
                                    <List className="comments-list">
                                        <ListItem alignItems="flex-start">
                                            <ListItemAvatar>
                                                {feedback.imagePath ? <Avatar src={feedback.imagePath} /> : <Avatar>{getUserName(feedback)}</Avatar>}
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={`${feedback.firstName} ${feedback.lastName}`}
                                                secondary={
                                                    <Fragment>
                                                        <Typography
                                                            component="small"
                                                            variant="body2"
                                                        >
                                                            {getTime(feedback.createdOn)}
                                                        </Typography>
                                                        <Typography component="span">{feedback.feedbackDetail}</Typography>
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
                                        <Button className='submitBtn btn1' color='primary'>
                                            Send
										</Button>
                                        <Button className='cancel-btn btn2' color='primary'>
                                            Cancel
										</Button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                            <Typography>No feedback available {props.fetchFeedbackSuccess}</Typography>
                        )}
                </div>

            </div>
        </div>
    );
} 