import React, { useState, ChangeEvent } from 'react';

import { Box, Drawer, Button, FormControl, Select, MenuItem, Grid, Typography, List, ListItem, ListItemIcon, ListItemText, Divider, TextField, FormLabel, Chip, Link, Popper } from '@material-ui/core';

import { AddIconSvg, CopyOkrsIconColored, DashIcon, PerformanceColoredIcon, DeleteIcon } from '../../config/svg/CommonSvg';
import { BottomArrowIcon } from '../../config/svg/CommonSvgIcon';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';

import { useTranslation } from 'react-i18next';

type Anchor = 'right';

export default function LetterDrawer() {
    const [state, setState] = React.useState({
        top: false,
        left: false,
        bottom: false,
        right: false,
    });
    // const [open, setOpen] = useState<boolean>(false);
    const [selectTemplate, setSelectTemplate] = useState<string>('Select Template');
    const { t } = useTranslation();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(anchorEl ? null : event.currentTarget);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'simple-popper' : undefined;

    const handleSelectChange = (e: ChangeEvent<{ value: unknown }>) => {
        const selectedValue = e.target.value as string;
        setSelectTemplate(selectedValue);
    };

    const toggleDrawer = (anchor: Anchor, open: boolean) =>
        (event: React.KeyboardEvent | React.MouseEvent) => {
            if (
                event.type === 'keydown' &&
                ((event as React.KeyboardEvent).key === 'Tab' ||
                    (event as React.KeyboardEvent).key === 'Shift')
            ) {
                return;
            }

            setState({ ...state, [anchor]: open });
        };


    const SaveColumn = () => {
        // Logic to save the new column for letter
    }

    return (
        <div>
            {(['right'] as const).map((anchor) => (
                <React.Fragment key={anchor}>
                    <Button
                        className={open ? 'add-btn active' : 'add-btn'}
                        color='primary'
                        onClick={toggleDrawer(anchor, true)}
                        id={'quick-link-add'}
                    >
                        <AddIconSvg />
                    </Button>
                    <Drawer
                        anchor={anchor}
                        open={state[anchor]}
                        onClose={toggleDrawer(anchor, false)}
                        className='main-drawer-panel main-drawer-titlepanel'
                    >
                        <Button className='drawer-close-btn' id='drawer-close-btn' onClick={toggleDrawer(anchor, false)}>
                            <RightArrowIcon />
                        </Button>
                        <Box className='drawer-area'>
                            <Box className='drawer-head'>
                                <Box className='drawer-head-left'>
                                    <Typography variant='h3'>Letter Column</Typography>
                                </Box>
                            </Box>
                            <Box className='drawer-content'>
                                <Box className='drawer-inner-content'>
                                    <Box className='okr-drawer-form-area drawer-content-panel'>

                                        {/* <form className='drawer-form-fields' noValidate autoComplete='off'>

                                            <Box className='drawer-input-field'>
                                                <Box className='helperText-bottom'>
                                                    <FormLabel>
                                                        Select Template <sup> *</sup>
                                                    </FormLabel>
                                                    <Select className='select_field' style={{ width: '100%' }} value={selectTemplate} onChange={handleSelectChange}>
                                                        <MenuItem value='Select Template' disabled>
                                                            Select Template
                                                        </MenuItem>
                                                        <MenuItem value='Salary Revision Template'>Salary Revision Template</MenuItem>
                                                        <MenuItem value='Promotion Letter Template'>Promotion Letter Template</MenuItem>
                                                    </Select>
                                                </Box>
                                            </Box>

                                            <Box className='drawer-input-field'>
                                                <Box className='helperText-bottom'>
                                                    <FormLabel>
                                                        New Column <sup> *</sup>
                                                    </FormLabel>
                                                    <TextField
                                                        style={{ width: '100%' }}
                                                        className='feedback-message helperText-bottom'

                                                    />
                                                </Box>
                                            </Box>

                                            <Box className='drawer-blue-bg-full'>
                                                <Box className='drawer-input-field'>
                                                    <Box className='okr-list-panel-head letter-list-panel-head'>
                                                        <List component='ul'>
                                                            <ListItem className='letter-col1'>

                                                                <Typography className='txt-wrap'>Serial No</Typography>
                                                            </ListItem>

                                                            <ListItem className='letter-col2'>
                                                                <Typography variant='h4' className='txt-wrap'>
                                                                    Template Name
                                                                </Typography>
                                                            </ListItem>

                                                            <ListItem className='letter-col3'>
                                                                <Typography variant='h4' className='txt-wrap'>
                                                                    Column Name
                                                                </Typography>
                                                            </ListItem>
                                                        </List>
                                                    </Box>

                                                    <Box className='letter-listing-area user-listing-area'>
                                                        <Box className='column-listing-content user-listing-content'>
                                                            <List component='ul'>
                                                                <ListItem className='letter-col1'>
                                                                    <Box>
                                                                        <Typography variant='h6'>2</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col2'>
                                                                    <Box>
                                                                        <Typography variant='h4'>14743</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col3'>
                                                                    <Chip size='small' label='Grade' />
                                                                </ListItem>
                                                            </List>
                                                        </Box>
                                                        <Box className='column-listing-content user-listing-content'>
                                                            <List component='ul'>
                                                                <ListItem className='letter-col1'>
                                                                    <Box>
                                                                        <Typography variant='h6'>3</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col2'>
                                                                    <Box>
                                                                        <Typography variant='h4'>14743</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col3'>
                                                                    <Chip size='small' label='New Designation' />
                                                                </ListItem>
                                                            </List>
                                                        </Box>
                                                        <Box className='column-listing-content user-listing-content'>
                                                            <List component='ul'>
                                                                <ListItem className='letter-col1'>
                                                                    <Box>
                                                                        <Typography variant='h6'>4</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col2'>
                                                                    <Box>
                                                                        <Typography variant='h4'>14743</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col3'>
                                                                    <Chip size='small' label='Year' />
                                                                </ListItem>
                                                            </List>
                                                        </Box>
                                                        <Box className='column-listing-content user-listing-content'>
                                                            <List component='ul'>
                                                                <ListItem className='letter-col1'>
                                                                    <Box>
                                                                        <Typography variant='h6'>4</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col2'>
                                                                    <Box>
                                                                        <Typography variant='h4'>14743</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col3'>
                                                                    <Chip size='small' label='Year' />
                                                                </ListItem>
                                                            </List>
                                                        </Box>
                                                        <Box className='column-listing-content user-listing-content'>
                                                            <List component='ul'>
                                                                <ListItem className='letter-col1'>
                                                                    <Box>
                                                                        <Typography variant='h6'>4</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col2'>
                                                                    <Box>
                                                                        <Typography variant='h4'>14743</Typography>
                                                                    </Box>
                                                                </ListItem>

                                                                <ListItem className='letter-col3'>
                                                                    <Chip size='small' label='Year' />
                                                                </ListItem>
                                                            </List>
                                                        </Box>
                                                    </Box>
                                                </Box>
                                            </Box>
                                        </form> */}

                                        <Box className='bulk-user-content'>
                                            <Box className='upload-head'>
                                                <Typography className='info-content'>
                                                    Download Template <span className='arrowIcon' id='setting-dropdown-icon' onClick={handleClick}>
                                                        <BottomArrowIcon />
                                                    </span>
                                                </Typography>
                                                <Popper id={id} open={open} anchorEl={anchorEl}>
                                                    <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
                                                        The content of the Popper.
                                                    </Box>
                                                </Popper>

                                            </Box>



                                        </Box>



                                    </Box>
                                </Box>
                            </Box>

                            <Box className='drawer-footer-actions'>
                                <Box>
                                    <Button
                                        className='cancel-btn btn-link'
                                        id='profile-cancel-btn'
                                        color='primary'
                                        onClick={toggleDrawer(anchor, false)}
                                    >
                                        {t('cancelBtn')}
                                    </Button>
                                </Box>
                                <Box>
                                    <Button
                                        className='submitBtn btn-primary'
                                        id='profile-submit-btn'
                                        color='primary'
                                        onClick={(e) => SaveColumn()}
                                    >
                                        {t('saveAndExitBtn')}
                                    </Button>
                                </Box>
                            </Box>
                        </Box>
                    </Drawer>
                </React.Fragment>
            ))}
        </div>
    );
}
