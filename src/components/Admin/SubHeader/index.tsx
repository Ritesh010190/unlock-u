import { Box, Button } from '@material-ui/core';
import React, { useState } from 'react';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { AdminListingTabs } from '../AdminListingTabs';
import { PopperMenu } from '../CommonComponent/PopperMenu';

export const SubHeader: React.FC<any> = (props) => {
	const { tabSelected } = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = (e: any) => {
		setAnchorEl(null);
		setOpen(false);
	};
	return (
		<Box className='page-subheader'>
			<Box className='page-subheader-inner'>
				<AdminListingTabs tabSelected={props.tabSelected} handleTabChange={props.handleTabChange} {...props} />

				{tabSelected === 1 && (
					<Box className='page-subheader-right'>
						<Button className={open ? 'add-btn active' : 'add-btn'} color='primary' onClick={handleClick}>
							<AddIconSvg />
						</Button>
						<PopperMenu anchorEl={anchorEl} open={open} handleClose={handleClose} {...props} />
					</Box>
				)}
			</Box>
		</Box>
	);
};
