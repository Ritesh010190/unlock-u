import React, { useState, Fragment } from 'react';
import {
    Typography,
    List,
    ListItem,
    ListItemText,
    FormControl,
    InputLabel,
    TextField,
    Button,
    Collapse,
} from '@material-ui/core';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';

export default function AddKeyResult() {
    const [checked, setChecked] = useState(false);
    const [addKeys, setAddKeys] = useState(false);
    const [dueDate, setDueDate] = useState(new Date('2020-07-09T21:11:54'));
    const handleDateChange = (date) => {
        setDueDate(date);
    };
    const handleChange = () => {
        setChecked((prev) => !prev);
    };
    const addKeysForm = (e) => {
        e.stopPropagation();
        setAddKeys(true);
    };
    return (
        <Fragment>
            <div className='okr-objective'>
                <Typography variant='body2' component='span'>{'Organizational'}</Typography>
                <Typography className=''>{'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque'}</Typography>
            </div>
            <div className='okr-keys'>
                <Fragment>
                    <div className="okr-keys-cycle">
                        <Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>
                            {`3 Keys Result(s)`} <FeedbackRightArrow />
                        </Button>
                        <Typography variant="body2">June 30, Cycle: Q2, 2020</Typography>
                    </div>
                    <Collapse in={checked}>
                        <List>
                            <ListItem>
                                <ListItemText primary={'Key 1'} />
                            </ListItem>
                            {setAddKeys && (
                                <ListItem>
                                    <form className='okr-form-fields' noValidate autoComplete='off'>
                                        <TextField
                                            className='key-result-name'
                                            id='kr-name'
                                            placeholder='Type Key Result Name...'
                                            fullWidth
                                            InputLabelProps={{
                                                shrink: true,
                                            }}
                                        />
                                        <FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
                                            <InputLabel shrink htmlFor='employee-search'>
                                                {'Assign a Contributor(s)'}
                                            </InputLabel>
                                        </FormControl>
                                        <div className='due-date'>
                                            <MuiPickersUtilsProvider utils={DateFnsUtils}>
                                                <KeyboardDatePicker
                                                    disableToolbar
                                                    variant='inline'
                                                    format='MM/dd/yyyy'
                                                    id='due-date'
                                                    label='Due Date'
                                                    value={dueDate}
                                                    onChange={handleDateChange}
                                                    KeyboardButtonProps={{
                                                        'aria-label': 'change date',
                                                    }}
                                                />
                                            </MuiPickersUtilsProvider>
                                        </div>
                                    </form>
                                </ListItem>
                            )}
                            <ListItem>
                                <div className="add-kr-btn">
                                    <Button className="add-btn2" onClick={addKeysForm}>
                                        <ContributorAddIcon />
                                    </Button>
                                    <a onClick={addKeysForm}>Add Key Result</a>
                                </div>
                            </ListItem>
                        </List>
                    </Collapse>
                </Fragment>
            </div>
        </Fragment >
    );
}
