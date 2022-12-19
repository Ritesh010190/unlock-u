import {
	Avatar,
	Box,
	Button,
	FormControlLabel,
	Link,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography,
} from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { OKRButton } from '../../Common/OKRButton';

export const MultipleFinalAssessment = (props: any) => {
	const { handleBack } = props;
	const { t } = useTranslation();

	return (
		<>
			<Box className='page-sub-head'>
				<Box className='back-to-main'>
					<Typography variant='body2'>
						<Link id='back-btn' onClick={handleBack}>
							<BackArrow /> {t('back')}
						</Link>
					</Typography>
				</Box>
				<Typography variant='h2'>{t('finalAssessment')}</Typography>
			</Box>
			<Box className='white-box'>
				<TableContainer className='team-assessment-listing assessment-listing-grey-bg'>
					<Table>
						<TableHead>
							<TableRow>
								<TableCell align='center' id={`team-assessment-cell-1`} className='user-col1 '>
									<Box className='cell-wrap'></Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-2`} className='user-col2'>
									<Box className='cell-wrap'>
										<Box className='user-info'>
											<Box className='user-img'>
												<Avatar>SG</Avatar>
											</Box>
											<Box className='user-info-details'>
												<Typography variant='h4' className='font-weight-normal'>
													{'First Name'}
												</Typography>
											</Box>
										</Box>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-3`} className='user-col3'>
									<Box className='cell-wrap'>
										<Box className='user-info'>
											<Box className='user-img'>
												<Avatar>SG</Avatar>
											</Box>
											<Box className='user-info-details'>
												<Typography variant='h4' className='font-weight-normal'>
													{'First Name'}
												</Typography>
											</Box>
										</Box>
									</Box>
								</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							<Fragment key={`permission`}>
								<TableRow className='team-assessment-row'>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<Typography>Self Assessment</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												33% to be considered for final rating
											</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col2'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col3'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
								</TableRow>
								<TableRow className='team-assessment-row'>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<Typography>Manager Assessment</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												33% to be considered for final rating
											</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col2'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col3'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
								</TableRow>
								<TableRow className='team-assessment-row'>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<Typography>Committed OKRs</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												33% to be considered for final rating
											</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col2'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col3'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
								</TableRow>
								<TableRow className='team-assessment-row'>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<Typography>Final Rating</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												Overall
											</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col2'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col3'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
								</TableRow>
							</Fragment>
						</TableBody>
					</Table>
				</TableContainer>
				<Box className='assessment-footer-action'>
					<Typography variant='h6' className='font-weight-normal'>
						Note: Your team members will be able to see final rating.
					</Typography>
					<OKRButton className='btn-primary' id={'btn-save'} text={'Submit'} />
				</Box>
			</Box>
		</>
	);
};
