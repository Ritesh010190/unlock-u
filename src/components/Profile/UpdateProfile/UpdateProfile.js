import React from 'react';
import PropTypes from 'prop-types';
import { TextField, Typography, Button, Avatar, Chip, InputAdornment } from '@material-ui/core';
import { DeskPhone } from '../../../config/svg/DeskPhone';
import { TwitterIcon } from '../../../config/svg/TwitterIcon';
import { SkypeIcon } from '../../../config/svg/SkypeIcon';
import { LinkedInIcon } from '../../../config/svg/LinkedInIcon';
import { Pencil } from '../../../config/svg/Pencil';
import './styles.scss';

const getUserInitials = (firstName, lastName) => `${lastName.charAt(0)}${firstName.charAt(0)}`;

const UpdateProfile = ({
	setProfileOpen,
	firstName,
	lastName,
	employeeId: id,
	emailId: email,
	designation,
	phoneNumber,
	deskPhone,
	skype,
	twitter,
	linkedIn,
	roleName: role,
	imagePath,
	organisationName,
}) => {
	return (
		<div className='update-profile-wrapper'>
			<form className='update-profile-form'>
				<div className='user-info'>
					<div>
						<Avatar src={imagePath ? imagePath : ''} className='profile-avatar' alt={`${firstName} ${lastName}`}>
							{imagePath ? '' : getUserInitials(lastName, firstName)}
						</Avatar>
					</div>
					<div className='user-description'>
						<Typography className='title' variant='h3'>
							{`${firstName} ${lastName}`}
						</Typography>
						<Typography
							className='user-role-subtitle'
							variant='subtitle1'
						>{`${designation} | ${organisationName}`}</Typography>
						<div className='chip-wrapper'>
							<Chip label='72% Score' />
							<Chip label='5 Objectives' />
							<Chip label='14 Key Results' />
						</div>
					</div>
				</div>
				<div className='title-wrapper'>
					<Typography className='title' variant='h3'>
						General Details
					</Typography>
					<Typography className='subtitle' variant='subtitle2'>
						This is a prefeiled section and cannot be modified. See an error here, click here!
					</Typography>
				</div>
				<div className='update-profile-details'>
					<div>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							required
							label='First Name'
							defaultValue={firstName}
						/>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							required
							label='Last Name'
							defaultValue={lastName}
						/>
					</div>
					<div>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								readOnly: true,
							}}
							label='Employee ID'
							defaultValue={id}
						/>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								readOnly: true,
							}}
							label='Email'
							defaultValue={email}
						/>
					</div>
					<div>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								readOnly: true,
							}}
							label='Designation'
							defaultValue={designation}
						/>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								readOnly: true,
							}}
							label='Role'
							defaultValue={role}
						/>
					</div>
				</div>
				<div className='details-wrapper'>
					<Typography className='title' variant='h3'>
						Contact Details
					</Typography>
					<div className='edit-details-wrapper'>
						<Pencil />
						<span className='underlined-text'>Edit Deatils</span>
					</div>
				</div>
				<div className='update-profile-details'>
					<div>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							label='Phone Number'
							defaultValue={phoneNumber}
						/>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<DeskPhone />
									</InputAdornment>
								),
							}}
							placeholder='Add your number'
							label='Desk Phone'
							defaultValue={deskPhone}
						/>
					</div>
					<div>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<SkypeIcon />
									</InputAdornment>
								),
							}}
							placeholder='Paste your Skype login here'
							label='Skype'
							defaultValue={skype}
						/>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<TwitterIcon />
									</InputAdornment>
								),
							}}
							placeholder='Paste your URL here'
							label='Twitter'
							defaultValue={twitter}
						/>
					</div>
					<div>
						<TextField
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<LinkedInIcon />
									</InputAdornment>
								),
							}}
							placeholder='Paste your URL here'
							label='LinkedIn'
							defaultValue={linkedIn}
						/>
					</div>
				</div>
				<div>
					<Button onClick={() => setProfileOpen(false)} className='submitBtn btn1' color='primary'>
						{'Save & Exit'}
					</Button>
					<button type='reset' className='underlined-button'>
						{'Cancel'}
					</button>
				</div>
			</form>
		</div>
	);
};

UpdateProfile.defaultProps = {
	id: null,
	email: '',
	designation: '',
	role: '',
	imagePath: '',
	organisationName: '',
};

UpdateProfile.propTypes = {
	setProfileOpen: PropTypes.func.isRequired,
	firstName: PropTypes.string.isRequired,
	lastName: PropTypes.string.isRequired,
	id: PropTypes.string,
	email: PropTypes.string,
	designation: PropTypes.string,
	role: PropTypes.string,
	phoneNumber: PropTypes.string.isRequired,
	deskPhone: PropTypes.string.isRequired,
	skype: PropTypes.string.isRequired,
	twitter: PropTypes.string.isRequired,
	linkedIn: PropTypes.string.isRequired,
	imagePath: PropTypes.string,
	organisationName: PropTypes.string,
};

export default UpdateProfile;
