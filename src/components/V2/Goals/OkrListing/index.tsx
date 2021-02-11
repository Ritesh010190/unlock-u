import React, { Fragment, useState } from 'react';
import { Box, Button, Collapse, FormControl, Input, Link, List, ListItem, Slider, TextField, Tooltip, Typography } from '@material-ui/core';
import { AddIconSvg, DragIndicator, EditIcon, ShareIcon, InfoIcon, LinkIcon } from '../../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import { SettingsIcon } from '../../../../config/svg/DrawerSvg';
import { OkrListingHead } from './OkrListHead';
import { OkrProgressBar } from './OkrProgressBar';
import DatePicker from '../../../Common/DatePicker';
import { DurationCycleDetailProps } from '../dataTypes';
import './style.scss';

export const OkrListing: React.FC<any> = (props) => {
    const {
        t,
        durationCycleDetail,
        updateFormDetail,
        quarterSymbol,
        year,
        handleDateChange,
    } = props;
    const [openCard, setOpenCard] = useState<boolean>(false);
    const [openCalender, setOpenCalender] = useState<boolean>(false);
    const showCard = (_event: any) => {
        setOpenCard(!openCard);
    };

    const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
        setOpenCalender(false);
        // updateFormDetail(keyData, 'dueDate', formatDate(new Date(details.endOfMonthDate)));
    };
    const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
        setOpenCalender(true);
    };
    return (
        <Fragment>
            <OkrListingHead />
            <Box className='my-obj-listing'>
                <Box className='my-obj-listing-content'>
                    <Box className='my-obj-listing-inner' >
                        <List component='ul'>
                            <ListItem className='okr-col1 okr-drag-wrap'>
                                <Box className='okr-objective'>
                                    <DragIndicator />
                                    <Box >
                                        <Typography variant='h4'>test data</Typography>

                                        <form><Input defaultValue="Hello world" multiline /></form>



                                    </Box>
                                </Box>
                                <Box className='okr-keys cardToggle'>
                                    <Button variant='contained' className='btn3 btn-collapsed' onClick={showCard}>
                                        <RightArrowIcon />
											O3 Keys Results(s)
									</Button>
                                    <Box className="actionMessage">
                                        <Tooltip title='action required' arrow>
                                            <InfoIcon />
                                        </Tooltip>
                                        <Typography variant='body2'>Action Required</Typography>
                                    </Box>
                                    <Box className="toggleIcon">
                                        <Button className="btnIcon">
                                            <EditIcon />
                                        </Button>
                                        <Button className="btnIcon">
                                            <SettingsIcon />
                                        </Button>
                                    </Box>

                                </Box>
                            </ListItem>
                            <ListItem className='okr-col2'>
                                <Button className='add-btn2'>
                                    <AddIconSvg />
                                </Button>
                            </ListItem>
                            <ListItem className='okr-col3'>
                                <Box className='due-date'>
                                    <Box className='calender-date'>
                                        <DatePicker
                                            value=''
                                            handleDateChange={handleDateChange}
                                            name={''}
                                            showLabel={false}
                                            minDate={new Date()}
                                            maxDate={new Date()}
                                            error={''}
                                            helperText={''}
                                            format='MMM d'
                                            open={openCalender}
                                            handleKeyboardButtonClick={handleKeyboardButtonClick}
                                            disableToolbar={false}
                                            durationCycleDetail={durationCycleDetail}
                                            handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
                                            module='goal'
                                        />
                                    </Box>
                                </Box>
                                <Typography variant='body2'>{`Cycle ${quarterSymbol}, ${year}`}</Typography>
                            </ListItem>
                            <ListItem className='okr-col4'>
                                <OkrProgressBar />
                            </ListItem>
                        </List>
                        <Collapse className='okr-keys-listing' in={openCard}>
                            test
                        </Collapse>
                    </Box>
                </Box>

                <Box className='my-obj-listing-content kr-listing-content orphen-kr'>
                    <Box className='my-obj-listing-inner' >
                        <List component='ul'>
                            <ListItem className='okr-col1 okr-drag-wrap'>
                                <Box className='okr-objective'>
                                    <DragIndicator />
                                    <Box >
                                        <Tooltip title='test data' arrow>
                                            <Typography variant='h4'>test data</Typography>
                                        </Tooltip>
                                    </Box>
                                </Box>
                                <Box className='okr-keys cardToggle'>
                                    <Button variant='contained' className='btn3 btn3-gray btn-collapsed'>
                                        <LinkIcon />
											Keys Result
									 </Button>
                                    <Box className="actionMessage">
                                        <Tooltip title='action required' arrow>
                                            <InfoIcon />
                                        </Tooltip>
                                        <Typography variant='body2'>Action Required</Typography>
                                    </Box>
                                </Box>
                            </ListItem>
                            <ListItem className='okr-col2'>
                                <Button className='add-btn2'>
                                    <AddIconSvg />
                                </Button>
                            </ListItem>
                            <ListItem className='okr-col3'>
                                <Box className='due-date'>
                                    <Box className='calender-date'>
                                        <DatePicker
                                            value=''
                                            handleDateChange={handleDateChange}
                                            name={''}
                                            showLabel={false}
                                            minDate={new Date()}
                                            maxDate={new Date()}
                                            error={''}
                                            helperText={''}
                                            format='MMM d'
                                            open={openCalender}
                                            handleKeyboardButtonClick={handleKeyboardButtonClick}
                                            disableToolbar={false}
                                            durationCycleDetail={durationCycleDetail}
                                            handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
                                            module='goal'
                                        />
                                    </Box>
                                </Box>
                                <Typography variant='body2'>{`Cycle ${quarterSymbol}, ${year}`}</Typography>
                            </ListItem>
                            <ListItem className='okr-col4'>
                                <OkrProgressBar />
                            </ListItem>
                        </List>
                        <Collapse className='okr-keys-listing' >
                            test
                        </Collapse>
                    </Box>
                </Box>


            </Box>
        </Fragment >
    );
};
