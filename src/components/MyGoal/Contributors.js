import React, {useState} from 'react';
import { Avatar } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { getUserName, createUUID } from '../../config/utils';
import ContributorsList from './ContributorsList';
import { Fragment } from 'react';
import { getLocalStorageItem } from '../../services/StorageService';

export default function Contributors(props) {
	const { type, contributors, okr, hideList } = props;
	const [anchorEl, setAnchorEl] = useState(null);

  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
	return (
		<Fragment>
			<div
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup="true"
				className={
					contributors && contributors.length === 0
						? 'contributors-avatar-group no-contributors'
						: 'contributors-avatar-group'
				}
				onMouseEnter={handlePopoverOpen}
				onMouseLeave={handlePopoverClose}
			>
				{type === 'list' &&
					okr && [
						okr.imagePath ? (
							<Avatar
								alt={`${okr.firstName} ${okr.lastName}`}
								src={okr.imagePath ? okr.imagePath : ''}
								className='contributor-owner'
								key={`${createUUID()}`}
							></Avatar>
						) : (
							<Avatar key={`contributor${okr.employeeId}`}>{okr ? getUserName(okr) : ''}</Avatar>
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
				{okr && !hideList && <ContributorsList okr={okr} contributors={okr && contributors ? contributors : []} />}
			</div>
		</Fragment>
	);
}
