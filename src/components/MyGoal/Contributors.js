import React from 'react';
import { Avatar } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { getUserName, createUUID } from '../../config/utils';
import ContributorsList from './ContributorsList';
import { Fragment } from 'react';
import { getLocalStorageItem } from '../../services/StorageService';

export default function Contributors(props) {
	const { type, contributors, okr } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	return (
		<Fragment>
			<div
				className={contributors && contributors.length === 0 ? 'contributors-avatar-group no-contributors' : 'contributors-avatar-group'}
			>
				{type === 'list' &&
					okr && [
						okr.imagePath ? (
							<Avatar
								alt={`${okr.firstName} ${okr.lastName}`}
								src={
									userDetail && userDetail.imagePath && userDetail.imagePath.trim() !== ''
										? userDetail.imagePath
										: okr.imagePath
								}
								className='contributor-owner'
								key={`${createUUID()}`}
							></Avatar>
						) : (
							<Avatar key={`contributor${okr.employeeId}`}>{getUserName(okr)}</Avatar>
						),
					]}
				{contributors && (
					<AvatarGroup max={3} className='contributor-list'>
						{contributors.map((item) => [
							item && [
								item.imagePath ? (
									<Avatar
										className={contributors.length <= 3 ? 'removeBlue' : ''}
										key={`contributor${item.employeeId}_${createUUID()}`}
										alt={`${item.firstName} item.lastName`}
										src={item.imagePath}
									/>
								) : (
									<Avatar
										className={contributors.length <= 3 ? 'removeBlue' : ''}
										key={`contributor${item.employeeId}`}
									>
										{getUserName(item)}
									</Avatar>
								),
							],
						])}
					</AvatarGroup>
				)}
				{okr && <ContributorsList okr={okr} contributors={okr && contributors ? contributors : []} />}
			</div>
		</Fragment>
	);
}
