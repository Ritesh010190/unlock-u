import React, { useEffect, useRef, useState } from 'react';
import {
    Drawer,
    IconButton,
    Typography,
    Button,
    Link,
} from '@material-ui/core';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import '../../../styles/bulkUser.scss';
import UploadIcon from '../../../images/upload-icon.svg';
import { useSnackbar } from 'notistack';
import Bin from '../../../images/bin.svg';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import { JsonToExcel } from 'react-json-excel';

export const BulkUserUpload = (props) => {
    const { downloadUserSample, uploadUser, handleDrawerClose } = props;
    const preventDefault = (event) => event.preventDefault();
    const { enqueueSnackbar } = useSnackbar();
    const [loader, setLoader] = useState(false);

    useEffect(() => {
        getDowloadSampleUrl();
    }, []);

    const getDowloadSampleUrl = async () => {
        let resp = await downloadUserSample('');
        if (resp.data.status === 200) {
        }
    }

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
    };

    /*==== Delete Popup ======*/
    const [modalOpen, setModalOpen] = useState(false);
    const removeFile = () => {
        setUploadFileData({ ...uploadFileData, filePath: null, fileName: '', fileUploaded: false });
    };
    const handleCloseModal = (e, type) => {
        e.preventDefault();
        if (type === 1) {
            removeFile();
        }
        setModalOpen(false);
    };
    /*=== Delete Popup End ===*/

    /*============ Download User List Upload Error Log ================*/
    const [errorLogMessage, setErrorLogMessage] = useState([])
    const className = 'download-btn',
        filename = 'BultUploadErrors',
        fields = {
            "Key": "S. No.",
            "Value": "Errors",
        },
        style = {
            padding: "5px"
        },
        text = "";
    /*============ Download User List Upload Error Log END ============*/

    const submitRequest = async (e, type) => {
        setLoader(true);
        if (uploadFileData.fileName && uploadFileData.fileUploaded) {
            try {
                setLoader(false);
                const fileUploadDetails = await uploadFileHandler();
                if (fileUploadDetails.status === 200) {
                    enqueueSnackbar(`File uploaded successfully`, { variant: 'success', autoHideDuration: 5000 });
                } else {
                    const errorDetail = fileUploadDetails.entity.bulkErrors;
                    setErrorLogMessage(errorDetail);

                    const responseAPI = fileUploadDetails.messageList;
                    const keys = Object.keys(responseAPI);
                    const messages = keys.map((item) => responseAPI[item]);
                    enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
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
    return (
        <Drawer className='okr-drawer' anchor='right' open={true}>
            <IconButton className='drawer-close-btn' onClick={() => handleDrawerClose('', '')}>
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
                {loader && <LinearLoader />}

                <form className='okr-form-fields' noValidate autoComplete='off'>
                    <input ref={inputFileRef} type="file" style={{ display: 'none' }} onChange={handleFileChange} />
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
                                            <Link href="#" onClick={preventDefault}>
                                                Browse files
                                            </Link>
                                        </Typography>
                                    </div>
                                </div>
                                {/* {errorLogMessage && errorLogMessage.length > 0 && */}
                                <JsonToExcel
                                    data={errorLogMessage}
                                    className={className}
                                    filename={filename}
                                    fields={fields}
                                    style={style}
                                    text={text}
                                />
                                {/* }  */}
                                <Typography className="download-link">
                                    <em>Need help!</em> Download the
                                    <a target="_blank" href="https://d1c4w4cknd36sb.cloudfront.net/SampleFile/EmployeeBulkUploadTemplate.csv">
                                        template
                                    </a>
                                </Typography>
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
                                                        <Button className='delete-icon'>
                                                            <img src={Bin} onClick={() => setModalOpen(true)} />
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
                                        className='submitBtn btn1'
                                        color='primary'
                                        onClick={(e) => submitRequest(e, 1)}
                                    >
                                        {'Save & Add Another'}
                                    </Button>
                                    <Button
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
                </form>
            </div>
            {modalOpen && (
                <AlertDialog
                    module='myGoal'
                    message={'Are you sure you want to delete it?'}
                    handleCloseModal={handleCloseModal}
                    modalOpen={modalOpen}
                />
            )}
        </Drawer>
    );
};


export default BulkUserUpload;