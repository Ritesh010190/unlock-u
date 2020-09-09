import React, { useEffect, useRef, useState } from 'react';
import {
    Drawer,
    IconButton,
    Typography,
    Button,
    Link,
} from '@material-ui/core';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import UploadIcon from '../../../images/upload-icon.svg';
import { useSnackbar } from 'notistack';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { JsonToExcel } from 'react-json-excel';
import '../../../styles/users.scss';
import { AddIconFilled, DeleteIconWhite } from '../../../config/svg/UserSvg';

export const BulkUserUpload = (props) => {
    const { uploadUser, handleDrawerClose, openDrawer } = props;
    const preventDefault = (event) => event.preventDefault();
    const { enqueueSnackbar } = useSnackbar();
    const [loader, setLoader] = useState(false);

    /*========= Logo upload ==========*/
    const inputFileRef = useRef(null);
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
            if (Boolean(response) && response.data && response.data) {
                setUploadFileData({ ...uploadFileData, filePath: '', fileName: '', fileUploaded: false });
                return response.data;
            }
        }
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        e.target.value = ''
        const fSize = file.size;
        const size = Math.round(fSize / 1024);
        const fileType = file.type;
        const format = ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
        if (size >= 1024) {
            enqueueSnackbar(`File size should below 1MB.`, { variant: 'error', autoHideDuration: 5000 });
        } else if (!format.includes(fileType.toLowerCase())) {
            enqueueSnackbar(`File type should be .xlsx or .csv`, { variant: 'error', autoHideDuration: 5000 });
        } else {
            setUploadFileData({ ...uploadFileData, filePath: file, fileName: file.name, fileUploaded: true });
        }

        setErrorLogMessage([]);
    };

    /*==== Delete Popup ======*/
    const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '' });
    const removeFile = () => {
        setUploadFileData({ ...uploadFileData, filePath: null, fileName: '', fileUploaded: false });
    };
    const handleCloseModal = (e, type) => {
        e.preventDefault();
        if (type === 1) {
            if (modalProps.type === 'deleteFile') {
                removeFile();
            } else if (modalProps.type === 'closeDrawer') {
                handleDrawerClose('', '');
            } else if (modalProps.type === 'saveAndAdd') {
                submitRequest(e, 1);
            }
        }
        setModalProps({ open: false, type: '', message: '', module: '' })
    };
    /*=== Delete Popup End ===*/

    /*============ Download User List Upload Error Log ================*/
    const [errorLogMessage, setErrorLogMessage] = useState([])

    /*============ Download User List Upload Error Log END ============*/
    const [checkSaveType, setCheckSaveType] = useState(1);
    const submitRequest = async (e, type) => {
        setLoader(true);
        if (uploadFileData.fileName && uploadFileData.fileUploaded) {
            try {
                setLoader(false);
                const fileUploadDetails = await uploadFileHandler();

                if (fileUploadDetails.status === 200) {
                    enqueueSnackbar(`File uploaded successfully`, { variant: 'success', autoHideDuration: 5000 });
                    if (fileUploadDetails.entity && fileUploadDetails.entity.bulkErrors.length > 0){
                        // do nothing
                    } else {
                        if (type === 2) {
                            handleDrawerClose('', '');
                        }
                    }
                } else {
                    const responseAPI = fileUploadDetails.messageList;
                    const keys = Object.keys(responseAPI);
                    const messages = keys.map((item) => responseAPI[item]);
                    enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
                }

                if (fileUploadDetails.entity && fileUploadDetails.entity.bulkErrors.length > 0){
                    const errorDetail = fileUploadDetails.entity.bulkErrors;
                    setErrorLogMessage(errorDetail);
                }
            } catch (e) {
                setLoader(false);
                enqueueSnackbar(`Error while uploading file `, { variant: 'error', autoHideDuration: 5000 });
            }
        } else {
            setLoader(false);
            enqueueSnackbar(`Select File`, { variant: 'error', autoHideDuration: 5000 });
        }
    }
    /*======= Logo upload End ========*/

    const handleDrawerConfirmation = () => {
		if (uploadFileData.fileName && uploadFileData.fileUploaded) {
			setModalProps({ open: true, module: 'user', type: 'closeDrawer', message: 'You have unsaved items! Are you sure you want cancel it?' })
		} else {
			handleDrawerClose('', '');
		}
	};
    return (
        <Drawer className='okr-drawer' anchor='right' open={true}>
            <IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
                <RightArrowIcon />
            </IconButton>

            <div className='okr-drawer-area'>
                <div className='drawer-head bulk-content'>
                    <Typography variant='h4'>Bulk Upload</Typography>
                    <Link className="add-user-btn" onClick={(e) => openDrawer(e, 'createUser')}><AddIconFilled />{'Add a User'}</Link>
                </div>
                {loader && <LinearLoader />}


                {/* <form className='okr-form-fields' noValidate autoComplete='off'> */}
                <input ref={inputFileRef} type="file" style={{ display: 'none' }} onChange={handleFileChange} />
                <div className='okr-drawer-content' id='custom-scroll'>
                    <div className='okr-drawer-content-inner'>
                        <div className='bulk-user-content'>
                            <div className="upload-head">
                                <Typography className="info-content">
                                    Upload .xlsx or .csv format <span className="red">*</span>
                                </Typography>
                                <Typography className="download-link">
                                    <em>Need help!</em> Download the
                                        <a target="_blank" href="https://d1c4w4cknd36sb.cloudfront.net/SampleFile/EmployeeBulkUploadTemplate.csv">
                                        template
                                        </a>
                                </Typography>
                            </div>
                            <div className="upload-file" onClick={handleBtnClick}>
                                <div className='upload-file-inner'>
                                    <img src={UploadIcon} className="upload-img" />
                                    <Typography variant='h4'>
                                        <Link href="#" onClick={preventDefault}>
                                            Browse file
                                        </Link>
                                    </Typography>
                                </div>
                            </div>
                            <div className="error-log-link">
                                {errorLogMessage && errorLogMessage.length > 0 &&
                                    <Typography>
                                        {'Please find a complete '}
                                        <JsonToExcel
                                            data={errorLogMessage}
                                            className='error-log-btn'
                                            filename='BulkUploadErrors'
                                            fields={{
                                                "Key": "S. No.",
                                                "Value": "Errors",
                                            }}
                                            text={'Error Log file'}
                                        />
                                    </Typography>
                                }
                            </div>
                            {uploadFileData.filePath ? (
                                uploadFileData.fileName && (
                                    <div className='uploading-content'>
                                        <div className="uploading-bar">
                                            <div className="bar">
                                                <div className="success"></div>
                                                <div className='inner-bar'>
                                                    <Typography>
                                                        File Name: {uploadFileData.fileName ? uploadFileData.fileName : ''}
                                                    </Typography>
                                                    <Button className='delete-icon' onClick={() => setModalProps({ open: true, module: 'delete', type: 'deleteFile', message: 'Are you sure you want to delete the file?' })}>
                                                        <DeleteIconWhite />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            ) : (
                                    ''
                                )}
                            <div className='okr-form-action'>
                                <Button
                                    disabled={uploadFileData.fileName ? false : true}
                                    className='submitBtn btn1'
                                    color='primary'
                                    onClick={(e) => setModalProps({ open: true, module: 'saveAndAdd', type: 'saveAndAdd', message: 'Hurray!! You are about to add Users. Clicking on yes will add it to the system.' })}
                                >
                                    {'Save & Add Another'}
                                </Button>
                                <Button
                                    disabled={uploadFileData.fileName ? false : true}
                                    className='btn5'
                                    color='primary'
                                    onClick={(e) => submitRequest(e, 2)}
                                >
                                    {'Save & Exit'}
                                </Button>
                            </div>
                            <Typography className='note-content'>
                                <span className='bold'>Note:</span> Email notification will be sent to the user(s) once-created!
                                </Typography>
                        </div>
                    </div>
                </div>
                {/* </form> */}

            </div>
            {modalProps.open && (
                <AlertDialog
                    module={modalProps.module ? modalProps.module : 'user'}
                    message={modalProps.message}
                    handleCloseModal={handleCloseModal}
                    modalOpen={modalProps.open}
                />
            )}
        </Drawer>
    );
};


export default BulkUserUpload;