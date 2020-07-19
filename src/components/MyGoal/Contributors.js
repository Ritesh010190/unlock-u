import React, { Fragment } from 'react';
import { Avatar, Button } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { getLocalStorageItem } from '../../services/StorageService';
import { getUserName } from '../../config/utils';
import ContributorsList from './ContributorsList';

export default function Contributors(props) {
	const { type, contributors } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	return (
		<div className="contributors-avatar-group">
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
			<ContributorsList okr={okr} contributors={okr.contributors} />
		</div>
	);
}
