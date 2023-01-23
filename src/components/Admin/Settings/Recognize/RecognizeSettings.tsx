import React, { Fragment, useRef, useState } from 'react';
import { Box, Chip, FormControlLabel, List, ListItem, Switch, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import rockStar from '../../../../images/rockstar.svg';
import teamPlayer from '../../../../images/team-player.svg';
import thankYou from '../../../../images/thank-you.svg';
import { SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/settings/recognizeSettings.scss';
import { MainDrawer } from '../../CommonComponent/MainDrawer';
import { RecognizeTemplateDrawer } from './RecognizeTemplateDrawer';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { OKRButton } from '../../../Common/OKRButton';
import { DeleteIcon, EditIcon } from '../../../../config/svg/CommonSvg';
import AvatarEditor from 'react-avatar-editor';
import ImageEditor from './ImageEditor';
import { createUUID } from '../../../../config/utils';

export const RecognizeSettings: React.FC<any> = (props: any) => {
	const { setOpenRecognizeDrawer, openRecognizeDrawer } = props;
	const { t } = useTranslation();

	const handleDrawerClose = (event: any, type: string) => {
		setOpenRecognizeDrawer(false);
	};

	//== ====Upload Logo Functions==== ==//

	const [isImageEditor, setIsImageEditor] = useState(false);
	const imagePath: any = '';
	const [uploadingPic, setUploadingPic] = useState(false);
	const avatarEditorRef = useRef<AvatarEditor>(null);
	const [imageName, setImageName] = useState('');
	const [image, setImage] = useState(imagePath);
	const [formError, setFormError] = useState({});
	const [teamData, setTeamData] = useState({ imagePath: '', imageName: '' });
	const [uploadedImage, setUploadedImage] = useState('');
	const [formEdited, setFormEdited] = useState<boolean>(false);

	const showImageEditor = (open: any) => {
		setIsImageEditor(open);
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
	const updateImageDataImagePath = (formData: any, imageBase64: any) => {
		if (formData && imageBase64) {
			formData && setTeamData({ ...teamData, imagePath: formData });
			imageBase64 && setUploadedImage(imageBase64);
			setImage(imageBase64);
		} else {
			setTeamData({ ...teamData, imagePath: '' });
			setUploadedImage('');
			setImage('');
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
		}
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
			try {
				if (image && avatarEditorRef && avatarEditorRef.current) {
					setFormEdited(true);
					const imageBase64 = avatarEditorRef.current?.getImageScaledToCanvas().toDataURL(image.type || 'image/png');
					const file = DataURIToBlob(imageBase64);
					updateImage(file, imageBase64);
				} else {
					updateImage('', '');
				}
				showImageEditor(false);
			} catch (err) {
				setUploadingPic(false);
				// console.log(err);
			}
		} else {
			showImageEditor(false);
			setImage(uploadedImage);
		}
	};

	return (
		<>
			<Box className='okr-list-panel-head'>
				<List component='ul'>
					<ListItem className='recognize-col1'>
						<Typography variant='body2' className='sort-title' id={'badge-name'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('badgeName')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col2'>
						<Typography variant='body2' className='sort-title' id={'category'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('categoryLevel')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col3'>
						<Typography variant='body2' className='sort-title' id={'allow-to-post-by'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('allowToPostBy')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col4'>
						<Typography variant='body2' className='sort-title' id={'status'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('statusLabel')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
				</List>
			</Box>
			<Box className='recognize-listing-area'>
				<Box className='recognize-listing-content'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Box className='recognize-badge-details'>
								<Box className='badge-icon'>
									<img src={rockStar} alt='Thank You' />
								</Box>
								<Box className='badge-name'>
									<Typography>Rockstar</Typography>
								</Box>
							</Box>
							<Box className='recognize-badge-actions'>
								<OKRButton icon={<EditIcon />} title={t('editLabel')} />
								<OKRButton icon={<DeleteIcon />} title={t('delete')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Box className='recognize-review-status'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col3'>
							<Typography variant='subtitle1'>Managers</Typography>
						</ListItem>
						<ListItem className='recognize-col4'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='isMyPostFilter' />} label={''} />
							</Box>
						</ListItem>
					</List>
				</Box>
				<Box className='recognize-listing-content'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Box className='recognize-badge-details'>
								<Box className='badge-icon'>
									<img src={thankYou} alt='Thank You' />
								</Box>
								<Box className='badge-name'>
									<Typography>Thank You</Typography>
								</Box>
							</Box>
							<Box className='recognize-badge-actions'>
								<OKRButton icon={<EditIcon />} title={t('editLabel')} />
								<OKRButton icon={<DeleteIcon />} title={t('delete')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Box className='recognize-review-status'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col3'>
							<Typography variant='subtitle1'>All</Typography>
						</ListItem>
						<ListItem className='recognize-col4'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='isMyPostFilter' />} label={''} />
							</Box>
						</ListItem>
					</List>
				</Box>
				<Box className='recognize-listing-content'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Box className='recognize-badge-details'>
								<Box className='badge-icon'>
									<img src={teamPlayer} alt='Thank You' />
								</Box>
								<Box className='badge-name'>
									<Typography>Team Player</Typography>
								</Box>
							</Box>
							<Box className='recognize-badge-actions'>
								<OKRButton icon={<EditIcon />} title={t('editLabel')} />
								<OKRButton icon={<DeleteIcon />} title={t('delete')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Box className='recognize-review-status'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col3'>
							<Typography variant='subtitle1'>Managers</Typography>
						</ListItem>
						<ListItem className='recognize-col4'>
							<Box className='status-switch'>
								<FormControlLabel control={<Switch name='isMyPostFilter' />} label={''} />
							</Box>
						</ListItem>
					</List>
				</Box>
			</Box>

			{openRecognizeDrawer && (
				<MainDrawer
					open={openRecognizeDrawer}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={t('recognition')}
					//loader={ratingFormLoader}
					children={
						<Box className='drawer-inner-content'>
							<RecognizeTemplateDrawer showImageEditor={showImageEditor} {...props} />
						</Box>
					}
					saveButtonText={t('addBtn')}
					rightCloseBtn={false}
					isSaveDraft={false}
					//isSaveButtonDisabled={loader}
					//isDraftButtonDisabled={loader}
					handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
					handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
					handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
				/>
			)}
			{isImageEditor && (
				<MainDrawer
					open={isImageEditor}
					transitionDuration={{ enter: 500, exit: 1000 }}
					children={
						<Box className='drawer-inner-content'>
							<ImageEditor
								{...props}
								imagePath={imagePath}
								handleFileChange={handleFileChange}
								removeLogo={() => {}}
								setImage={setImage}
								image={image}
								avatarEditorRef={avatarEditorRef}
								//handleDeleteLogo={handleDeleteLogo}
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
			)}
		</>
	);
};
