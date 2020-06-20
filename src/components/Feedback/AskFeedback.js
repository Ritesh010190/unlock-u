import React from 'react';
import { Typography, List, ListItem, ListItemText } from '@material-ui/core';

export default function AskFeedback() {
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
                    <List>
                        <ListItem>
                            <ListItemText primary="Single-line item Single-line item" />
                            <ListItemText primary="Single-line item Single-line item Single-line item" />
                            <ListItemText primary="Single-line item Single-line item" />
                            <ListItemText primary="Single-line item Single-line item Single-line item Single-line item" />
                            <ListItemText primary="Single-line item" />
                        </ListItem>
                    </List>
                </div>
            </div>
        </div>
    );
}