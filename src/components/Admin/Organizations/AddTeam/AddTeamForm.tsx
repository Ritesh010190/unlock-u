import { Box, Tabs, Tab, Typography, Avatar, Collapse, Chip, TextField, FormLabel } from '@material-ui/core';
import React, { Fragment, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { TextInlineEdit } from '../../CommonComponent/TextInlineEdit';
import '../../styles/textInlineEdit.scss';
import { CameraIcon, CrossIcon, EditIcon, NoOrgImgIcon, SearchIcon } from '../../svg/CommonSvgIcon';
import { DropDownTreeComponent } from '@syncfusion/ej2-react-dropdowns';
import '../../../../../node_modules/@syncfusion/ej2-react-dropdowns/styles/material.css';

import { CheckInReminderIcon, ErrorIcon, LeaderIcon, TeamsIcon } from '../../svg/formElementIcons';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';

export const AddTeamForm: React.FC<any> = (props) => {
	const { selectedAddNewUserTab, handleTabChange } = props;
	const { t } = useTranslation();
	const [inlineEdit, setInlineEdit] = React.useState(false);
	const [open, setOpen] = React.useState(false);
	const handleClick = () => {
		setInlineEdit(true);
	};
	const footerref = React.useRef<HTMLDivElement>(null);
	const handleExClick = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		//footerref.current.className.add('test');
		//spa.style.v
		//spa.style.visibility = 'hidden';
		if (null !== footerref.current) {
			footerref.current.className = 'active';
		}
		console.log('test', footerref, footerref.current?.classList, footerref.current?.className);
	};
	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}
	const data = [
		{
			nodeId: '01',
			nodeText: 'Music',
			nodeChild: [{ nodeId: '01-01', nodeText: 'Gouttes.mp3' }],
		},
		{
			nodeId: '02',
			nodeText: 'Videos',
			expanded: true,
			nodeChild: [
				{ nodeId: '02-01', nodeText: 'Naturals.mp4' },
				{ nodeId: '02-02', nodeText: 'Wild.mpeg' },
			],
		},
		{
			nodeId: '03',
			nodeText: 'Documents',
			nodeChild: [
				{ nodeId: '03-01', nodeText: 'Environment Pollution.docx' },
				{ nodeId: '03-02', nodeText: 'Global Water, Sanitation, & Hygiene.docx' },
				{ nodeId: '03-03', nodeText: 'Global Warming.ppt' },
				{ nodeId: '03-04', nodeText: 'Social Network.pdf' },
				{ nodeId: '03-05', nodeText: 'Youth Empowerment.pdf' },
			],
		},
	];

	//let data = dataSource.defaultData as any;

	let fields: any = {
		dataSource: data,
		value: 'nodeId',
		text: 'nodeText',
		child: 'nodeChild',
	};

	const footerTemplate = () => {
		return (
			<div ref={footerref} className='gfhg'>
				<Typography onClick={handleExClick}>Footer Template</Typography>
			</div>
		);
	};
	const itemTemplate = (data: any) => {
		return (
			<span className='item'>
				<span className='name'>Name</span>
				<span className='city'>City</span>
			</span>
		);
	};
	const treeSettings: any = { expandON: true };
	const handleDelete = () => {};
	const teamsOptions = [
		{ label: 'Albania', value: 355 },
		{ label: 'Argentina', value: 54 },
	];
	return (
		<Fragment>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedAddNewUserTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={t('teamDetailsLabel')} value={0} {...a11yProps(0)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-input-field'>
						<Box className='user-team-detail'>
							<div className='team-logo-wrapper'>
								<Avatar className='team-logo ' key={`user-icon-`} src={''}>
									{/*'no-org-image' for no image <NoOrgImgIcon /> */}
									GM
								</Avatar>

								<div className='camera-icon'>
									<label htmlFor='file-input' className='upload-image-label'>
										<CameraIcon />
									</label>
								</div>
							</div>
							<Box className='team-info'>
								<Box className='title-inline-field'>
									{!inlineEdit && (
										<Box className='title-field'>
											<Typography variant='h4'>
												Accounts and Finance
												<OKRButton
													handleClick={(e) => handleClick()}
													className='editIcon'
													icon={<EditIcon />}
													title={t('editTitleLabel')}
												/>
											</Typography>
										</Box>
									)}
									{inlineEdit && <TextInlineEdit {...props} inlineEdit={inlineEdit} setInlineEdit={setInlineEdit} />}
								</Box>
								<Box className='leader-detail'>
									<OKRButton className='btn-link' icon={<LeaderIcon />} text={'Leader'} />
									<Chip
										avatar={<Avatar>MN</Avatar>}
										label='Kristin Watson'
										className='chip-avatar'
										deleteIcon={
											<span>
												<CrossIcon />
											</span>
										}
										onDelete={handleDelete}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
					{/* <Box className='drawer-input-field'>
						<DropDownTreeComponent
							id='dropdowntree'
							cssClass='cusom-tree-item'
							fields={fields}
							width={'350px'}
							footerTemplate={footerTemplate}
							itemTemplate={fields.child ? itemTemplate : ''}
							treeSettings={treeSettings}
						/>
					</Box> */}
					<Box className='drawer-input-field drawer-input-field-col2'>
						<Box className={`field-col2 `}>
							<FormLabel>
								<TeamsIcon />
								{t('parentTeamLabel')}
							</FormLabel>
							<MultiSelect
								key={'teamId'}
								id='parent-team-dropdown'
								//	selectedOptions={getUserFieldData(userDataFields.teamId)}
								optionsList={teamsOptions}
								customFilter={(option: any, searchText: any) => {
									if (searchText.length >= 3 && option.label.toLowerCase().includes(searchText.toLowerCase())) {
										return true;
									}
								}}
								placeHolder={<>Search Team</>}
								isMulti={true}
								noOptionsMessage={<NoSearchRecord />}
								fetchAsyncData={false}
								isSingleSelection={true}
								performSearch={(searchText: string) => {}}
								closeMenuOnSelect={true}
								labelTemplate={'teamAvatarLabel'}
								selectClassName={'select-search-dropdown select-search-team-dropdown'}
								selectClassNamePrefix={'react-select'}
								error={''}
								helperText={''}
							/>
							<Typography className='short-des-text'>{t('parentTeamShortText')}</Typography>
						</Box>
					</Box>
					<Box className='drawer-blue-bg-full'>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<Box className={`field-col2 `}>
								<FormLabel>
									<CheckInReminderIcon />
									{t('cadencsNotificationLabel')}
								</FormLabel>
								<MultiSelect
									key={'teamId'}
									id='cadence-dropdown'
									//	selectedOptions={getUserFieldData(userDataFields.teamId)}
									optionsList={teamsOptions}
									customFilter={(option: any, searchText: any) => {
										if (searchText.length >= 3 && option.label.toLowerCase().includes(searchText.toLowerCase())) {
											return true;
										}
									}}
									placeHolder={<>Search Team</>}
									isMulti={true}
									noOptionsMessage={<NoSearchRecord />}
									fetchAsyncData={false}
									isSingleSelection={true}
									performSearch={(searchText: string) => {}}
									closeMenuOnSelect={true}
									labelTemplate={'teamAvatarLabel'}
									selectClassName={'select-search-dropdown select-search-team-dropdown'}
									selectClassNamePrefix={'react-select'}
									error={''}
									helperText={''}
								/>
								<Typography className='short-des-text'>{t('cadencsNotificationShortText')}</Typography>
							</Box>
						</Box>
						<Box className='drawer-input-field'>
							<UserAvatarGroup
								{...props}
								subTitle={t('addMembersLabel')}
								helpText={t('addMembersShortText')}
								addMember={true}
							/>
						</Box>
					</Box>
				</form>
			</Box>
		</Fragment>
	);
};
