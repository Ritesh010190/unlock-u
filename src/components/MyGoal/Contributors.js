import React, { useState } from 'react';
import { Avatar } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { getUserName, createUUID } from '../../config/utils';
import ContributorsList from './ContributorsList';
import { Fragment } from 'react';
import { getLocalStorageItem } from '../../services/StorageService';

export default function Contributors(props) {
	const { type, contributors, okr, hideList } = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState(false);

	const handlePopoverOpen = (event) => {
		setOpen(true);
		setAnchorEl(event.currentTarget);
	};

	const handlePopoverClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};

	return (
		<Fragment>
			<div
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup='true'
				className={
					contributors && contributors.length === 0
						? 'contributors-avatar-group no-contributors'
						: 'contributors-avatar-group'
				}
				onMouseOver={handlePopoverOpen}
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
										alt={`${item.firstName} ${item.lastName}`}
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
				{okr && (
					<ContributorsList
						okr={okr}
						open={open}
						setOpen={setOpen}
						anchorEl={anchorEl}
						setAnchorEl={setAnchorEl}
						contributors={okr && contributors ? contributors : []}
					/>
				)}
			</div>
		</Fragment>
	);
}
