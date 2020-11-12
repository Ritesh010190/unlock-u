import React, { Fragment, useState, useEffect } from 'react';
import { Button, Typography, InputBase, Tooltip } from '@material-ui/core';
import { FitToScreenIcon } from '../../../config/svg/ActionSvg';
import { AddIconSvg, SearchIcon } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';

export default function OrgHeader(props) {
	const { filterSearchValue } = props;
	const { t } = useTranslation();
	const [searchValue, setSearchValue] = useState('');
	const handleChange = (e) => {
		filterSearchValue(e.target.value);
		setSearchValue(e.target.value);
	};

	const searchClicked = (e) => {
		if (e.key === 'Enter') {
			setSearchValue('');
		}
	};

	const [scrolled, setScrolled] = useState(false);

	const handleScroll = () => {
		const offset = window.scrollY;
		if (offset > 0) {
			setScrolled(true);
		} else {
			setScrolled(false);
		}
	};
	useEffect(() => {
		window.addEventListener('scroll', handleScroll);
	});

	let x = ['navbar'];
	if (scrolled) {
		x.push('scrolled');
	}

	return (
			<div className={x.join(' ')}>
				<div className='global-header'>
					<div className='global-head-info'>
						<Fragment>
							<div className='global-head-title'>
								<Typography variant='h2'>{t('organizationLabel')}</Typography>
							</div>
						</Fragment>
					</div>
					<div className='global-head-action'>
						<div className='search-btn'>
							<div className='search-icon'>
								<SearchIcon />
							</div>
							<InputBase
								placeholder='Search…'
								value={searchValue}
								onChange={(e) => handleChange(e)}
								onKeyDown={(e) => searchClicked(e)}
								inputProps={{ 'aria-label': 'search' }}
							/>
						</div>
						{/* <Button className='download-btn' color='primary'>
							<DownloadIcon />
						</Button> */}
						<Button className='add-btn' color='primary' onClick={() => props.openDrawer('addOrg', t('createOrganization'))}>
							<AddIconSvg />
						</Button>
						<div className='fit-screen-action'>
							<Tooltip title={'Zoom to Fit'} arrow>
								<Button className='fit-to-screen-icon' onClick={() => props.zoomFit(0.75, 500)}>
									<FitToScreenIcon />
								</Button>
							</Tooltip>
						</div>
					</div>
				</div>
			</div>
	);
}
