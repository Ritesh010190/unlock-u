import { Box } from '@material-ui/core';
import React, { Fragment, useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import AddUserDrawer from '../../AddRolePermission/AddUserDrawer';
import { MainDrawer } from '../../CommonComponent/MainDrawer';
import moment from 'moment';
import { useSnackbar } from 'notistack';
import _ from 'lodash';
import { Enums } from '../../../../config/enums';
import ImageEditor from '../ImageEditor';
import { EditOrganizationForm } from './EditOrganizationForm';
import { DialogComponent } from '../../CommonComponent/DialogComponent';
import AvatarEditor from 'react-avatar-editor';
import { createUUID } from '../../../../config/utils';

export const EditOrganization: React.FC<any> = (props) => {
	const { openEditOrgDrawer, handleClose, getCyclesData, cycleMasterData, parentOrganisation, getCheckinMasterData } =
		props;
	const { t } = useTranslation();
	const [selectedAddNewUserTab, setselectedAddNewUserTab] = useState<any>(0);
	const [openUserDrawer, setOpenUserDrawer] = useState<boolean>(false);
	const [assignedUser, setAssignedUser] = useState<any>([]);
	const [assignedUsersCopy, setAssignedUsersCopy] = useState<any>([]);
	const [selectedUserList, setSelectedUserList] = useState<any>([]);
	const [modalOpen, setModalOpen] = useState(false);
	const [formEdited, setFormEdited] = useState<boolean>(false);
	const [userList, setUserList] = useState<any>([]);
	const { enqueueSnackbar } = useSnackbar();
	const [employeeList, setEmployeeList] = useState<any>([]);
	const [sortOrder, setSortOrder] = useState<any>('asc');
	const [currentSort, setCurrentSort] = useState<any>('');
	const [originalList, setOriginalList] = useState<any>([]);
	const [searchEmployeeText, setSearchEmployeeText] = useState<any>('');
	const [isImageEditor, setIsImageEditor] = useState(false);
	const [showLoader, setShowLoader] = useState(false);
	const [cycleList, setCycleList] = useState([]);
	const [checkinVisiblityList, setCheckinVisiblityList] = useState([]);
	const [selectedCheckinVisiblityOption, setSelectedCheckinVisiblityOption] = useState<any>({});
	const [checkinsVisible, setCheckinsVisible] = useState(false);
	const [selectedCycle, setSelectedCycle] = useState({});
	const [organisationDetails, setOrganisationDetails] = useState<any>({});
	const [orgOriginalData, setOrgOriginalData] = useState<any>({});
	const [selectedDate, setDate] = useState(moment('2020-12-12'));
	const [errors, setErrors] = useState<any>({});
	const [userFormEdited, setUserFormEdited] = useState<boolean>(false);

	//== ====Upload Logo Functions==== ==//
	const [uploadingPic, setUploadingPic] = useState(false);
	const avatarEditorRef = useRef<AvatarEditor>(null);
	const [imageName, setImageName] = useState('');
	const [image, setImage] = useState<any>(null);
	const [formError, setFormError] = useState({});
	const [teamData, setTeamData] = useState({ imagePath: '', imageName: '' });
	const [uploadedImage, setUploadedImage] = useState('');
	const [zeroNotAllowed, setZeroNotAllowed] = useState<boolean>(false);
	const [cadenceDaysError, setCadenceDaysError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});
	const [emailPlanningPeriodError, setEmailPlanningPeriodError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});
	const [emailExecutionPeriodError, setEmailExecutionPeriodError] = useState<any>({
		error: '',
		helperText: '',
		type: '',
	});

	useEffect(() => {
		props.getParentOrganization();
	}, []);

	const showImageEditor = (open: any) => {
		setIsImageEditor(open);
	};

	const updateImageDataImagePath = (formData: any, imageBase64: any) => {
		if (formData && imageBase64) {
			formData && setTeamData({ ...teamData, imagePath: formData });
			imageBase64 && setUploadedImage(imageBase64);
			let data = { ...organisationDetails };
			data.logoImagePath = imageBase64;
			setOrganisationDetails(data);
		} else {
			setTeamData({ ...teamData, imagePath: '' });
			setUploadedImage('');
		}
	};

	const updateImage = async (file: any, imageBase64: any) => {
		if (file && imageBase64) {
			const formData = new FormData();
			const name = imageName && !imageName.includes('svg') ? imageName : createUUID() + '.png';
			formData.append('formFile', file, name);
			updateImageDataImagePath(formData, imageBase64);
		} else {
			updateImageDataImagePath('', '');
			let org = organisationDetails;
			org.logoImagePath = '';
			setOrganisationDetails(org);
		}
		showImageEditor(false);
	};

	const DataURIToBlob = (dataURI: any) => {
		const splitDataURI = dataURI.split(',');
		const byteString = splitDataURI[0].indexOf('base64') >= 0 ? atob(splitDataURI[1]) : decodeURI(splitDataURI[1]);
		const mimeString = splitDataURI[0].split(':')[1].split(';')[0];

		const ia = new Uint8Array(byteString.length);
		for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);

		return new Blob([ia], { type: mimeString });
	};

	const handleImageEditiorClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		if (type === 'save') {
			setUploadingPic(true);
			setFormEdited(true);
			try {
				if (image && avatarEditorRef && avatarEditorRef.current) {
					const imageBase64 = avatarEditorRef.current?.getImageScaledToCanvas().toDataURL(image.type || 'image/png');
					const file = DataURIToBlob(imageBase64);
					updateImage(file, imageBase64);
				} else {
					updateImage('', '');
				}
			} catch (err) {
				setUploadingPic(false);
				// console.log(err);
			}
		} else {
			showImageEditor(false);
			setImage(parentOrganisation.logoImagePath);
		}
	};

	const handleFileChange = async (e: any, files: any) => {
		setFormError({});
		const file = files ? files : e.target.files[0];
		const fSize = file.size;
		const size = Math.round(fSize / 1024);
		const fileType = file.type;
		const format = ['image/jpg', 'image/svg+xml', 'image/png', 'image/jpeg'];
		if (size >= 1024) {
			setFormError({ fileSize: true });
		} else if (!format.includes(fileType.toLowerCase())) {
			setFormError({ fileType: true });
		} else {
			let fileData = { ...teamData, imageName: file.name, imagePath: file };
			fileData = files ? fileData : { ...teamData, imagePath: file };
			setFormError({});
			setTeamData(fileData);
		}
	};
	const uploadLogoHandler = async () => {
		if (teamData.imagePath) {
			const response = await props.uploadLogo(teamData.imagePath);
			if (Boolean(response) && response.data && response.data.entity) {
				setTeamData({ ...teamData, imagePath: response.data.entity });
				return response.data.entity;
			}
		}
	};
	//=================================//

	useEffect(() => {
		if (!cycleMasterData.length || !props.checkinMasterData.length) {
			setShowLoader(true);
			getCyclesData();
			getCheckinMasterData();
		} else {
			setShowLoader(false);
		}
	}, []);

	useEffect(() => {
		if (parentOrganisation.teamId && props.checkinMasterData.length) {
			let data = props.checkinMasterData.map((data: any) => {
				return {
					...data,
					label: data.checkInVisibilityName,
					value: data.checkInVisibilityId,
				};
			});
			let selectedCheckinOption = data.filter(
				(item: any) => item.checkInVisibilityId === parentOrganisation.checkInVisibilty
			);
			setCheckinVisiblityList(data);
			setSelectedCheckinVisiblityOption(selectedCheckinOption[0]);
		}
	}, [props.checkinMasterData, parentOrganisation]);

	useEffect(() => {
		if (parentOrganisation && parentOrganisation.teamId) {
			setOrganisationDetails(parentOrganisation);
			setOrgOriginalData(parentOrganisation);
			setCheckinsVisible(parentOrganisation.isChangeCheckInVisibilty);
			let updateList = [];
			updateList =
				parentOrganisation.assignedUsers.length > 0
					? parentOrganisation.assignedUsers.map((item: any) => {
							return { ...item, alreadyAssigned: true };
					  })
					: [];
			if (parentOrganisation.logoImagePath) {
				setImage(parentOrganisation.logoImagePath);
			}
			setDate(parentOrganisation.cycleStartDate);
			setAssignedUser(updateList);
			setAssignedUsersCopy(JSON.parse(JSON.stringify(updateList)));
		} else {
			setShowLoader(true);
		}
	}, [parentOrganisation]);

	useEffect(() => {
		if (cycleMasterData.length && parentOrganisation.teamId) {
			setShowLoader(false);
			let cycles = cycleMasterData.map((cycle: any) => {
				return {
					...cycle,
					label: cycle.cycleName,
					value: cycle.cycleId,
				};
			});
			let currentCycle = cycles.filter((item: any) => item.cycleId === parentOrganisation.cycleId);
			setCycleList(cycles);
			setSelectedCycle(currentCycle[0]);
		}
	}, [cycleMasterData, parentOrganisation]);

	const handleOrgSave = async () => {
		if (validateForm()) {
			if (organisationDetails?.cadenceDays === 0) {
				setZeroNotAllowed(true);
				setCadenceDaysError({
					error: t('zeroNotAllowedText'),
					helperText: t('zeroNotAllowedText'),
					type: 'cadenceDays',
				});

				return false;
			} else if (organisationDetails?.emailExecutionPeriod === 0 && organisationDetails?.isEmailExecutionPeriod) {
				setZeroNotAllowed(true);
				setEmailExecutionPeriodError({
					error: t('zeroNotAllowedText'),
					helperText: t('zeroNotAllowedText'),
					type: 'emailExecutionPeriod',
				});

				return false;
			}
			// else {
			// 	setZeroNotAllowed(false)
			// 	setCadenceDaysError({
			// 		error: '',
			// 		helperText: '',
			// 		type: '',
			// 	})
			// }
			setShowLoader(true);
			try {
				let data = organisationDetails;
				if (uploadedImage.length) {
					try {
						const logoDetails = await uploadLogoHandler();
						data.logoImagePath = logoDetails;
					} catch (err) {
						showApiMsgs(t('uploadingLogoError'), 'success');
					}
				}
				let usersList = [];
				if (assignedUsersCopy.length) {
					usersList = assignedUsersCopy.map((item: any) => {
						return { employeeId: item.employeeId, isActive: item.isRemoved ? false : true };
					});
				}

				let orgData = {
					teamId: organisationDetails.teamId,
					teamName: organisationDetails.teamName,
					teamHeadId: organisationDetails.teamHeadId,
					logoImagePath: organisationDetails.logoImagePath,
					cycleId: organisationDetails.cycleId,
					gracePeriod: organisationDetails.gracePeriod,
					cycleStartDate: organisationDetails.cycleStartDate,
					cadenceDays: organisationDetails.cadenceDays,
					emailPlanningPeriod: organisationDetails.emailPlanningPeriod,
					emailExecutionPeriod: organisationDetails.emailExecutionPeriod,
					isEmailPlanningPeriod: organisationDetails.isEmailPlanningPeriod,
					isEmailExecutionPeriod: organisationDetails.isEmailExecutionPeriod,
					assignedUsers: usersList,
					checkInVisibilty: organisationDetails.checkInVisibilty,
					isChangeCheckInVisibilty: organisationDetails?.isChangeCheckInVisibilty,
				};

				const response = await props.updateParentOrganisation(orgData);
				if (response && response.data.status === 200) {
					setShowLoader(false);
					showApiMsgs(t('orgUpdatedSuccess'), 'success');
					props.handleOrgUpdate();
					handleClose();
					if (
						response.data?.entity?.teamHeadId === 0 &&
						orgOriginalData.teamHeadId != response.data?.entity?.teamHeadId
					) {
						setTimeout(() => {
							showApiMsgs(t('unlockValetAddMsg'), 'success');
						}, 1000);
					}
				} else {
					const responseAPI = response.data.messageList;
					const keys = Object.keys(responseAPI);
					const messages = keys.map((item) => responseAPI[item]);
					showApiMsgs(`${messages}`, 'error');
					setShowLoader(false);
				}
			} catch (err) {
				setShowLoader(false);
				showApiMsgs(t('saveOrgFail'), 'error');
			}
		} else {
			return;
		}
	};

	/**
	 * Handle drawer actions
	 */
	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		event.preventDefault();
		if (type === 'save') {
			if (!formEdited) {
				handleClose();
				props.resetParentOrganisation();
			} else {
				handleOrgSave();
			}
		} else if (type === 'cancel' || type === 'close') {
			if (!formEdited) {
				handleClose();
				props.resetParentOrganisation();
			} else {
				setModalOpen(true);
			}
		}
	};
	/**
	 * Handle Role detail and Manage User tab change
	 * @param event HTML Event
	 * @param newValue Number
	 */
	const handleTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		setselectedAddNewUserTab(newValue);
		setAssignedUser(assignedUsersCopy);
	};

	const showApiMsgs = (msg: string, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 5000,
		});
	};

	const handleAddUserDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		if (type === 'save') {
			setAssignedUser([...assignedUser, ...selectedUserList]);
			setAssignedUsersCopy([...assignedUser, ...selectedUserList]);
			setOpenUserDrawer(!openUserDrawer);
			setFormEdited(true);
			setUserFormEdited(false);
			if (selectedUserList.length) {
				showApiMsgs(t('wellDoneMsg', { numberOfUser: selectedUserList.length }), 'success');
			}
		} else if (type === 'close') {
			if (userFormEdited) {
				setModalOpen(true);
			} else {
				setOpenUserDrawer(!openUserDrawer);
			}
		} else {
			setSelectedUserList(assignedUser);
			setOpenUserDrawer(!openUserDrawer);
		}
	};

	/**
	 * Handle when user click on any records
	 * @param selectedOptions Array
	 */
	const onSelectEmployee = (selectedOptions: any, actionMeta: any) => {
		setEmployeeList(selectedOptions);
	};

	/**Add users to list panel*/
	const handleAddUserNextClick = () => {
		let filterByEmp = userList.filter((user: any) => {
			return !employeeList.some((item: any) => item.employeeId === user.employeeId);
		});
		setUserFormEdited(true);
		let mergeList = [...employeeList, ...selectedUserList];
		setSelectedUserList(mergeList);
		setUserList(filterByEmp);
		setEmployeeList([]);
	};

	/**
	 * Handle delete from add user drawer
	 * @param event HTML Event
	 * @param index Number
	 */
	const handleAddUserDelete = (event: React.ChangeEvent<HTMLInputElement>, index: number) => {
		const allSelectedEmployee = [...selectedUserList];
		const originalListCopy = [...originalList];
		allSelectedEmployee.splice(index, 1);
		let removeSelectedRecords = originalListCopy.filter((x: any) => {
			return !allSelectedEmployee.some((t: any) => t.value === x.value);
		});
		setUserList(removeSelectedRecords);
		setSelectedUserList(allSelectedEmployee);
	};

	/**
	 * Handle sorting in user list drawer
	 * @param type string
	 */
	const handleSortData = (type: any) => {
		let list = _.orderBy(selectedUserList, [(user: any) => user[type].toLowerCase()], sortOrder);
		setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
		setCurrentSort(type === 'label' ? 'label' : 'email');
		setSelectedUserList(list);
	};

	/**
	 * Handle filter in add user drawer
	 * @param option Object
	 * @param searchText string
	 * @returns boolean
	 */
	const customFilter = (option: any, searchText: any) => {
		if (
			option.label.toLowerCase().includes(searchText.toLowerCase()) ||
			option.data.emailId.toLowerCase().includes(searchText.toLowerCase()) ||
			option.data.employeeId === parseInt(searchText)
		) {
			return true;
		}
	};

	/**
	 * Toggle assign user drawer
	 */
	const handleAssignModal = () => {
		setSortOrder('asc');
		setSearchEmployeeText('');
		setAssignedUser(assignedUser);
		setOpenUserDrawer(!openUserDrawer);
	};

	/**
	 * Handle user input in manage user drawer
	 * @param e HTML Event
	 */
	const searchUser = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = e.target;
		let originalAssignedUserList = [...assignedUsersCopy];
		setSearchEmployeeText(value);
		let filtered = originalAssignedUserList.filter((item: any) => {
			if (
				`${item.firstName} ${item.lastName}`.toLowerCase().includes(value.toLowerCase()) ||
				item.emailId.toLowerCase().includes(value.toLowerCase()) ||
				item.employeeId === parseInt(value)
			) {
				return item;
			}
		});
		setAssignedUser(filtered);
	};

	/**
	 * Fetch all users
	 */
	const fetchUsers = () => {
		const data = `pageIndex=0&pageSize=${Enums.MAX_USER_SIZE}`;
		props.getAllUsers(data);
	};

	/**
	 * fetch user if not avalable in store
	 */
	useEffect(() => {
		if (openUserDrawer && !props.fetchAllUserStatus) {
			if (!props.allUsers?.records?.length) {
				fetchUsers();
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [openUserDrawer]);

	useEffect(() => {
		if (openUserDrawer && props.allUsers?.records?.length) {
			let allUsersClone = JSON.parse(JSON.stringify(props.allUsers));
			const activeUser = allUsersClone.records.filter((user: any) => user.isActive);
			let filterByEmp = [];
			let updatedList = [];
			filterByEmp = activeUser.filter((user: any) => {
				return assignedUser.length ? !assignedUser.some((item: any) => item.employeeId === user.employeeId) : [];
			});
			updatedList = filterByEmp.map((item: any) => {
				return { ...item, label: `${item.firstName} ${item.lastName}`, value: item.employeeId };
			});
			setOriginalList(updatedList);
			setUserList(updatedList);
		}
		if (!openUserDrawer) {
			setSelectedUserList([]);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.allUsers, openUserDrawer]);

	const validateForm = () => {
		let isValidForm = true;
		if (organisationDetails.teamName === '') {
			isValidForm = false;
		}
		return isValidForm;
	};

	const handleOrganisationFieldsChange = (e: any) => {
		const { name, value } = e.target;
		if (e.target.value !== 0) {
			setZeroNotAllowed(false);
		}
		let organisation = { ...organisationDetails };
		organisation[name] = parseInt(value);
		setOrganisationDetails(organisation);
		setFormEdited(true);
	};

	const handleOrganisationToggleChange = (e: any) => {
		const { name, checked } = e.target;
		let organisation = { ...organisationDetails };
		organisation[name] = checked;
		setOrganisationDetails(organisation);
		setFormEdited(true);
	};

	const handleOrganisationFieldsBlur = (e: any) => {
		const { name, value } = e.target;
		let organisation = { ...organisationDetails };
		if (!value) {
			organisation[name] = 0;
		}
		setOrganisationDetails(organisation);
		setFormEdited(true);
	};

	const onCycleSelect = (value: any) => {
		setSelectedCycle(value);
	};

	const onCheckinSettingChange = (value: any) => {
		setSelectedCheckinVisiblityOption(value);
		setOrganisationDetails({
			...organisationDetails,
			checkInVisibilty: value[0].value,
			isChangeCheckInVisibilty:
				organisationDetails.checkInVisibilty === value[0].value ? organisationDetails.isChangeCheckInVisibilty : false,
		});
		setFormEdited(true);
	};

	const onDateChange = (date: any, value: any) => {
		setDate(date);
	};

	/**
	 * Handle alert dialog box
	 * @param e HTMLInputElement
	 * @param type Number
	 */
	const handleCloseAlertModal = (e: React.ChangeEvent<HTMLInputElement>, type: number) => {
		e.preventDefault();
		if (openUserDrawer) {
			if (type === 1) {
				setFormEdited(false);
				setOpenUserDrawer(false);
			}
			setModalOpen(false);
		} else {
			if (type === 1) {
				handleClose();
				props.resetParentOrganisation();
			}
			setModalOpen(false);
		}
	};

	const handleRemoveOrgHead = () => {
		let organisation = { ...organisationDetails };
		organisation.teamHeadName = '';
		organisation.teamHeadId = 0;
		organisation.teamHeadImage = '';
		setOrganisationDetails(organisation);
		setFormEdited(true);
	};

	const handleOrgHead = (user: any) => {
		let organisation = { ...organisationDetails };
		organisation.teamHeadName = `${user.firstName} ${user.lastName}`;
		organisation.teamHeadId = user.employeeId;
		organisation.teamHeadImage = user.imagePath;
		setOrganisationDetails(organisation);
		setErrors({});
		setFormEdited(true);
	};

	const handleDeleteLogo = () => {
		setImage('');
	};

	const handleOrgNameChange = (value: any) => {
		let organisation = { ...organisationDetails };
		organisation.teamName = value;
		setFormEdited(true);
		setOrganisationDetails(organisation);
	};

	/**
	 * Handle sorting for users in manage user listing
	 */
	const handleSortManageUsers = () => {
		let sortManageUserByFirstName = _.orderBy(assignedUser, [(user: any) => user.firstName.toLowerCase()], sortOrder);
		setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
		setAssignedUser(sortManageUserByFirstName);
	};

	return (
		<Fragment>
			<MainDrawer
				loader={showLoader}
				open={openEditOrgDrawer}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('manageOrganizationLabel')}
				children={
					<Box className='drawer-inner-content'>
						<EditOrganizationForm
							{...props}
							parentOrganisation={parentOrganisation}
							selectedDate={selectedDate}
							onDateChange={onDateChange}
							assignedUser={assignedUser}
							selectedAddNewUserTab={selectedAddNewUserTab}
							handleTabChange={handleTabChange}
							searchEmployeeText={searchEmployeeText}
							searchUser={searchUser}
							handleAssignModal={handleAssignModal}
							showImageEditor={showImageEditor}
							handleOrganisationFieldsChange={handleOrganisationFieldsChange}
							onCycleSelect={onCycleSelect}
							cycleList={cycleList}
							selectedCycle={selectedCycle}
							organisationDetails={organisationDetails}
							handleRemoveOrgHead={handleRemoveOrgHead}
							handleOrgHead={handleOrgHead}
							errors={errors}
							uploadedImage={uploadedImage}
							handleOrganisationFieldsBlur={handleOrganisationFieldsBlur}
							handleOrgNameChange={handleOrgNameChange}
							handleSortManageUsers={handleSortManageUsers}
							sortOrder={sortOrder}
							zeroNotAllowed={zeroNotAllowed}
							setZeroNotAllowed={setZeroNotAllowed}
							cadenceDaysError={cadenceDaysError}
							emailPlanningPeriodError={emailPlanningPeriodError}
							emailExecutionPeriodError={emailExecutionPeriodError}
							handleOrganisationToggleChange={handleOrganisationToggleChange}
							checkinVisiblityList={checkinVisiblityList}
							selectedCheckinVisiblityOption={selectedCheckinVisiblityOption}
							setCheckinsVisible={setCheckinsVisible}
							checkinsVisible={checkinsVisible}
							onCheckinSettingChange={onCheckinSettingChange}
						/>
					</Box>
				}
				saveButtonText={t('saveBtn')}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
			/>

			<MainDrawer
				open={openUserDrawer}
				transitionDuration={{ enter: 500, exit: 1000 }}
				children={
					<Box className='drawer-inner-content'>
						<AddUserDrawer
							t={t}
							userList={userList}
							onSelectEmployee={onSelectEmployee}
							handleAddUserNextClick={handleAddUserNextClick}
							selectedUserList={selectedUserList}
							employeeList={employeeList}
							handleAddUserDelete={handleAddUserDelete}
							handleSortData={handleSortData}
							sortOrder={sortOrder}
							customFilter={customFilter}
							currentSort={currentSort}
							noRecordMessage={t('addUserMsg')}
						/>
					</Box>
				}
				saveButtonText={t('saveBtn')}
				rightCloseBtn={true}
				isSaveButtonDisabled={!selectedUserList.length}
				drawerClassName={'main-drawer-panel main-drawer-subpanel'}
				handleDrawerClose={(event: any) => handleAddUserDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleAddUserDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleAddUserDrawerClose(event, 'cancel')}
			/>
			<MainDrawer
				open={isImageEditor}
				transitionDuration={{ enter: 500, exit: 1000 }}
				children={
					<Box className='drawer-inner-content'>
						<ImageEditor
							{...props}
							handleFileChange={handleFileChange}
							removeLogo={() => {}}
							setImage={setImage}
							image={image}
							avatarEditorRef={avatarEditorRef}
							handleDeleteLogo={handleDeleteLogo}
						/>
					</Box>
				}
				saveButtonText={t('saveBtn')}
				rightCloseBtn={true}
				drawerClassName={'main-drawer-panel main-drawer-subpanel'}
				handleDrawerClose={(event: any) => handleImageEditiorClose(event, 'close')}
				handleSaveClick={(event: any) => handleImageEditiorClose(event, 'save')}
				handleCancelClick={(event: any) => handleImageEditiorClose(event, 'cancel')}
			/>

			{modalOpen && (
				<DialogComponent
					module='information'
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseAlertModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
