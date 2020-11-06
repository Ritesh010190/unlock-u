import React, { Fragment, useRef } from 'react';
import { Link, Typography, Button } from '@material-ui/core';
import { RefreshIcon } from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';


const Header = (props) => {
	const { t } = useTranslation();
	return (
		<div className='global-header'>
			<div className='global-head-info'>
				<div className='global-head-title'>
	               <Typography variant='h2'>{t('insights')}</Typography>
				</div>
			</div>
			<div className='global-head-action'>
				<Button className="download-btn" onClick={props.callApis}><RefreshIcon /></Button>
				{/* <Button className='download-btn'>
					<DownloadIcon />
				</Button> */}
			</div>
		</div>
	);
};

export default Header;
