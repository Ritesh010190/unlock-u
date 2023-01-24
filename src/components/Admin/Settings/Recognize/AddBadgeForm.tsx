import React, { Fragment, useRef } from 'react';
import {
	Badge,
	Box,
	Button,
	ClickAwayListener,
	FormControl,
	FormControlLabel,
	FormLabel,
	Grid,
	Link,
	List,
	ListItem,
	Switch,
	TextField,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddStatusIcon, ErrorIcon } from '../../../../config/svg/formElementIcons';
import { DeleteIcon, RewardsIcon } from '../../../../config/svg/CommonSvg';
import UploadIcon from '../../../../images/upload-img-new.svg';
import { BottomArrowIcon, TickCircleIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { Skeleton } from '@material-ui/lab';
import AvatarEditor from 'react-avatar-editor';

export const AddBadgeForm: React.FC<any> = (props: any) => {
	const { showImageEditor, image } = props;
	console.log(image, props)
	const { t } = useTranslation();
	const [openAllowPost, setOpenAllowPost] = React.useState<Boolean>(false);
	const inputFileRef = useRef<HTMLInputElement>(null);
	const preventDefault = (event: any) => event.preventDefault();
	/**
	 * handle uploaded browse file
	 */
	const handleFileChange = async (e: any) => {
		const file = e.target.files[0];
		e.target.value = '';
		const fSize = file.size;
	};
	const handleAllowPostDropdown = () => {
		setOpenAllowPost((prev: Boolean) => !prev);
	};
	const handleRatingClickAway = () => {
		setOpenAllowPost(false);
	};
	return (
		<Box className='drawer-add-badge'>
			<form className='drawer-form-fields' noValidate autoComplete='off'>
				{/* <Box className='drawer-input-field'>
					<Box className='role-status-field'>
						<Grid component='label' container alignItems='center' spacing={1}>
							<Grid item>{t('Badge')}</Grid>
							<Grid item>
								<Box>
									<Switch
										id='roleStatus'
										name='isActive'
										//checked={cloneObj.isActive}
										//onChange={handleCloneForm}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
						</Grid>
					</Box>
				</Box> */}
				<Box className='drawer-input-field'>
					<TextField
						fullWidth
						className='field-col1 helperText-bottom'
						label={
							<Fragment>
								<RewardsIcon />
								{t('Badge Name')}
							</Fragment>
						}
						placeholder={t('Enter Name')}
						name='formName'
						//value={''}
						//onChange={}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{ 'aria-label': t('Enter Name'), disableUnderline: true }}
						//error={ ''}
						helperText={
							<>
								<ErrorIcon />
								Please add Badge Name
							</>
						}
					/>
				</Box>
				<Box className='drawer-input-field recognize-badge-upload'>
					{/* <input ref={inputFileRef} type='file' style={{ display: 'none' }} onChange={handleFileChange} /> */}
					<Box className='bulk-user-content'>
						<Box className='upload-file helperText-bottom' onClick={() => showImageEditor(true)}>
							<Box className='upload-file-inner'>
								<Box className='recognize-badge-box'>
									<Box className='recognize-badge-icon'>
										<Skeleton animation={false} variant='circle' width={100} height={100}>
											<Badge
												anchorOrigin={{
													vertical: 'bottom',
													horizontal: 'right',
												}}
												className={'badge-anchor-bottom'}
											></Badge>
										</Skeleton>
									</Box>
									<Skeleton animation={false} width='60%'>
										<Typography>.</Typography>
									</Skeleton>
									<Skeleton animation={false} width='40%'>
										<Typography>.</Typography>
									</Skeleton>
								</Box>
								<Box className='recognize-badge-box'>
									<AvatarEditor
										image={
											props.image ? props.image : 'https://dummyimage.com/600x400/000/fff'
										}
										width={150}
										height={150}
										border={0}
										borderRadius={150}
										rotate={0}
										disableBoundaryChecks={false}
										// @ts-expect-error
										disableHiDPIScaling={false}
										id='team-logo'
										className={'upload-canvas'}
									/>
									
								</Box>

								<Typography variant='h4'>
									<Link id={'browse-btn'} href='#' onClick={preventDefault}>
										{t('UsersBulkUploadBrowseFile')}
									</Link>
								</Typography>
							</Box>
							<Typography className='error-field'>
								<ErrorIcon />
								{t('Please upload badge image')}
							</Typography>
						</Box>
						<Box className='note-box'>
							<Typography variant='body1' className='short-des-text'>
								<strong>{t('RoleEditNote')}:</strong> {t('Transparent PNG images of 150px X 150px are acceptable.')}
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box className='drawer-input-field'>
					<Box className='field-col1'>
						<FormLabel>
							<TickCircleIcon />
							{t('Allow post by')}
						</FormLabel>
						<Box className={`custom-dropdown custom-type-dropdown-top ${openAllowPost ? 'active' : ''}`}>
							<OKRButton
								className={'dropdown-button button-placeholder'}
								text={'- Select -'}
								icon={<BottomArrowIcon />}
								handleClick={() => handleAllowPostDropdown()}
							></OKRButton>
							{openAllowPost && (
								<ClickAwayListener onClickAway={handleRatingClickAway}>
									<Box className='ques-type-dropdown'>
										<List component='div' disablePadding>
											<ListItem component='div'>
												<Typography>{'All'}</Typography>
											</ListItem>
											<ListItem component='div'>
												<Typography>{'Manager'}</Typography>
											</ListItem>
										</List>
									</Box>
								</ClickAwayListener>
							)}
						</Box>
					</Box>
				</Box>
				<Box className='drawer-input-field'>
					<Box className='role-status-field'>
						<Grid component='label' container alignItems='center' spacing={1}>
							<Grid item>
								<AddStatusIcon />
								{t('statusLabel')}
							</Grid>
							<Grid item>
								<Box>
									<Switch
										id='roleStatus'
										name='isActive'
										//checked={cloneObj.isActive}
										//onChange={handleCloneForm}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
						</Grid>
					</Box>
				</Box>
			</form>
		</Box>
	);
};
