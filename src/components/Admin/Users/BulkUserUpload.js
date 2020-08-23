import React, { useEffect, useRef, useState } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
    Button,
    Link
} from '@material-ui/core';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import '../../../styles/bulkUser.scss';
import { AddIcon } from '../../../config/svg/MyGoalSvg';
import UploadIcon from '../../../images/upload-icon.svg';
import { useSnackbar } from 'notistack';

export const BulkUserUpload = (props) => {
    const { downloadUserSample, uploadUser } = props;
    const preventDefault = (event) => event.preventDefault();
    const { enqueueSnackbar } = useSnackbar();


    useEffect( () => {
        getDowloadSampleUrl();
    }, []);

    const getDowloadSampleUrl = async () => {
        let resp = await downloadUserSample('');
        console.log('downloadUserSample', resp);
        if (resp.data.status === 200) {
        }
    }

    /*========= Logo upload ==========*/
    const inputFileRef = useRef(null);
    const [formError, setFormError] = useState({});
    const [uploadFileData, setUploadFileData] = useState({
        filePath: '', fileName: '', fileUploaded: false
    });

    const handleBtnClick = () => {
        /*Collecting node-element and performing click*/
        inputFileRef.current.click();
    }
    const uploadFileHandler = async () => {
        if (uploadFileData.filePath) {
            const formData = new FormData();
            formData.append('formFile', uploadFileData.filePath);
            const response = await uploadUser(formData);
            if (Boolean(response) && response.data && response.data.entity) {
                setUploadFileData({ ...uploadFileData, filePath: response.data.entity });
                return response.data.entity;
            }
        }
    };

    const handleFileChange = async (e) => {
        setFormError({});
        const file = e.target.files[0];
        console.log('file', file)
        const fSize = file.size;
        const size = Math.round(fSize / 1024);
        const fileType = file.type;
        const format = ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
        if (size >= 1024) {
            setFormError({ fileSize: true });
        } else if (!format.includes(fileType.toLowerCase())) {
            setFormError({ fileType: true });
        } else {
            setFormError({});
            setUploadFileData({ ...uploadFileData, filePath: file, fileName: file.name, fileUploaded: true });
        }
    };

    const removeFile = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setUploadFileData({ ...uploadFileData, filePath: null, fileName: '', fileUploaded: false });
    };

    const submitRequest = async (e, type) => {
        //setLoader(true);
        console.log('uploadFileData',uploadFileData)
        if (uploadFileData.fileName && uploadFileData.fileUploaded) {
            try {
                //setLoader(false);
                const fileUploadDetails = await uploadFileHandler();
            } catch (e) {
                enqueueSnackbar(`Error while uploading file `, { variant: 'error', autoHideDuration: 5000 });
            }
        }
    }
    /*======= Logo upload End ========*/
	return (
		<Drawer className='okr-drawer' anchor='right' open={true}>
            <IconButton className='drawer-close-btn' >
                <RightArrowIcon />
            </IconButton>

            <div className='okr-drawer-area'>
                <div className='drawer-head bulk-content'>
                    <Typography variant='h4'>Bulk Upload</Typography>
                    {/* <Typography>
                        <Button className='add-user-btn' color='primary'>
						    <AddIcon /> 
					    </Button> Add a User
                    </Typography> */}
                </div>

                
                <form className='okr-form-fields' noValidate autoComplete='off'>
                    <input ref={inputFileRef} type="file" style={{display:'none'}} onChange={handleFileChange} /> 
                    <div className='okr-drawer-content' id='custom-scroll'>
                        <div className='okr-drawer-content-inner'>
                            <div className='bulk-user-content'>
                                <Typography className="info-content">
                                    Upload .xlsx or .csv format <span className="red">*</span>
                                </Typography>
                                <div className="upload-file" onClick={handleBtnClick}>
                                    <div className='upload-file-inner'>
                                        <img src={UploadIcon} className="upload-img" />
                                        <Typography variant='h4'>
                                            Drag files to upload, or 
                                            <Link href="#" onClick={preventDefault}>
                                                browse
                                            </Link>
                                        </Typography>
                                    </div>
                                </div>
                                <Typography className="download-link">
                                    <em>Need help!</em> Download the 
                                    <Link href="#" onClick={preventDefault}>
                                        template
                                    </Link>
                                </Typography>
                                <div className='bulkUser-action-btn'>
                                    <Button className='submitBtn btn1' color='primary' onClick={(e) => submitRequest(e, 1)}>
                                        {'Save & Add Another'}
                                    </Button>
                                    <Button className='btn5' color='primary' onClick={(e) => submitRequest(e, 2)}>
                                        {'Save & Exit'}
                                    </Button>
                                </div>
                                <Typography className='note-content'>
                                    <span className='bold'>Note:</span> Email notification will be sent to the user(s) once-created!
                                </Typography>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </Drawer>
	);
};


export default BulkUserUpload;