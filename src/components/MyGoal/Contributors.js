import React from 'react';
import { Avatar } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { getUserName } from '../../config/utils';
import ContributorsList from './ContributorsList';
import { Fragment } from 'react';

export default function Contributors(props) {
	const { type, contributors, okr } = props;

	return (
		<Fragment>
			{contributors.length > 0 ? (
				<div className='contributors-avatar-group'>
					{type === 'list' && okr && (
						<Fragment>
							{okr.imagePath ? (
								<Avatar
									alt={`${okr.firstName} okr.lastName`}
									src={okr.imagePath ? okr.imagePath : ''}
									className='contributor-owner'
								></Avatar>
							) : (
								<Avatar key={`contributor${okr.employeeId}`}>{okr ? getUserName(okr) : ''}</Avatar>
							)}
						</Fragment>
					)}
					{contributors && (
						<AvatarGroup max={3} className='contributor-list'>
							{contributors.map((item) => (
								<Fragment>
									{item && item.imagePath && (
										<Fragment>
											{item.imagePath ? (
												<Avatar
													key={`contributor${item.employeeId}`}
													alt={`${item.firstName} item.lastName`}
													src={item.imagePath ? item.imagePath : ''}
												/>
											) : (
												<Avatar key={`contributor${item.employeeId}`}>{getUserName(item)}</Avatar>
											)}
										</Fragment>
									)}
								</Fragment>
							))}
						</AvatarGroup>
					)}
					{okr && <ContributorsList okr={okr} contributors={okr ? contributors : []} />}
				</div>
			) : (
				''
			)}
		</Fragment>
	);
}
