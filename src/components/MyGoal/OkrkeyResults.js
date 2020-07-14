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
    Link,
} from '@material-ui/core';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';
import { getMonthDate, getFormatedDate } from '../../config/utils';

export default function AddKeyResult(props) {
    const [checked, setChecked] = useState(true);
    const [addKeys, setAddKeys] = useState(false);
    const [dueDate, setDueDate] = useState(new Date('2020-07-09T21:11:54'));
    const handleDateChange = (date) => {
        setKeyDetail({ ...keyDetail, dueDate: getFormatedDate(date) });
        setDueDate(date);
    };
    const handleChange = () => {
        setChecked((prev) => !prev);
    };
    const addKeysForm = (e) => {
        e.preventDefault();
        setAddKeys(true);
        props.addKeyDetail(keyDetail);
    };

    const { goal } = props;
    const [keyDetail, setKeyDetail] = useState({
        keyId: 0,
        goalKeyId: 0,
        keyDescription: '',
        score: 0,
        dueDate: '',
        contributors: [],
        importedType: 0,
        importedId: 0,
    });

    const handleKeyChange = (e) => {
        setKeyDetail({ ...keyDetail, keyId: keyDetail.keyId + 1, keyDescription: e.target.value });
    };
    console.log(goal);
    return (
        <Fragment>
            <div className='okr-objective'>
                <Typography variant='body2' component='span'>
                    {''}
                </Typography>
                <Typography className=''>{goal.objectiveName}</Typography>
            </div>
            <div className='okr-keys'>
                <Fragment>
                    <div className='okr-keys-cycle'>
                        <Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>
                            {`${goal.myGoalsDetails.length} Keys Result(s)`} <FeedbackRightArrow />
                        </Button>
                        <Typography variant='body2'>{getMonthDate(goal.endDate)} Cycle: Q2, 2020</Typography>
                    </div>
                    <Collapse in={checked}>
                        <List>
                            {goal.myGoalsDetails.map((item) => (
                                <ListItem key={item.keyId}>
                                    <ListItemText primary={item.keyDescription} />
                                </ListItem>
                            ))}

                            {(addKeys || goal.myGoalsDetails.length === 0) && (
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
                                            value={keyDetail.keyDescription}
                                            onChange={(e) => handleKeyChange(e)}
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
                                <div className='add-kr-btn'>
                                    <Button className='add-btn2' onClick={addKeysForm}>
                                        <ContributorAddIcon />
                                    </Button>
                                    <Link onClick={addKeysForm}>Add Key Result</Link>
                                </div>
                            </ListItem>
                        </List>
                    </Collapse>
                </Fragment>
            </div>
        </Fragment>
    );
}
