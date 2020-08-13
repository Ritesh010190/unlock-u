import React from 'react';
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
import BulkUserUploading from './BulkUserUploading';

export const BulkUserUpload = (props) => {
	const preventDefault = (event) => event.preventDefault();
	return (
		<Drawer className='okr-drawer' anchor='right' open={true}>
            <IconButton className='drawer-close-btn' >
                <RightArrowIcon />
            </IconButton>

            <div className='okr-drawer-area'>
                <div className='drawer-head bulk-content'>
                    <Typography variant='h4'>Bulk Upload</Typography>
                    <Typography>
                        <Button className='add-user-btn' color='primary'>
						<AddIcon /> 
					</Button> Add a User</Typography>
                </div>

                <div className='okr-drawer-content' id='custom-scroll'>
                    <div className='okr-drawer-content-inner'>
                        <div className='bulk-user-content'>
                            <Typography className="info-content">
                                Upload .xlsx or .csv format <span className="red">*</span>
                            </Typography>
                            <div className="upload-file">
                                <div className='upload-file-inner'>
                                    <img src={UploadIcon} className="upload-img" />
                                    <Typography variant='h4'>Drag files to upload, or 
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
                            <BulkUserUploading />
                            <div className='bulkUser-action-btn'>
                                <Button className="savebutton-btn1">Save &amp; Add Another</Button>
                                <Button className="savebutton-btn2">Save &amp; Exit</Button>
                            </div>
                            <Typography className='note-content'>
                                <span className='bold'>Note:</span> Email notification will be sent to the user(s) once-created!
                            </Typography>
                        </div>
                    </div>
                </div>
            </div>
        </Drawer>
	);
};


export default BulkUserUpload;