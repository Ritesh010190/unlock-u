import React, { useState, Fragment } from 'react';
import { List, ListItem, Button, Typography, Collapse, ListItemText } from '@material-ui/core';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';

export default function OkrDetails(props) {
    const [checked, setChecked] = useState(false);
    const handleChange = (e) => {
		e.stopPropagation();
		setChecked((prev) => !prev);
    };
    
    return (
        <Fragment>
            <div className='okr-objective'>
                <Typography variant='body2' component='span'>{props.type === 2 ? 'Organizational' : 'Aspirational'}</Typography>
                <Typography>{props.okr.okrObjective}</Typography>
            </div>
            <div className='okr-keys'>
                <Fragment>
                    <Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onChange={handleChange}>
                        {`${props.okr.okrDetailsList.length} Keys Result(s)`} <FeedbackRightArrow />
                    </Button>
                    <Collapse in={checked}>
                        <List>
                            {props.okr.okrDetailsList.map((item) => (
                                <ListItem key={`krDesc${item.keyId}`}>
                                    <ListItemText primary={item.keyDesc} />
                                </ListItem>
                            ))}
                        </List>
                    </Collapse>
                </Fragment>
            </div>
        </Fragment>
    );
}
