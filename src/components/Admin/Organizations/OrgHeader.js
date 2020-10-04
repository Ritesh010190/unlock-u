import React, { Fragment, useState } from 'react';
import { Button, Typography, InputBase, Tooltip } from '@material-ui/core';
import { DownloadIcon, SearchIcon, AddIconWhite } from '../../../config/svg/MyGoalSvg';
import { FitToScreenIcon } from '../../../config/svg/GlobalSvg';

export default function OrgHeader(props) {
	const { filterSearchValue } = props;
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

	return (
		<Fragment>
			<div className='global-header'>
				<div className='global-head-info'>
					<Fragment>
						<div className='global-head-title'>
							<Typography variant='h2'>Organizations</Typography>
						</div>
						<div className='global-head-link'></div>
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
					<Button className='add-btn' color='primary' onClick={() => props.openDrawer('addOrg', 'Create Organization')}>
						<AddIconWhite />
					</Button>
					<div className='fit-screen-action'>
						<Tooltip title={'Zoom to Fit'} arrow>
							<Button className='fit-to-screen-icon' onClick={() => props.zoomFit(0.6, 500)}>
								<FitToScreenIcon />
							</Button>
						</Tooltip>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
