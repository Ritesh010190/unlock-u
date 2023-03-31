import {
	Avatar,
	Box,
	FormControlLabel,
	FormLabel,
	List,
	ListItem,
	RadioGroup,
	Radio,
	Tooltip,
	Typography,
	ButtonGroup,
} from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { CrossIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { SearchUserPopover } from '../../Common/SearchUserPopover';
import { NameIcon, ReportingToIcon } from '../../../config/svg/formElementIcons';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { CheckInVisibilitySettings } from './CheckInVisibilitySettings';
import { getUserDetails } from '../../../config/utils';
import { useSnackbar } from 'notistack';

export const CheckInVisibilitySettingsDrawer: React.FC<any> = (props) => {
	const { openSettingDrawer, setOpenSettingDrawer } = props;
	const { t } = useTranslation();
	const [addUserAnchorEl, setAddUserAnchorEl] = useState<HTMLElement | null>(null);
	const [addUserOpen, setAddUserOpen] = React.useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const userDetail: any = getUserDetails();
	const [checkinSettingList, setCheckinSettingList] = React.useState<any>([]);
	const { enqueueSnackbar } = useSnackbar();

	const [pagingInfo, setPagingInfo] = useState<any>({
		pageIndex: 1,
		pageSize: 10,
		totalPages: 1,
		totalRecords: 0,
	});
	const handleAddUsersClick = (event: any) => {
		setAddUserAnchorEl(addUserAnchorEl ? null : event.currentTarget);
		setAddUserOpen(true);
	};
	useEffect(() => {
		setCheckinSettingList([
			{
				employeeId: userDetail.reportingTo,
				fullName: userDetail.reportingName,
				isReportingTo: true,
			},
		]);
		checkinSettingData();
	}, []);

	const checkinSettingData = async (pageIndex = 1, pageSize = 10) => {
		const response: any = await props.getCheckInSettingList(
			`employeeId=${userDetail.employeeId}&pageIndex=${pageIndex}&pageSize=${pageSize}`
		);
		if (Boolean(response) && response.data.status === 200) {
			setPagingInfo(response.data.pagingInfo);
			if (response.data.pagingInfo?.pageIndex === 1) {
				setCheckinSettingList(response.data.entityList);
			} else {
				if (response.data.entityList && response.data.pagingInfo?.pageIndex > 1) {
					setCheckinSettingList([...checkinSettingList, ...response.data.entityList]);
				} else if (response.data.entityList === null || response.data.entityList.length === 0) {
					setCheckinSettingList([]);
				}
			}
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};

	const saveCheckin = async () => {
		let postData: any = [];
		let list: any[] = checkinSettingList.forEach((data: any) => {
			if (data.isNew) {
				postData.push({ employeeId: data.employeeId });
			}
		});
		if (postData.length > 0) {
			const response: any = await props.saveCheckInSettingList(postData);
			if (Boolean(response) && response.data.status === 200) {
				checkinSettingData();
				setOpenSettingDrawer(false);
				const responseAPI = response.data.messageList;
				const keys = Object.keys(responseAPI);
				const messages = keys.map((item) => responseAPI[item]);
				enqueueSnackbar(messages, {
					variant: 'success',
					autoHideDuration: 5000,
				});
			} else {
				enqueueSnackbar(t('someErrorOccurred'), {
					variant: 'error',
					autoHideDuration: 5000,
				});
			}
		} else {
			setOpenSettingDrawer(false);
		}
	};

	const handleSettingDrawerAction = (event: any, type: string) => {
		if (type === 'save') {
			saveCheckin();
		} else {
			setOpenSettingDrawer(false);
		}
	};

	const deleteCheckin = async (data: any) => {
		const response: any = await props.deleteCheckInSettingList(`employeeId=${data.employeeId}`);
		if (Boolean(response) && response.data.status === 200) {
			checkinSettingData();
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(messages, {
				variant: 'success',
				autoHideDuration: 5000,
			});
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};
	return (
		<OKRDrawer
			open={openSettingDrawer}
			//loader={loader}
			transitionDuration={{ enter: 500, exit: 1000 }}
			drawerClassName={'main-drawer-panel main-drawer-titlepanel '}
			headerTitle={<>{t('checkInsVisibilitySettings')}</>}
			children={
				<Box className='drawer-inner-content'>
					<Box className='drawer-content-panel'>
						<CheckInVisibilitySettings
							{...props}
							checkinSettingList={checkinSettingList}
							setCheckinSettingList={setCheckinSettingList}
							pagingInfo={pagingInfo}
							checkinSettingData={checkinSettingData}
							deleteCheckin={deleteCheckin}
						/>
					</Box>
				</Box>
			}
			moreButton={false}
			handleDrawerClose={(event: any) => handleSettingDrawerAction(event, 'cancel')}
			handleSaveClick={(event: any) => handleSettingDrawerAction(event, 'save')}
			handleCancelClick={(event: any) => handleSettingDrawerAction(event, 'cancel')}
		/>
	);
};
