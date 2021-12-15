import * as React from 'react';
import { Drawer, Button, Box, Typography, FormControl, InputLabel, Tabs, Tab, List, ListItem } from '@material-ui/core';
import Select from 'react-select';
import LinearLoader from '../../Common/Loader';

// interface AddUserDrawerProps {
//     handleDrawerClose?: (event: any) => void;
//     handleSaveClick?: (event: any) => void;
//     handleCancelClick?: (event: any) => void;
//     handleSearchTextBox?: (event: any) => void;
//     handleAddUserNextClick?: (event: any) => void;
//     searchTxt?: string;
//     t?: any;
//     userList?: [],
// }

const AddUserDrawer: React.FC<any> = (props) => {
	const {
		handleSearchTextBox,
		searchTxt,
		employeeList,
		handleAddUserNextClick,
		userList,
		t,
		selectedUserList,
		handleDeleteUser,
	} = props;

	const [loader, setLoader] = React.useState<boolean>(true);

	React.useEffect(() => {
		userList.length && setLoader(false);
	}, [userList]);

	return (
		<React.Fragment>
			<Tabs className='admin-tabs drawer-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={t('addUsersLabel')} value={0} />
			</Tabs>
			{loader && <LinearLoader data={userList.length > 0} />}
			<Box className='drawer-tabs-panel'>
				<Box className='users-fields'>
					<FormControl variant='outlined' style={{ width: '100%' }}>
						<InputLabel id='add-user-label'>{t('addUsers')}</InputLabel>
						<Select
							isMulti
							closeMenuOnSelect={false}
							options={userList}
							value={employeeList}
							placeholder={t('selectFromList')}
							onChange={props.onSelectEmployee}
						/>
					</FormControl>

					<Button onClick={handleAddUserNextClick}>Next</Button>
				</Box>
				<Box className='assigned-users-listing'>
					<Box className='userCount'>{selectedUserList.length > 0 && `(${selectedUserList.length} Users)`}</Box>
					<Box className='assigned-users-list-head'>
						<List component='ul' disablePadding>
							<ListItem className='user-col1'>
								<Typography variant='body2' className={'sortTitle'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('nameLabel')}</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='user-col2'>
								<Typography variant='body2' className={'sortTitle'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{'Email'}</span>
									</span>
								</Typography>
							</ListItem>
						</List>
					</Box>
					<Box className='assigned-users-list-content'>
						<List component='ul'>
							<ListItem className='user-col1'></ListItem>
							<ListItem className='user-col2'></ListItem>
						</List>
					</Box>

					{selectedUserList.length > 0 &&
						selectedUserList.map((item: any, index: number) => (
							<Box display='flex' key={index}>
								<Box>{item?.label}</Box>
								<Button onClick={(e) => handleDeleteUser(e, index)}>Delete</Button>
							</Box>
						))}
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default AddUserDrawer;
