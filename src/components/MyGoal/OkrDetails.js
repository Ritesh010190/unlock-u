import React, { useState, Fragment } from 'react';
import { List, ListItem, Button, Typography, Collapse, ListItemText } from '@material-ui/core';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';

export default function OkrDetails() {
    const [checked, setChecked] = useState(false);
    const handleChange = () => {
        alert('Hi');
        setChecked((prev) => !prev);
    };
    return (
        <Fragment>
            <div className='okr-objective'>
                <Typography variant='body2' component='span'>{'Organizational'}</Typography>
                <Typography>{'UnlockOKR: Release service management or customer success program.'}</Typography>
            </div>
            <div className='okr-keys'>
                <Fragment>
                    <Button variant='contained' className={'btn3 btn-collapsed'} onChange={handleChange}>
                        {`3 Keys Result(s)`} <FeedbackRightArrow />
                    </Button>
                    <Collapse in={checked}>
                        <List>
                            <ListItem>
                                <ListItemText className='active-key' primary={'KR 1'} />
                            </ListItem>
                            <ListItem>
                                <ListItemText className='active-key' primary={'KR 2'} />
                            </ListItem>
                            <ListItem>
                                <ListItemText className='active-key' primary={'KR 3'} />
                            </ListItem>
                        </List>
                    </Collapse>
                </Fragment>
            </div>
        </Fragment>
    );
}
