import React, { useState, useEffect, Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { IconButton, Drawer, Tab, Tabs } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import ChangePassword from './ChangePassword';
import UpdateProfile from './UpdateProfile';
import '../../styles/profile.scss';
import LinearLoader from '../Common/Loader';
import AlertDialog from '../Common/Dialog';
import { ImageEditor } from './ImageEditor';
import { isModulePermission } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';
import { AZURE_Created_domains } from '../../config/constant';

export default function Profile(props) {
	const { open, setProfileOpen, userData } = props;
	const [value, setValue] = useState(0);
	const [loader, setLoader] = useState(false);
	const [profileDetail, setProfileDetail] = useState({});
	const [formDataUpdated, setFormDataUpdated] = useState(false);
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '' });
	const [isImageEditor, setIsImageEditor] = useState(false);
	const { t } = useTranslation();
	const [isChangePwdVisible, setChangePwdVisible] = useState(false);

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			setProfileOpen(false);
			showImageEditor(e, false);
		}
		setModalProps({ open: false, type: '', message: '', module: '' });
	};

	useEffect(() => {
		isChangePasswordEnable();
		setLoader(true);
		props.getProfile('').then((response) => {
			if (response && response.data && response.data.entity) {
				setProfileDetail(response.data.entity);
				setLoader(false);
			}
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleDrawerConfirmation = (event) => {
		if (formDataUpdated) {
			setModalProps({
				open: true,
				type: 'closeDrawer',
				message: t('unSavedItemAlert'),
				module: 'profile',
			});
		} else {
			setProfileOpen(false);
			showImageEditor(event, false);
		}
	};

	const showImageEditor = (event, open) => {
		setIsImageEditor(open);
	};

	const isChangePasswordEnable = () => {
		const userDetailsString = getLocalStorageItem('userDetail');
		if (userDetailsString) {
			var userDetail = JSON.parse(userDetailsString);
			var domain = userDetail.emailId.substring(userDetail.emailId.lastIndexOf('@') + 1);
			AZURE_Created_domains.filter((string) => {
				if (string.toLowerCase().includes(domain)) {
					setChangePwdVisible(true);
				}
			});
		}
	};

	return (
		<Fragment>
			<Drawer
				open={open}
				anchor='right'
				className='okr-drawer'
				onEscapeKeyDown={handleDrawerConfirmation}
				onBackdropClick={handleDrawerConfirmation}
			>
				{loader && <LinearLoader />}
				{isImageEditor && isModulePermission(6, 'Profile', 'Edit Profile') ? (
					<div className='okr-drawer-area'>
						<ImageEditor
							{...props}
							setModalProps={setModalProps}
							handleDrawerConfirmation={handleDrawerConfirmation}
							setFormDataUpdated={setFormDataUpdated}
							showImageEditor={showImageEditor}
							profileDetail={profileDetail}
							setProfileDetail={setProfileDetail}
						/>
					</div>
				) : (
					<Fragment>
						<IconButton className='drawer-close-btn' onClick={() => handleDrawerConfirmation()}>
							<RightArrowIcon />
						</IconButton>

						<div className='okr-drawer-area'>
							<div className='drawer-head'>
								<Tabs
									value={value}
									onChange={(e, value) => setValue(value)}
									TabIndicatorProps={{ style: { background: '#39A3FA' } }}
									textColor='primary'
									className='drawer-tabs'
									centered
								>
									<Tab key={'UpdateProfile'} label={t('updateProfile')} />
									{isModulePermission(6, 'Profile', 'Edit Profile')  && (
										<Tab key={'ChangePassword'} label={t('changePassword')} />
									)}
									{/* {isModulePermission(6, 'Profile', 'Edit Profile') && isChangePwdVisible && (
										<Tab key={'ChangePassword'} label={t('changePassword')} />
									)} */}
								</Tabs>
							</div>
							<div className='okr-drawer-content' id='custom-scroll'>
								<div className='okr-drawer-content-inner'>
									<div className='okr-drawer-form-area'>
										{value === 0 ? (
											profileDetail &&
											profileDetail.firstName && (
												<UpdateProfile
													{...props}
													{...profileDetail}
													setProfileOpen={setProfileOpen}
													userData={userData}
													setLoader={setLoader}
													setModalProps={setModalProps}
													setFormDataUpdated={setFormDataUpdated}
													setProfileDetail={setProfileDetail}
													showImageEditor={showImageEditor}
												/>
											)
										) : (
											<ChangePassword
												{...props}
												setProfileOpen={setProfileOpen}
												setLoader={setLoader}
												setModalProps={setModalProps}
												setFormDataUpdated={setFormDataUpdated}
											/>
										)}
									</div>
								</div>
							</div>
						</div>
					</Fragment>
				)}
			</Drawer>

			{modalProps.open && (
				<AlertDialog
					module={modalProps.module ? modalProps.module : 'user'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
}
