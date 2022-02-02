import { Box, Tabs, Tab, Typography, Avatar, Collapse, Chip, TextField, FormLabel } from '@material-ui/core';
import React, { Fragment, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { TextInlineEdit } from '../../CommonComponent/TextInlineEdit';
import '../../styles/textInlineEdit.scss';
import {
	AddIconSvg,
	AddUserIcon,
	CameraIcon,
	CrossIcon,
	EditIcon,
	NoOrgImgIcon,
	SearchIcon,
} from '../../svg/CommonSvgIcon';
import { DropDownTreeComponent } from '@syncfusion/ej2-react-dropdowns';
// import '../../../../../node_modules/@syncfusion/ej2-react-dropdowns/styles/material.css';
import { CheckInReminderIcon, ErrorIcon, LeaderIcon, TeamsIcon } from '../../svg/formElementIcons';
import { MultiSelect } from '../../CommonComponent/MultiSelect';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { UserAvatarGroup } from '../../CommonComponent/UserAvatarGroup';
import Select, { components } from 'react-select';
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
		},
		{
			nodeId: '02',
			nodeText: 'Videos',
		},
		{
			nodeId: '03',
			nodeText: 'Documents',
		},
	];

	let fields: any = {
		dataSource: data,
		value: 'nodeId',
		text: 'nodeText',
	};

	const footerTemplate = () => {
		return (
			<div ref={footerref} className='gfhg'>
				<Box className='dropdown-footer'>
					<Box className='add-custom-item'>
						<OKRButton className={'btn-link'} text={'Custom cadence'} icon={<AddIconSvg />}></OKRButton>
						<Box className='custom-item-toggle'>
							<OKRButton className={'btn-link'} icon={<AddIconSvg />}></OKRButton>
							<TextField
								id=''
								className=''
								placeholder={t('userEmployeeIDPlaceholder')}
								value={''}
								name={''}
								//onChange={(e) => e.target.value}
							/>

							<Typography>Days</Typography>
						</Box>
					</Box>

					<Typography className='short-des-text'>
						Define your own cadence cycle. Cadence cycle cannot be more than OKR time frame.
					</Typography>
				</Box>
			</div>
		);
	};
	const itemTemplate = (data: any) => {
		return (
			<Box className='item'>
				<Typography variant='h4'>test</Typography>
			</Box>
		);
	};

	const handleDelete = () => {};
	const teamsOptions = [
		{ label: 'Albania', value: 355 },
		{ label: 'Argentina', value: 54 },
	];
	const MenuList = (props: any) => {
		return (
			<components.MenuList {...props}>
				<Box className='menu-list'>{props.children}</Box>
				<Box className='dropdown-footer'>
					<Box className='add-custom-item'>
						<OKRButton className={'btn-link'} text={'Custom cadence'} icon={<AddIconSvg />}></OKRButton>
						<Box className='custom-item-toggle'>
							<OKRButton className={'btn-link'} icon={<AddIconSvg />}></OKRButton>
							<TextField
								id=''
								className=''
								//type='number'
								placeholder={t('userEmployeeIDPlaceholder')}

								//onChange={(e) => e.target.value}
							/>

							<Typography>Days</Typography>
						</Box>
					</Box>

					<Typography className='short-des-text'>
						Define your own cadence cycle. Cadence cycle cannot be more than OKR time frame.
					</Typography>
				</Box>
			</components.MenuList>
		);
	};
	const options = [
		{ value: 'chocolate', label: 'Chocolate' },
		{ value: 'strawberry', label: 'Strawberry' },
		{ value: 'vanilla', label: 'Vanilla' },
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
				<form className='drawer-form-fields team-drawer' noValidate autoComplete='off'>
					<Box className='drawer-blue-bg-full'>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<Box className={`field-col2 `} id='test'>
								<FormLabel>
									<CheckInReminderIcon />

									{t('cadencsNotificationLabel')}
								</FormLabel>
								<DropDownTreeComponent
									id='dropdowntree'
									cssClass='dropdown-tree'
									fields={fields}
									footerTemplate={footerTemplate}
									//enabled={true}
									showDropDownIcon={true}
									showClearButton={false}
									placeholder={'select'}
								/>
								<Select
									components={{ MenuList }}
									options={options}
									//menuIsOpen={true}
									className={'user-role-dropdown dropdown-with-footer'}
									classNamePrefix={'user-role'}
									isSearchable={false}
								/>
								<Typography className='short-des-text'>{t('cadencsNotificationShortText')}</Typography>
							</Box>
						</Box>
					</Box>
				</form>
			</Box>
		</Fragment>
	);
};
