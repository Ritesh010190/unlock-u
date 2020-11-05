import React, { Fragment } from 'react';
import { InputLabel, List, ListItem, Button, Avatar, Typography } from '@material-ui/core';
import GlobalSearch from '../../Common/GlobalSearch';
import { getUserName } from '../../../config/utils';
import { CancelIcon } from '../../../config/svg/Action';
import { useTranslation } from 'react-i18next';

export default function AssignUser(props) {
	const { formData, onSelectedUser, removeUser } = props;
	const { t } = useTranslation();
	return (
		<Fragment>
			<InputLabel shrink htmlFor='employee-search'>
				{t('assignUser')}
			</InputLabel>
			<GlobalSearch module={'myGoal'} onSelectedUser={onSelectedUser} {...props} />

			{formData && formData.selectedUser && formData.selectedUser.length > 0 && (
				<div className='contributors-chip'>
					<List>
						{formData.selectedUser.map((item) => (
							<ListItem key={`assign_contributor_${item.employeeCode}`}>
								{item.imagePath ? <Avatar src={item.imagePath} /> : <Avatar>{getUserName(item)}</Avatar>}
								<Typography>{`${item.firstName} ${item.lastName}`}</Typography>
								<Button className='cancel-btn' onClick={() => removeUser(item)}>
									<CancelIcon />
								</Button>
							</ListItem>
						))}
					</List>
				</div>
			)}
		</Fragment>
	);
}
