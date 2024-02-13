import React, { useState, ChangeEvent, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getTemplateList } from '../../action/common';
import { DefaultOrigin } from '../../config/constant';

import { Box, Drawer, Button, FormControl, Select, MenuItem, Grid, Typography, List, ListItem, ListItemAvatar, ListItemIcon, ListItemText, Divider, TextField, FormLabel, Chip, Link, Popper, Table, TableCell, FormControlLabel, TableRow, TableBody, Checkbox, TableContainer, TableHead } from '@material-ui/core';

import { AddIconSvg, DummyIcon } from '../../config/svg/CommonSvg';
import { BottomArrowIcon } from '../../config/svg/CommonSvgIcon';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { AssessedIcon, DownloadIcon, SortingIcon, TickIcon } from '../../config/svg/CommonSvgIcon';
import { BorderCheckboxIcon, CheckedIcon, LeaderIcon, UnCheckedIcon } from '../../config/svg/formElementIcons';
import { OKRButton } from '../Common/OKRButton';

import { useTranslation } from 'react-i18next';

type Anchor = 'right';

export default function LetterColumn() {
    const [state, setState] = React.useState({
        top: false,
        left: false,
        bottom: false,
        right: false,
    });

    const { t } = useTranslation();

    const dispatch = useDispatch();

    const [openFilter, setOpenFilter] = React.useState(null);

    const open = Boolean(openFilter);
    const id = open ? 'simple-popper' : undefined;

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

    const [isChecked, setIsChecked] = useState<boolean>(false);
    const [checkedCount, setCheckedCount] = useState<number>(0);
    const [showTemplate, isShowTemplate] = useState<boolean>(false);
    // const [templates, setTemplates] = useState<string[]>([
    //     'Select Template',
    //     'Salary Revision Template',
    //     'Promotion Letter Template',
    // ]);

    const [templates, setTemplates] = useState<string[]>([
        'Select Template',
        'Salary Revision Template',
        'Promotion Letter Template',
    ]);

	useEffect(() => {
        let data = {
            subdomain: window.location.origin.indexOf('localhost') >= 0 ? DefaultOrigin : window.location.origin,
        }
        console.log(dispatch(getTemplateList(data)));
	}, []);

    const [newTemplate, setNewTemplate] = useState<any>();

    const handleCheckboxChange = () => {
        const newCheckedCount = isChecked ? checkedCount - 1 : checkedCount + 1;
        setCheckedCount(newCheckedCount);
        setIsChecked(!isChecked);
    };

    const showAddTemplate = () => {
        isShowTemplate(true);
    }


    const handleAddTemplate = () => {
        if (newTemplate.trim() !== "" && !templates.includes(newTemplate)) {
            setTemplates((prevTemplates) => [...prevTemplates, newTemplate]);
            setNewTemplate(""); // Clear the input box after adding
            isShowTemplate(false);
        }
    };

    const handleNewTemplateChange = (e: any) => {
        setNewTemplate(e.target.value);
    };

    const rows = [
        { id: 14743, name: 'Priti Tripathi', column: 'Name' },
        { id: 14743, name: 'Priti Tripathi', column: 'Email Id' },
        { id: 14743, name: 'Priti Tripathi', column: 'Designation' },
        { id: 14743, name: 'Priti Tripathi', column: 'Current Grade' },
    ];


    return (
        <Box>
            {(['right'] as const).map((anchor) => (
                <React.Fragment key={anchor}>
                    <Button
                        className={open ? 'btn-circle-white active' : 'btn-circle-white'}
                        color='primary'
                        onClick={toggleDrawer(anchor, true)}
                        id={'quick-link-add'}
                    >
                        <DummyIcon />
                    </Button>
                    <Drawer
                        anchor={anchor}
                        open={state[anchor]}
                        onClose={toggleDrawer(anchor, false)}
                        className='main-drawer-panel main-drawer-titlepanel letter-drawer'
                    >
                        <Button className='drawer-close-btn' id='drawer-close-btn' onClick={toggleDrawer(anchor, false)}>
                            <RightArrowIcon />
                        </Button>
                        <Box className='drawer-area'>
                            <Box className='drawer-head'>
                                <Box className='drawer-head-left'>
                                    <Typography variant='h3'>{t('addTemplate')}</Typography>
                                </Box>
                            </Box>
                            <Box className='drawer-content'>
                                <Box className='drawer-inner-content'>
                                    <Box className='okr-drawer-form-area drawer-content-panel letter-column-content'>

                                        <form className='drawer-form-fields' noValidate autoComplete='off'>
                                            <Box className='drawer-input-field select-template-content'>

                                                {!showTemplate &&
                                                    <Box className='select-template-field'>
                                                        <Box className='helperText-bottom'>
                                                            <FormLabel>
                                                                Select Template <sup> *</sup>
                                                            </FormLabel>

                                                            <Select
                                                                className='select_field'
                                                                style={{ width: '100%' }}
                                                                value={newTemplate}
                                                                onChange={(e) => setNewTemplate(e.target.value)}
                                                            >
                                                                {templates.map((template) => (
                                                                    <MenuItem key={template} value={template}>
                                                                        {template}
                                                                    </MenuItem>
                                                                ))}
                                                            </Select>
                                                        </Box>
                                                    </Box>
                                                }

                                                {showTemplate &&
                                                    <Box className='new-template-field'>
                                                        <Box className='helperText-bottom'>
                                                            <FormLabel>
                                                                New Template <sup> *</sup>
                                                            </FormLabel>
                                                            <TextField
                                                                style={{ width: '100%' }}
                                                                className='feedback-message helperText-bottom'
                                                                value={newTemplate}
                                                                onChange={handleNewTemplateChange}
                                                            />
                                                        </Box>
                                                    </Box>
                                                }


                                                <OKRButton
                                                    icon={<AddIconSvg />}
                                                    title={t('addTemplate')}
                                                    className='add-btn2'
                                                    handleClick={() => showAddTemplate()}
                                                />
                                            </Box>

                                            <Box className='drawer-input-field'>
                                                <Box className='helperText-bottom'>
                                                    <FormLabel>
                                                        New Column <sup> *</sup>
                                                    </FormLabel>
                                                    <TextField
                                                        style={{ width: '100%' }}
                                                        className='feedback-message helperText-bottom' />
                                                </Box>
                                            </Box>
                                        </form>

                                        <Box className='drawer-blue-bg-full'>
                                            <TableContainer className='team-assessment-listing my-team-assessment-listing letter-column-listing'>
                                                <Table>
                                                    <TableHead>
                                                        <TableRow>
                                                            <TableCell>
                                                                <Box className='cell-wrap'>
                                                                    <FormControlLabel value='end' control={
                                                                        <Checkbox
                                                                            color='primary'
                                                                            checked={isChecked}
                                                                            onChange={handleCheckboxChange}
                                                                            icon={<BorderCheckboxIcon />}
                                                                            checkedIcon={<CheckedIcon />}
                                                                            indeterminateIcon={<UnCheckedIcon />}
                                                                        />}
                                                                        label='' labelPlacement='end' />
                                                                    <Typography
                                                                        variant='body2'
                                                                        id={'sort-name'}
                                                                        className='sort-title'
                                                                    >
                                                                        <span className='sortable-label'>
                                                                            <span className='txt-wrap'>{t('empId')}</span> <SortingIcon />
                                                                        </span>
                                                                    </Typography>
                                                                </Box>
                                                            </TableCell>
                                                            <TableCell>
                                                                <Box className='cell-wrap'>
                                                                    <Typography
                                                                        variant='body2'
                                                                        id={'sort-name'}
                                                                        className='sort-title'
                                                                    >
                                                                        <span className='sortable-label'>
                                                                            <span className='txt-wrap'>{t('nameLabel')}</span> <SortingIcon />
                                                                        </span>
                                                                    </Typography>
                                                                </Box>
                                                            </TableCell>
                                                            <TableCell>
                                                                <Box className='cell-wrap'>
                                                                    <Typography
                                                                        variant='body2'
                                                                        id={'sort-name'}
                                                                        className='sort-title'
                                                                    >
                                                                        <span className='sortable-label'>
                                                                            <span className='txt-wrap'>{t('existColumn')}</span> <SortingIcon />
                                                                        </span>
                                                                    </Typography>
                                                                </Box>
                                                            </TableCell>

                                                        </TableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                        {rows.map((row) => (
                                                            <TableRow key={row.id} className='team-assessment-row'>
                                                                <TableCell>
                                                                    <Box className='cell-wrap'>
                                                                        <FormControlLabel value='end' control={
                                                                            <Checkbox
                                                                                color='primary'
                                                                                checked={isChecked}
                                                                                onChange={handleCheckboxChange}
                                                                                icon={<BorderCheckboxIcon />}
                                                                                checkedIcon={<CheckedIcon />}
                                                                                indeterminateIcon={<UnCheckedIcon />}
                                                                            />}
                                                                            label='' labelPlacement='end' />
                                                                        {row.id}
                                                                    </Box>
                                                                </TableCell>
                                                                <TableCell><Box className='cell-wrap'>{row.name}</Box></TableCell>
                                                                <TableCell><Box className='cell-wrap'>{row.column}</Box></TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </TableContainer>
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
                                        onClick={handleAddTemplate}
                                    >
                                        {t('Add')}
                                    </Button>
                                </Box>
                            </Box>
                        </Box>
                    </Drawer>
                </React.Fragment>
            ))}
        </Box>
    );
}