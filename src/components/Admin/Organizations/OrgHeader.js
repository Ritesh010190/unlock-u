import React, { Fragment } from 'react';
import { Button, Typography } from '@material-ui/core';
import { DownloadIcon, SearchIcon, AddIconWhite } from '../../../config/svg/MyGoalSvg';

export default function OrgHeader(props) {
	/** get class based on organization data length */
	const getClass = () => {
		if (props.listOrgResult && props.listOrgResult.length > 0) {
			return 'global-header';
		} else if (props.listOrgSuccess) {
			return 'no-data-header';
		}
		return '';
	};

	return (
		<Fragment>
			<div className={getClass()}>
				<div className='global-head-info'>
					<Fragment>
						<div className='global-head-title'>
							<Typography variant='h2'>Organizations</Typography>
						</div>
						<div className='global-head-link'></div>
					</Fragment>
				</div>
				<div className='global-head-action'>
					<Button className="search-btn" color='primary'>
						<SearchIcon />
					</Button>
					<Button className='download-btn' color='primary'>
						<DownloadIcon />
					</Button>
					<Button className='add-btn' color='primary' onClick={() => props.openDrawer('addOrg', 'Create Organization')}>
						<AddIconWhite />
					</Button>
				</div>
			</div>
		</Fragment>
	);
}
