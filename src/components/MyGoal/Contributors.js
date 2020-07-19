import React, { Fragment } from 'react';
import { Avatar, Button } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { ContributorAddIcon } from '../../config/svg/MyGoalSvg';
import { getLocalStorageItem } from '../../services/StorageService';
import { getUserName } from '../../config/utils';

export default function Contributors(props) {
	const { type, contributors } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	return (
		<Fragment>
			{type === 'list' && (
				<Avatar
					alt={`${userDetail.firstName} userDetail.lastName`}
					src={userDetail.imagePath ? userDetail.imagePath : ''}
					className='contributor-owner'
				></Avatar>
			)}
			{contributors && (
				<AvatarGroup max={3} className='contributor-list'>
					{contributors.map((item) =>
						item && item.imagePath ? (
							<Avatar
								key={`contributor${item.employeeId}`}
								alt={`${item.firstName} item.lastName`}
								src={item.imagePath ? item.imagePath : ''}
							/>
						) : (
							<Avatar key={`contributor${item.employeeId}`}>{getUserName(item)}</Avatar>
						)
					)}
				</AvatarGroup>
			)}
			{(type === 'list' || type === 'key') && (
				<Button className='add-btn2'>
					<ContributorAddIcon />
				</Button>
			)}
		</Fragment>
	);
}
