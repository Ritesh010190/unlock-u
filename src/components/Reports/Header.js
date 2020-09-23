import React, { Fragment, useRef } from 'react';
import { Link, Typography, Button } from '@material-ui/core';
import { AddIconWhite } from '../../config/svg/MyGoalSvg';
import { DownloadIcon } from '../../config/svgnew/CommonSvg';

const Header = (props) => {
	const { listOkrResult } = props;
	const anchorRef = useRef(null);

	return (
		<div className='global-header'>
			<div className='global-head-info'>
				<div className='global-head-title'>
					<Typography variant='h2'>Insights</Typography>
				</div>
			</div>
			<div className='global-head-action'>
				<Button className='download-btn'>
					<DownloadIcon />
				</Button>
				{/**<Button
					aria-describedby={'Add Reports'}
					className={'add-btn'}
					color='primary'
					ref={anchorRef}
					onClick={() => {}}
				>
					<AddIconWhite />
				</Button> **/}
			</div>
		</div>
	);
};

export default Header;
