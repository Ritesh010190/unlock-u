import React from 'react';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { Box, ClickAwayListener, Typography } from '@material-ui/core';
import { UserIcon } from '../../svg/CommonSvgIcon';
import { ErrorIcon, RoleIcon } from '../../svg/formElementIcons';
import { OKRButton } from '../../../Common/OKRButton';
import '../../styles/bulkUserEdit.scss';

export const ChangeReportingTo: React.FC<any> = (props) => {
	const {
		setOpenChangeReportingTo,
		checkedUser,
		t,
		selectedReportingTo,
		setSelectedReportingTo,
		reportingToOptions,
		confirmUpdate,
	} = props;
	return (
		<Box className='bulk-user-popover'>
			<Box className='connnector-icon'></Box>
			<ClickAwayListener onClickAway={() => setOpenChangeReportingTo(false)}>
				<Box className='change-role-popup'>
					<Box className='bulk-user-popup-head'>
						<Typography variant='h3'>{t('changeReportingLabel')}</Typography>
					</Box>
					<Box className='bulk-user-popup-content'>
						<Box className='selected-user-message'>
							<ErrorIcon />
							<Typography variant='body2'>{t('selectedUsersReportingMessage')}</Typography>
						</Box>
						<Box className='user-selected-info'>
							<UserIcon />
							<Typography>
								{checkedUser && checkedUser.length} {`${t('RoleListUsers')} ${t('selectedLabel')}`}
							</Typography>
						</Box>
						<Box className='user-role-dropdown'>
							<Box className='select-user-role'>
								<RoleIcon />
								<Typography>{t('reportingToLabel')}</Typography>
							</Box>
							<MultiSelect
								key={'rolesIdDropdown'}
								selectedOptions={selectedReportingTo}
								onSelectOption={(value: any) => {
									setSelectedReportingTo(value);
								}}
								optionsList={reportingToOptions}
								customFilter={(option: any, searchText: any) => {
									if (option.label.toLowerCase().includes(searchText.toLowerCase())) {
										return true;
									}
								}}
								noOptionsMessage={<NoSearchRecord />}
								fetchAsyncData={false}
								isSingleSelection={false}
								performSearch={() => {}}
								closeMenuOnSelect={true}
								labelTemplate={'onlyLabel'}
								isMulti={false}
								selectClassName={'user-role-dropdown'}
								selectClassNamePrefix={'user-role'}
								disableSearch={true}
							/>
						</Box>
					</Box>
					<Box className='bulk-user-popup-actions'>
						<OKRButton className='btn-link' text={t('cancel')} handleClick={() => setOpenChangeReportingTo(false)} />
						<OKRButton
							disabled={selectedReportingTo[0].employeeId <= 0}
							className='btn-primary'
							text={t('update')}
							handleClick={() => (selectedReportingTo ? confirmUpdate(selectedReportingTo) : {})}
						/>
					</Box>
				</Box>
			</ClickAwayListener>
		</Box>
	);
};
