import React, { Fragment, useRef } from 'react';
import { Link, Typography, Button } from '@material-ui/core';
import { DownloadIcon } from '../../config/svg/CommonSvg';

const Header = (props) => {
	return (
		<div className='global-header'>
			<div className='global-head-info'>
				<div className='global-head-title'>
					<Typography variant='h2'>Insights</Typography>
				</div>
			</div>
			<div className='global-head-action'>
				<Button onClick={props.callApis}>Refresh</Button>
				{/* <Button className='download-btn'>
					<DownloadIcon />
				</Button> */}
			</div>
		</div>
	);
};

export default Header;
