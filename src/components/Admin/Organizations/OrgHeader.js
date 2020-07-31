import React, { Fragment } from 'react';
import { Button, Typography } from '@material-ui/core';
import { DownloadIcon, SearchIcon, AddIcon } from '../../../config/svg/MyGoalSvg';

export default function OrgHeader(props) {
	/** get class based on organization data length */
	const getClass = () => {
		if (props.listOrgResult && props.listOrgResult.length > 0) {
			return 'my-goal-head';
		} else if (props.listOrgSuccess) {
			return 'no-goal-head';
		}
		return '';
	};

	return (
		<Fragment>
			<div className={getClass()}>
				<div className='goal-head-info'>
					<Fragment>
						<div className='goal-head-title'>
							<Typography variant='h2'>Organization</Typography>
						</div>
						<div className='goal-head-link'></div>
					</Fragment>
				</div>
				<div className='goal-head-action'>
					<Button color='primary'>
						<SearchIcon />
					</Button>
					<Button className='download-btn' color='primary'>
						<DownloadIcon />
					</Button>
					<Button className='add-btn' color='primary'>
						<AddIcon />
					</Button>
				</div>
			</div>
		</Fragment>
	);
}
