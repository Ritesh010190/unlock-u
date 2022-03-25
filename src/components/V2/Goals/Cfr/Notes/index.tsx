import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../NoRecord';
import NotesImg from '../../../../../images/no-found-notes.svg';
import { Box, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import { OKRButton } from '../../../../Common/OKRButton';
import { KebabIcon } from '../../../../../config/svg/CommonSvg';
import { PopperMenu } from '../../../../Admin/CommonComponent/PopperMenu';
import { DeleteIcon, EditIcon, TickIcon } from '../../../../Admin/svg/CommonSvgIcon';
import { ReadMore } from '../ReadMore';
import { AddText } from '../AddText';
import { useSnackbar } from 'notistack';
import { Enums } from '../../../../../config/enums';
import { DialogComponent } from '../../../../Admin/CommonComponent/DialogComponent';
import SfEditor from '../../../../Admin/CommonComponent/SfEditor/SfEditor';
import { toolbarTaggingSettings } from '../../../../Admin/CommonComponent/SfEditor/SfEditorEnum';
import { CancelIcon } from '../../../../../config/svg/Action';
import { getTime } from '../../../../../config/utils';

export const Notes: React.FC<any> = (props) => {
	const { tabSelected, okr, type, kr, placeholderText, notesCount, setNotesCount } = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const [showEditor, setShowEditor] = useState(false);
	const [savedId, setSavedId] = useState(0);
	const [notesContent, setNotesContent] = React.useState<string>('');
	const [editedNotesContent, setEditedNotesContent] = React.useState<string>('');
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const [clickedData, setClickedData] = useState({});
	const [editedNote, setEditedNote] = useState<any>({});
	const [openDeleteDialog, setOpenDeleteDialog] = React.useState<boolean>(false);
	const [editorErrorText, setEditorErrorText] = useState<any>('');
	const [notesAction, setnotesAction] = useState<any>('');

	React.useEffect(() => {
		getNotes();
	}, []);

	React.useEffect(() => {
		if (props.getNotesStatus === 'success' && props.notesList) {
			setNotesCount(props.notesList.length);
			setShowEditor(false);
		}
	}, [props.notesList]);

	React.useEffect(() => {
		if (showEditor === true) {
			setEditedNote({});
		}
	}, [showEditor]);

	const getNotes = () => {
		let data = '';
		if (type === 'okr') {
			data = `goalId=${okr.goalObjectiveId}&goalTypeId=1`;
		} else if (type === 'kr') {
			data = `goalId=${kr.goalKeyId}&goalTypeId=2`;
		}
		props.getNotes(data);
	};

	const handleClick = (event: any, data: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
		setClickedData(data);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
		setClickedData({});
	};

	const createNote = () => {
		let payLoad: any = {
			description: notesContent,
			goalTypeId: type === 'okr' ? 1 : 2,
			goalId: type === 'okr' ? okr.goalObjectiveId : kr.goalKeyId,
			assignedFiles: [],
			employeeTags: [],
		};
		if (editedNote.noteId) {
			payLoad = {
				description: editedNotesContent,
				noteId: editedNote.noteId,
				assignedFiles: [],
				employeeTags: [],
				isActive: true,
			};
		}
		saveNotes(payLoad);
	};
	const saveNotes = async (payload: any) => {
		if (
			payload.description.trim() === '' ||
			payload.description.trim() === '<p></p>' ||
			payload.description.trim() === '<p><br></p>'
		) {
			setEditorErrorText(t('notesRequired'));
			return false;
		}
		console.log(payload.description.getElementsByClassName('tagged-name'));
		return false;
		let response: any = {};
		if (editedNote.noteId) {
			response = await props.UpdateNotes(payload);
		} else {
			response = await props.addNotes(payload);
		}
		if (response.data.status === Enums.STATUS_SUCCESS) {
			//setSavedId();
			setNotesContent('');
			setEditedNotesContent('');
			setEditedNote({});
			enqueueSnackbar(response?.data?.messageList?.messageSuccess, {
				variant: 'success',
				autoHideDuration: 5000,
			});
			getNotes();
		} else {
			enqueueSnackbar(response?.data?.messageList.message, {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};
	const editNotes = (notes: any) => {
		handleClose();
		setEditedNote(notes);
		setShowEditor(false);
		setEditedNotesContent(notes.description);
	};
	const handleDeleteNote = (note: any) => {
		setEditedNote(note);
		setOpenDeleteDialog(!openDeleteDialog);
		handleClose();
		setEditedNotesContent('');
		setShowEditor(false);
		setnotesAction('delete');
	};
	const handleDialogCancelClick = (e: any, type: any) => {
		if (type === 1) {
			handleConfirmClick();
		}
		setOpenDeleteDialog(!openDeleteDialog);
		setEditedNote({});
		setnotesAction('');
	};

	const handleConfirmClick = async () => {
		let data = `noteId=${editedNote.noteId}`;
		const deleteTaskResponse = await props.deleteNotes(data);
		if (Boolean(deleteTaskResponse) && deleteTaskResponse.data.status === 200) {
			enqueueSnackbar(t('noteDeleted'), {
				variant: 'success',
				autoHideDuration: 5000,
			});
			getNotes();
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};
	return (
		<>
			<Box className='cfr-tab-inner-head'>
				<AddText
					{...props}
					tabSelected={tabSelected}
					showEditor={showEditor}
					setShowEditor={setShowEditor}
					showAvatar={false}
					placeholderText={t('notesPlaceholdarText')}
					setEditorText={setNotesContent}
					editorText={notesContent}
					handleSave={createNote}
					handleCancel={() => {
						setNotesContent('');
						setEditedNote({});
					}}
					errorMessage={t('notesRequired')}
					showHelpText={true}
				/>
				<Box className='count-head'>
					<Typography variant='body2'>
						{notesCount} {t('notesLabel')}
					</Typography>
				</Box>
			</Box>
			<Box className={`tab-panel-inner ${props.notesList && props.notesList.length > 0 ? ' ' : 'no-record-available'}`}>
				{props.notesList && props.notesList.length > 0 ? (
					<List className='cfr-list' disablePadding>
						{props.notesList.map((item: any, index: any) => (
							<ListItem className={`${savedId === item.noteId ? 'highlight' : ''}`}>
								<Box className='cfr-list-inner'>
									{editedNote.noteId && item.noteId === editedNote.noteId && notesAction !== 'delete' ? (
										<Box className={`add-cfr-text editor-visible`}>
											<Box className='cfr-editior-pane'>
												<Box className='cfr-control-section' id='rteImage'>
													<SfEditor
														{...props}
														enableTagging={true}
														toolbarSettings={toolbarTaggingSettings}
														placeholder={placeholderText}
														handleEditorChange={(value: string) => {
															setEditedNotesContent(value);
															setEditorErrorText('');
														}}
														value={item.description}
													/>
												</Box>
											</Box>
											<Box className='add-cfr-actions'>
												<>
													{editorErrorText !== '' ? (
														<p className='MuiFormHelperText-root Mui-error'>{editorErrorText}</p>
													) : (
														<></>
													)}
													<OKRButton
														className='add-cfr-cancel'
														icon={<CancelIcon />}
														handleClick={(e) => {
															e.preventDefault();
															e.stopPropagation();
															setEditedNote('');
															setEditedNote({});
															setEditorErrorText('');
														}}
													/>
													<OKRButton
														className={`add-cfr-save ${editedNotesContent.trim() === '' && 'btn-disabled'}`}
														icon={<TickIcon />}
														handleClick={(e: any) => {
															if (
																editedNotesContent.trim() === '' ||
																editedNotesContent.trim() === '<p></p>' ||
																editedNotesContent.trim() === '<p><br></p>'
															) {
																setEditorErrorText(t('notesRequired'));
															} else {
																createNote();
															}
														}}
													/>
												</>
											</Box>
										</Box>
									) : (
										<>
											<Box className='cfr-list-content'>
												<Box className='collapse-content'>
													<ReadMore text={item.description} isHtmlContent={true} />
												</Box>

												<Box className='timestamp'>
													<Typography variant='body2'>{getTime(item.createdOn)}</Typography>

													{item.isEdited ? <Typography variant='body2'>{t('editedLabel')}</Typography> : <></>}
												</Box>
											</Box>

											<OKRButton
												className={`menu-btn ${open ? '' : ''}`}
												handleClick={(e: any) => {
													handleClick(e, item);
												}}
												icon={<KebabIcon />}
											/>
										</>
									)}
								</Box>
							</ListItem>
						))}
					</List>
				) : (
					<NoRecord
						{...props}
						noRecordHead={t('noNotesHead')}
						noRecordMsg={t('noNotesMessage')}
						noRecordImg={NotesImg}
						noImgWidth={148}
					/>
				)}
				<PopperMenu
					anchorEl={anchorEl}
					open={open}
					handleClose={handleClose}
					popperClassName={'popper-menu popper-menu-type2 popper-cfr-menu'}
					{...props}
					children={
						<>
							<ListItem
								onClick={() => {
									editNotes(clickedData);
								}}
							>
								<ListItemAvatar>
									<EditIcon />
								</ListItemAvatar>

								<ListItemText primary={t('editNotes')} />
							</ListItem>
							<ListItem
								onClick={() => {
									handleDeleteNote(clickedData);
								}}
							>
								<ListItemAvatar>
									<DeleteIcon />
								</ListItemAvatar>
								<ListItemText primary={t('delete')} />
							</ListItem>
						</>
					}
				></PopperMenu>
			</Box>
			<DialogComponent
				module='information'
				modalOpen={openDeleteDialog}
				handleCloseModal={handleDialogCancelClick}
				matchString={Enums.DELETE_TEXT}
				message={t('deleteNote')}
			/>
		</>
	);
};
