import React, { Fragment } from 'react';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Avatar,
	Box,
	ClickAwayListener,
	ListItemAvatar,
	ListItemText,
	MenuItem,
	MenuList,
	Popper,
	Typography,
} from '@material-ui/core';
import { getOkrProgressDetails, getTime, getUserDetails, getUserName } from '../../config/utils';
import { LinkIcon } from '../../config/svg/CommonSvg';
import { USER_VIEW } from '../../config/app-url';
import { setLocalStorageItem } from '../../services/StorageService';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { OKRButton } from './OKRButton';
interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	fullName?: String;
	designation?: String;
	contributorsContribution?: String | Number;
	updatedOn?: any;
	isSource?: boolean;
}

export const AlignmentOkrListPopover: React.FC<any> = (props) => {
	const { contributorDetails, open, anchorEl, setOpen, setAnchorEl, loginUserAvatar, currentUser, data } = props;
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const handleListKeyDown = (event: any) => {
		if (event.key === 'Tab') {
			event.preventDefault();
			setOpen(false);
		}
	};
	const loggedInUserDetail = currentUser ? currentUser : getUserDetails();
	const [expanded, setExpanded] = React.useState('panel1');

	const handleChange = (panel: any) => (event: any, newExpanded: any) => {
		setExpanded(newExpanded ? panel : false);
	};

	return (
		<Fragment>
			{/*	<Popper className='alignment-okr-popover' open={open} anchorEl={anchorEl} transition placement='bottom-start'>
			<ClickAwayListener onClickAway={handleClose}>
				<Box className='' onKeyDown={handleListKeyDown}>

				</Box>
			</ClickAwayListener>
		</Popper> */}
			<Box className='alignment-okr-popover'>
				<Box className='alignment-okr-popover-inner'>
					<Accordion square expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
						<AccordionSummary aria-controls='panel1d-content' id='panel1d-header'>
							<MenuList className='alignment-okr-list'>
								<MenuItem>
									<Box className='alignment-okr-left'>
										<Box className='okr-title'>
											<Typography variant='h4'>
												TOP Achieve 9/10 rating on candidate experie Achieve 9/10 rating on candidate experie
											</Typography>
										</Box>
										<Box className='okr-cycle-info'>
											<OKRButton
												className={'button-blue-kr'}
												icon={<RightArrowIcon />}
												text={`key Results`}
												//handleClick={(e) => expandKeyResult(e, okr, 'expand')}
											/>
											<Typography variant='body2'>Mar 25, Cycle: Q1, 2021</Typography>
										</Box>
									</Box>
									<Box className='alignment-okr-right'>
										<React.Fragment>
											<Typography variant='body2'>2%</Typography>
											<Typography variant='body2'>2 days ago</Typography>
										</React.Fragment>
									</Box>
								</MenuItem>
							</MenuList>
						</AccordionSummary>
						<AccordionDetails>
							<MenuList className='alignment-okr-list'>
								{/* {data.peopleViewObjectives && 
									data.peopleViewObjectives.length > 0 &&
									data.peopleViewObjectives.map((item, index) => (
										
									))
								} */}
								<MenuItem>
									<Box className='alignment-okr-left'>
										<Box className='okr-title'>
											<Typography variant='h4'>
												BOttom Achieve 9/10 rating on candidate experie Achieve 9/10 rating on candidate experie
											</Typography>
										</Box>
										<Box className='okr-cycle-info'>
											<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
											<Typography variant='body2'>Mar 25, Cycle: Q1, 2021</Typography>
										</Box>
									</Box>
									<Box className='alignment-okr-right'>
										<React.Fragment>
											<Typography variant='body2'>2%</Typography>
											<Typography variant='body2'>2 days ago</Typography>
										</React.Fragment>
									</Box>
								</MenuItem>
								<MenuItem>
									<Box className='alignment-okr-left'>
										<Box className='okr-title'>
											<Typography variant='h4'>
												Achieve 9/10 rating on candidate experie Achieve 9/10 rating on candidate experie
											</Typography>
										</Box>
										<Box className='okr-cycle-info'>
											<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
											<Typography variant='body2'>Mar 25, Cycle: Q1, 2021</Typography>
										</Box>
									</Box>
									<Box className='alignment-okr-right'>
										<React.Fragment>
											<Typography variant='body2'>2%</Typography>
											<Typography variant='body2'>2 days ago</Typography>
										</React.Fragment>
									</Box>
								</MenuItem>
							</MenuList>
						</AccordionDetails>
					</Accordion>
					<Accordion square expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
						<AccordionSummary aria-controls='panel2d-content' id='panel2d-header'>
							<MenuList className='alignment-okr-list'>
								<MenuItem>
									<Box className='alignment-okr-left'>
										<Box className='okr-title'>
											<Typography variant='h4'>
												Achieve 9/10 rating on candidate experie Achieve 9/10 rating on candidate experie
											</Typography>
										</Box>
										<Box className='okr-cycle-info'>
											<OKRButton
												className={'button-blue-kr'}
												icon={<RightArrowIcon />}
												text={`key Results`}
												//handleClick={(e) => expandKeyResult(e, okr, 'expand')}
											/>
											<Typography variant='body2'>Mar 25, Cycle: Q1, 2021</Typography>
										</Box>
									</Box>
									<Box className='alignment-okr-right'>
										<React.Fragment>
											<Typography variant='body2'>2%</Typography>
											<Typography variant='body2'>2 days ago</Typography>
										</React.Fragment>
									</Box>
								</MenuItem>
							</MenuList>
						</AccordionSummary>
						<AccordionDetails>
							<MenuList className='alignment-okr-list'>
								<MenuItem>
									<Box className='alignment-okr-left'>
										<Box className='okr-title'>
											<Typography variant='h4'>
												Achieve 9/10 rating on candidate experie Achieve 9/10 rating on candidate experie
											</Typography>
										</Box>
										<Box className='okr-cycle-info'>
											<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
											<Typography variant='body2'>Mar 25, Cycle: Q1, 2021</Typography>
										</Box>
									</Box>
									<Box className='alignment-okr-right'>
										<React.Fragment>
											<Typography variant='body2'>2%</Typography>
											<Typography variant='body2'>2 days ago</Typography>
										</React.Fragment>
									</Box>
								</MenuItem>
								<MenuItem>
									<Box className='alignment-okr-left'>
										<Box className='okr-title'>
											<Typography variant='h4'>
												Achieve 9/10 rating on candidate experie Achieve 9/10 rating on candidate experie
											</Typography>
										</Box>
										<Box className='okr-cycle-info'>
											<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
											<Typography variant='body2'>Mar 25, Cycle: Q1, 2021</Typography>
										</Box>
									</Box>
									<Box className='alignment-okr-right'>
										<React.Fragment>
											<Typography variant='body2'>2%</Typography>
											<Typography variant='body2'>2 days ago</Typography>
										</React.Fragment>
									</Box>
								</MenuItem>
							</MenuList>
						</AccordionDetails>
					</Accordion>
				</Box>
			</Box>
		</Fragment>
	);
};
