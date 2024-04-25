import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getTemplateList, getSampleTemplateByTemplateId, uploadTemplateData, validateLetter } from '../../action/common';
import { DefaultOrigin } from '../../config/constant';
import { Enums } from '../../config/enums';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';

import { Box, Drawer, Button, FormControl, Select, MenuItem, Typography, FormLabel } from '@material-ui/core';

import { AddIconSvg, DownloadIcon } from '../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import UploadIcon from '../../images/upload-img-new.svg';

import { useTranslation } from 'react-i18next';
import LinearLoader from '../Common/Loader';
import { Console } from 'console';

type Anchor = 'right';

export default function LetterDrawer() {
    const [state, setState] = React.useState({
        top: false,
        left: false,
        bottom: false,
        right: false,
    });

    interface Template {
        id: string;
        name: string;
    }

    // const [open, setOpen] = useState<boolean>(false);
    const [selectTemplate, setSelectTemplate] = useState<string>('0');
    const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
    const [loader, setLoader] = useState<boolean>(false);

    const [templates, setTemplates] = useState<Template[]>([]);
    const dispatch = useDispatch();

    useEffect(() => {
        const addTemplatesInListDownload = async () => {
            let response: any = {};
            try {
                let data = {
                    subdomain: window.location.origin.indexOf('localhost') >= 0 ? DefaultOrigin : window.location.origin,
                };
                response = await dispatch(getTemplateList(data));
                if (response.status === Enums.STATUS_SUCCESS) {
                    setTemplates(response.data.entityList.map((template: any) => ({
                        id: template.templateId,
                        name: template.templateName
                    })));
                }
            } catch (error) {
                console.error('Failed to fetch templates:', error);
            }
        };

        addTemplatesInListDownload();
    }, [dispatch]);

    const { t } = useTranslation();

    const [openFilter, setOpenFilter] = React.useState<HTMLElement | null>(null);

    const handleClick = (event: any) => {
        setOpenFilter(openFilter ? null : event.currentTarget);
    };

    const selectionChangeHandler = (event: any) => {
        setSelectTemplate(event.target.value);
    };

    const handlePopperClose = () => {
        setOpenFilter(null);
    };

    const open = Boolean(openFilter);
    const id = open ? 'simple-popper' : undefined;


    const [selectedFile, setSelectedFile] = useState(null);
    const [inputKey, setInputKey] = useState(Date.now());

    const resetFileInput = () => {
        setInputKey(Date.now());
    };

    const handleFileChange = (event: any) => {
        const file = event.target.files[0];
        setSelectedFile(file);
    };

    const handleTemplateSelection = async () => {
        if (selectTemplate === '0') return;
        const matchingTemplate = templates.find(template => template.id === selectTemplate);
        setSelectedTemplateId(selectTemplate);
        setOpenFilter(null);
        const templateName = matchingTemplate ? matchingTemplate.name : undefined;
        try {
            let response: any = {};
            response = await dispatch(getSampleTemplateByTemplateId({ templateId: selectTemplate }));
            if (response.status === Enums.STATUS_SUCCESS) {
                console.log(response);
                const templateHeaders = response.data.entityList.reduce((acc: any, template: any) => {
                    acc[template.templateColumnName] = '';
                    return acc;
                }, {});

                const sampleData = {
                    "Effective From(DD-MM-YYYY)*": "15-04-2020",
                    "EmailId*": "sample.email@domain.com",
                    "Employee ID*": "12345",
                    "First Name*": "John",
                    "Last Name*": "Doe",
                    "Letter Date(DD-MM-YYYY)*": "15-04-2020",
                    "Reference Number*": "REF1234567",
                    "Revised Designation*": "New Title"
                };
                console.log(templateHeaders);
                const worksheetData = [templateHeaders, sampleData];
                const worksheet = XLSX.utils.json_to_sheet(worksheetData);
                const csvOutput = XLSX.utils.sheet_to_csv(worksheet);

                const data = new Blob([csvOutput], { type: 'text/csv' });
                saveAs(data, (templateName + '.csv'));
            } else {
                console.error("Failed to fetch the template");
            }
        } catch (error) {
            console.error('Error fetching template:', error);
        }
    };


    const handleFileUpload = async (anchor: Anchor) => {
        if (!selectedFile) {
            alert("Please select a file before uploading.");
            return;
        }
        const formData = new FormData();
        formData.append('formFile', selectedFile);
        let data = {
            formData: formData,
            templateId: parseInt(selectTemplate)
        };
        try {
            let response: any = {};
            //response = await dispatch(validateLetter(data));
            
            
            response = await dispatch(uploadTemplateData(data));
            console.log(response);
            if (response.status === Enums.STATUS_SUCCESS) {
                setSelectedFile(null);
                resetFileInput();
                closeDrawer(anchor, false);
                console.log("File uploaded successfully");
            } else {
                console.error("Failed to upload File.");
            }
        } catch (error) {
            console.error('Failed to upload handle.', error);
        }
    };

    const closeDrawer = (anchor: Anchor, open: boolean) => {
        setState({ ...state, [anchor]: open });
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


    // Add a global click event listener to close the Popper when clicking outside
    useEffect(() => {
        const handleBodyClick = (event: any) => {
            if (openFilter && !openFilter.contains(event.target as Node)) {
                handlePopperClose();
            }
        };

        document.body.addEventListener('click', handleBodyClick);

        return () => {
            document.body.removeEventListener('click', handleBodyClick);
        };
    }, [openFilter]);


    return (
        <>
            {loader && (
                <Box className='loader-wrap'>
                    <LinearLoader data={true} />
                </Box>
            )}
            <Box>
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
                            className='main-drawer-panel main-drawer-titlepanel letter-drawer'
                        >
                            <Button className='drawer-close-btn' id='drawer-close-btn' onClick={toggleDrawer(anchor, false)}>
                                <RightArrowIcon />
                            </Button>
                            <Box className='drawer-area'>
                                <Box className='drawer-head'>
                                    <Box className='drawer-head-left'>
                                        <Typography variant='h3'>{t('letterGenTitle')}</Typography>
                                    </Box>
                                </Box>
                                <Box className='drawer-content'>
                                    <Box className='drawer-inner-content'>
                                        <Box className='okr-drawer-form-area drawer-content-panel'>

                                            <Box className='bulk-user-content'>
                                                <Box className='upload-head select-template-box'>
                                                    {/* <Typography variant='h5'>

                                                    <Link aria-describedby={id} type="button" onClick={handleClick}>
                                                        Download Template
                                                    </Link>
                                                    <Popper
                                                        id={id}
                                                        className={`popper-menu-temp`}
                                                        open={open}
                                                        anchorEl={openFilter}
                                                        placement={'bottom-end'}
                                                    >
                                                        <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }} className='popper-menu-temp-inner'>
                                                            <List>
                                                                {templates.map((template) => (
                                                                    <ListItem button key={template.id} onMouseDown={() => handleTemplateSelection(template.id, template.name)}>
                                                                        <ListItemText primary={template.name} />
                                                                    </ListItem>
                                                                ))}
                                                            </List>
                                                        </Box>
                                                    </Popper>
                                                </Typography> */}

                                                    {/* Updated Code for select letter */}
                                                    <FormControl>
                                                        <FormLabel> Select Template
                                                            <i style={{ color: 'red' }}>*</i></FormLabel>
                                                        <Select value={selectTemplate} onChange={selectionChangeHandler}>
                                                            <MenuItem disabled value="0">Select Template</MenuItem>
                                                            {templates.map((template) => (
                                                                <MenuItem key={template.id} value={template.id} >{template.name}</MenuItem>
                                                            ))}
                                                        </Select>
                                                    </FormControl>

                                                    {selectTemplate !== "0" && (
                                                        <Button onMouseDown={() => handleTemplateSelection()}> <DownloadIcon /> </Button>
                                                    )}
                                                    {/* Updated Code for select letter */}

                                                </Box>

                                                <Box className={`upload-file ${selectTemplate !== '0' ? '' : 'disabled-upload-file'}`}>
                                                    <Box className='upload-file-inner'>
                                                        <img src={UploadIcon} alt='Upload File' className='upload-img' />
                                                        <Typography variant='h4'>
                                                            <label htmlFor='fileInput' className='file-input-label txt-wrap'>
                                                                {t('UsersBulkUploadBrowseFile')}
                                                                <input
                                                                    key={inputKey}
                                                                    type='file'
                                                                    id='fileInput'
                                                                    accept='.csv, .xlsx, .xls'
                                                                    onChange={handleFileChange}
                                                                    style={{ display: 'none' }}
                                                                />
                                                            </label>
                                                        </Typography>
                                                    </Box>
                                                </Box>

                                                <Box id='uploaded-file-details' className={`note-text ${selectTemplate !== '0' ? '' : 'disabled-upload-file'}`}>
                                                    <Typography variant='body1' className='short-des-text'>
                                                        <strong>{t('RoleEditNote')}:</strong> <br />
                                                        {t('bulkUpdateEmailNotify')}
                                                    </Typography>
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
                                            onClick={(e) => handleFileUpload(anchor)}
                                            disabled={selectTemplate === '0' || !selectedFile}
                                        >
                                            {t('Add')}
                                        </Button>
                                    </Box>
                                </Box>
                            </Box>
                        </Drawer>
                    </React.Fragment>
                ))
                }
            </Box >
        </>
    );
}