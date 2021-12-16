import * as React from 'react';
import { Box, Typography, FormControl, Tabs, Tab, List, ListItem, Avatar } from '@material-ui/core';
import Select from 'react-select';
import { CrossIcon, SortingIcon } from '../svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { NoRecord } from '../CommonComponent/NoRecord';
import '../styles/userListing.scss';
import { InformationMessage } from '../CommonComponent/InformationMessage';
import LinearLoader from '../../Common/Loader';
import { getUserName } from '../../../config/utils';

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
		employeeList,
		handleAddUserNextClick,
		userList,
		t,
		selectedUserList,
		handleDeleteUser,
		handleSortData,
		customFilter,
	} = props;

	const [loader, setLoader] = React.useState<boolean>(true);

	React.useEffect(() => {
		userList.length && setLoader(false);
	}, [userList]);

	const formatOptionLabel = ({ value, label, emailId }: any) => (
		<div>
			{console.log(value, label, emailId)}
			<div>
				<b>{label}</b>
			</div>
			<div>{emailId}</div>
		</div>
	);

	return (
		<React.Fragment>
			<Tabs className='admin-tabs drawer-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={t('addUsersLabel')} value={0} />
			</Tabs>
			{loader && <LinearLoader data={userList.length > 0} />}
			<Box className='drawer-tabs-panel'>
				{/* <InformationMessage {...props} messageText={t('adduserInfoText')} /> */}
				<Box className='users-select-fields'>
					<FormControl variant='outlined'>
						<Select
							key={1}
							isMulti
							closeMenuOnSelect={false}
							options={userList}
							value={employeeList}
							formatOptionLabel={formatOptionLabel}
							placeholder={t('selectFromList')}
							onChange={props.onSelectEmployee}
							filterOption={customFilter}
						/>
					</FormControl>
					<Box className='action-btn'>
						<OKRButton
							disabled={!employeeList.length}
							className='btn-secondary'
							text={'Next'}
							handleClick={handleAddUserNextClick}
						/>
					</Box>
				</Box>
				{selectedUserList && selectedUserList.length ? (
					<Box className='users-listing'>
						<Box className='userCount'>
							<Typography variant='subtitle2'>
								{selectedUserList.length > 0 && `(${selectedUserList.length} Users)`}
							</Typography>
						</Box>
						<Box className='users-list-head'>
							<List component='ul' disablePadding>
								<ListItem className='user-col1'>
									<Typography variant='subtitle2' className={'sortTitle'}>
										<span className='sortable-label'>
											<span className='txt-wrap' onClick={() => handleSortData('label')}>
												{t('nameLabel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='user-col2'>
									<Typography variant='subtitle2' className={'sortTitle'}>
										<span className='sortable-label'>
											<span className='txt-wrap' onClick={(e) => handleSortData('emailId')}>
												{t('emailLabel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
							</List>
						</Box>
						<Box className='users-list-content'>
							{selectedUserList.length > 0 &&
								selectedUserList.map((item: any, index: number) => (
									<Box className='users-list-row' key={index}>
										<List component='ul' disablePadding>
											<ListItem className='user-col1'>
												<Avatar
													className='avatar-default'
													key={`user-icon-${item.employeeId}`}
													src={item.imagePath || ''}
												>
													{getUserName({
														firstName: item.firstName || '',
														lastName: item.lastName || '',
														fullName: item.label || '',
													})}
												</Avatar>
												<Box className='user-info'>
													<Typography variant='h4'>{item?.label}</Typography>
													<Typography variant='subtitle2'>{item.designation}</Typography>
												</Box>
											</ListItem>
											<ListItem className='user-col2'>
												<Typography variant='h4'>{item?.emailId}</Typography>
												<OKRButton
													icon={<CrossIcon />}
													className={'btn-cross'}
													handleClick={(e) => handleDeleteUser(e, index)}
												/>
											</ListItem>
										</List>
									</Box>
								))}
						</Box>
					</Box>
				) : (
					<NoRecord />
				)}
			</Box>
		</React.Fragment>
	);
};

export default AddUserDrawer;
