import React, { Fragment, useState } from 'react';
import { List, ListItem, ListItemText, Button, Collapse, Link } from '@material-ui/core';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';

export default function KeyList(props) {
    const [checked, setChecked] = useState(false);
    const handleChange = (e) => {
        e.stopPropagation();
        setChecked((prev) => !prev);
    };

    return (
        <div className='okr-keys'>
            <Fragment>
                <Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>
                    {`3 Keys Result(s)`} <FeedbackRightArrow />
                </Button>
                <Collapse in={checked}>
                    <List>
                        <ListItem>
                            <ListItemText primary={'Lorem ipsum dolor sit amet'} />
                        </ListItem>
                        <ListItem>
                            <ListItemText primary={'Lorem ipsum dolor sit amet'} />
                        </ListItem>
                        <ListItem>
                            <ListItemText primary={'Lorem ipsum dolor sit amet'} />
                        </ListItem>
                        <ListItem>
                            <div className='add-kr-btn'>
                                <Button className='add-btn2'>
                                    <ContributorAddIcon />
                                </Button>
                                <Link>Add Key Result</Link>
                            </div>
                        </ListItem>
                    </List>
                </Collapse>
            </Fragment>
        </div>
    )
}