import React from 'react';
import { Typography } from '@material-ui/core';

export default function GiveFeedback() {
    return (
        <div className="feedback-action-area">
            <div className="feedback-head"><Typography variant="h4">Ask feedback</Typography></div>
            <div className="feedback-action-form"></div>
        </div>
    );
}