import React, { useState } from 'react';
import { Typography, List, ListItem, ListItemText, FormControl, InputLabel, TextField, Collapse, Button } from '@material-ui/core';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';

export default function AskFeedback() {
    const [checked, setChecked] = useState(false);

    const handleChange = (e) => {
        e.stopPropagation();
        setChecked((prev) => !prev);
    };
    return (
        <div className="feedback-action-area">
            <div className="feedback-head">
                <Typography variant="h4">Ask feedback</Typography>
            </div>
            <div className="feedback-body">
                <div className="feedback-objective">
                    <Typography variant="body2" component="span">Organizational</Typography>
                    <Typography variant="h4">UnlockOKR: Every organization has its own process and criteria on evaluating OKRs and you will definitely need to spend some time with your manager.</Typography>
                </div>
                <div className="feedback-keys-list">
                    <Button variant="contained" className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>3 Keys Result(s) <FeedbackRightArrow /></Button>
                    <Collapse in={checked}>
                        <List>
                            <ListItem>
                                <ListItemText primary="ISRs generating 6 QALs a month" />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="Cras luctus libero quis enim venenatis, in commodo sem iaculis aecenas eleme ntum sapien in leo accumsan tempor." />
                            </ListItem>
                            <ListItem>
                                <ListItemText primary="Vivamus sit amet dolor vitae quam interdum ultrices, integer et augue ac an te suscipit consec tetu enean nec erat ultrices, auctor eros volutpat, placerqu." />
                            </ListItem>
                        </List>
                    </Collapse>
                </div>
                <form className="feedback-form" noValidate autoComplete="off">
                    <FormControl className="short-desc" variant="outlined" style={{ width: '100%' }} >
                        <InputLabel shrink for="ask-feedback-from">Who are you asking feedback from?</InputLabel>
                        <TextField id="ask-feedback-from" placeholder="Search Employee(s)" className="" />
                    </FormControl>
                </form>
            </div>
        </div>
    );
}
