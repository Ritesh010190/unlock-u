import React, { useState, useEffect, Fragment } from 'react';
import { Typography, FormControl, TextField, List, ListItem, ListItemText, Collapse, Button, ListItemAvatar, Avatar, Box, Input } from '@material-ui/core';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import LinearLoader from '../Common/Loader';
import { getTime, getUserName } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';

export default function ViewFeedback(props) {
    const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
    const { objective, type, id } = props;
    const feedbackOnTypeId = type === 'okr' ? 1 : 2;
    const { okrObjective, okrDetailsList } = objective || { okrObjective: '', okrDetailsList: [] };
    const [checked, setChecked] = useState(false);
    const [loader, setLoader] = useState(true);
    const [showCommentForm, setShowCommentForm] = useState(false);
    const [feedbackDetailId, setFeedbackDetailId] = useState(false);
    const [formData, setFormData] = useState({
        message:
            'I would really appreciate your feedback. Please take a few minutes to provide me your valuable feedback. Thank you very much!',
        submit: false,
    });

    const setMessageValue = (event) => {
        event.stopPropagation();
        setFormData({ ...formData, message: event.target.value });
    };
    const showForm = (e) => {
        e.stopPropagation();
        setShowCommentForm(true);
    };

    const submitComment = (e, type) => {
        e.preventDefault();
        setFormData({ ...formData, submit: true });
        if (type === 2) {
            setShowCommentForm(false);
            resetFormData();
        } else {
            if (formData.message !== '') {
                submitFeedbackComment();
            }
        }
    };

    const submitFeedbackComment = () => {
        const commentData = {
            comments: formData.message,
            feedbackDetailId: feedbackDetailId,
            parentCommentId: 0,
        };
        props.commentFeedback(commentData);
    };

    useEffect(() => {
        if (props.commentFeedback === 'success' || props.commentFeedback === 'error') {
            setLoader(false);
            //props.handleFeedbackClose(event);
        }
    }, [props]);

    const handleChange = (e) => {
        e.stopPropagation();
        setChecked((prev) => !prev);
    };

    useEffect(() => {
        let data = `${feedbackOnTypeId}/${id}`;
        props.fetchFeedback(data);
    }, []);

    useEffect(() => {
        if (props.fetchFeedbackSuccess) {
            setLoader(false);
        }
    }, [props]);

    const handleAnimation = (e, fdId) => {
        e.stopPropagation();
        setShowCommentForm(false);
        if (feedbackDetailId !== fdId || feedbackDetailId === 0) {
            setFeedbackDetailId(fdId);
            resetFormData();
        } else if (feedbackDetailId === fdId) {
            setFeedbackDetailId(0);
            resetFormData();
        }
    };
    const resetFormData = () => {
        setFormData({
            ...formData,
            message:
                'I would really appreciate your feedback. Please take a few minutes to provide me your valuable feedback. Thank you very much!',
            submit: false,
        });
    };
    return (
        <div className='feedback-action-area' id='custom-scroll'>
            <div className='feedback-head'>
                <Typography variant='h4'>Received/View Feedback</Typography>
            </div>

            {loader && <LinearLoader />}
            <div className='feedback-body'>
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

                <div className='feedback-comments-area'>
                    {props.fetchFeedbackResult.feedbackResponses && props.fetchFeedbackResult.feedbackResponses.length > 0 ? (
                        props.fetchFeedbackResult.feedbackResponses.map((feedback) => (
                            <div
                                className={
                                    feedbackDetailId === feedback.feedbackDetailId ? 'feedback-comments active' : 'feedback-comments'
                                }
                                key={`feedback${feedback.feedbackDetailId}`}
                                onClick={(e) => handleAnimation(e, feedback.feedbackDetailId)}
                            >
                                <div
                                    className={
                                        feedbackDetailId === feedback.feedbackDetailId
                                            ? 'comments-zoom-out animate animate-fadeOut'
                                            : 'comments-zoom-out animate animate-fadeIn'
                                    }
                                >
                                    <Box display='flex' justifyContent='space-between'>
                                        <Typography variant='body2'>
                                            Given By: {feedback.firstName} {feedback.lastName}
                                        </Typography>
                                        <Typography variant='body2'>{getTime(feedback.createdOn)}</Typography>
                                    </Box>
                                    <Typography>{feedback.feedbackDetail}</Typography>
                                </div>
                                <div
                                    className={
                                        feedbackDetailId === feedback.feedbackDetailId
                                            ? 'comments-zoom-in animate animate-fadeIn'
                                            : 'comments-zoom-in animate animate-fadeOut'
                                    }
                                >
                                    <List className='comments-list'>
                                        <ListItem alignItems='flex-start'>
                                            <ListItemAvatar>
                                                {feedback.imagePath ? (
                                                    <Avatar src={feedback.imagePath} />
                                                ) : (
                                                        <Avatar>{getUserName(feedback)}</Avatar>
                                                    )}
                                            </ListItemAvatar>
                                            <ListItemText
                                                primary={`${feedback.firstName} ${feedback.lastName}`}
                                                secondary={
                                                    <Fragment>
                                                        <Typography component='small' variant='body2'>
                                                            {getTime(feedback.createdOn)}
                                                        </Typography>
                                                        <Typography component='span'>{feedback.feedbackDetail}</Typography>
                                                    </Fragment>
                                                }
                                            />
                                        </ListItem>
                                        <List className='comments-sub-list'>
                                            {feedback.feedbackComments.map((comment) => (
                                                <ListItem alignItems='flex-start'>
                                                    <ListItemAvatar>
                                                        {comment.imagePath ? (
                                                            <Avatar src={comment.imagePath} />
                                                        ) : (
                                                                <Avatar>{getUserName(comment)}</Avatar>
                                                            )}
                                                    </ListItemAvatar>
                                                    <ListItemText
                                                        primary={`${comment.firstName} ${comment.lastName}`}
                                                        secondary={
                                                            <Fragment>
                                                                <Typography component='small' variant='body2'>
                                                                    {getTime(feedback.createdOn)}
                                                                </Typography>
                                                                <Typography component='span'>{comment.comment}</Typography>
                                                            </Fragment>
                                                        }
                                                    />
                                                </ListItem>
                                            ))}
                                            {showCommentForm ? (
                                                <form
                                                    className='feedback-form'
                                                    onSubmit={(e) => submitComment(e, 1)}
                                                    noValidate
                                                    autoComplete='off'
                                                >
                                                    <ListItem alignItems='flex-start'>
                                                        <ListItemAvatar>
                                                            {userDetail.imagePath ? (
                                                                <Avatar src={userDetail.imagePath} />
                                                            ) : (
                                                                    <Avatar>{getUserName(userDetail)}</Avatar>
                                                                )}
                                                        </ListItemAvatar>
                                                        <ListItemText
                                                            primary={`${userDetail.firstName} ${userDetail.lastName}`}
                                                            secondary={
                                                                <Fragment>
                                                                    <FormControl className='feedback-message' variant='outlined' style={{ width: '100%' }}>
                                                                        <TextField
                                                                            placeholder="Type your message here"
                                                                            inputProps={{ 'aria-label': 'feedback comments' }}
                                                                            error={formData.submit && formData.message === ''} helperText={formData.submit && formData.message === '' ? 'Please enter valid message' : ''} />
                                                                    </FormControl>
                                                                </Fragment>
                                                            }
                                                        />
                                                    </ListItem>
                                                    <div className='feedback-form-action'>
                                                        <Button className='submitBtn btn1' type='submit' color='primary'>
                                                            Send
														</Button>
                                                        <Button className='cancel-btn btn2' onClick={(e) => submitComment(e, 2)} color='primary'>
                                                            Cancel
														</Button>
                                                    </div>
                                                </form>
                                            ) : (
                                                    <div className='feedback-form-action'>
                                                        <Button className='submitBtn btn1' onClick={(e) => showForm(e)}>
                                                            Reply
													</Button>
                                                        <Button
                                                            className='request-btn btn4'
                                                            color='primary'
                                                            onClick={(e) => props.handleRequestOnToOne(e, feedback.feedbackDetail)}
                                                        >
                                                            Request 1:1
													</Button>
                                                    </div>
                                                )}
                                        </List>
                                    </List>
                                </div>
                            </div>
                        ))
                    ) : (
                            <Typography>NO Feedback Available</Typography>
                        )}
                </div>
            </div>
        </div>
    );
}
