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

export const MultipleFinalAssessment = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='page-sub-head'>
				<Box className='back-to-main'>
					<Typography variant='body2'>
						<Link id='back-btn'>
							<BackArrow /> {t('back')}
						</Link>
					</Typography>
				</Box>
				<Typography variant='h2'>{t('finalAssessment')}</Typography>
			</Box>
			<Box className='white-box'>
				<TableContainer className='team-assessment-listing final-assessment-listing'>
					<Table>
						<TableHead>
							<TableRow>
								<TableCell align='center' id={`team-assessment-cell-1`} className='user-col1 '>
									<Box className='cell-wrap'>
										<Avatar>SG</Avatar>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-2`} className='user-col2'>
									<Box className='cell-wrap'>
										<Avatar>SG</Avatar>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-3`} className='user-col3'>
									<Box className='cell-wrap'>
										<Avatar>SG</Avatar>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-4`} className='user-col4'>
									<Box className='cell-wrap'>
										<Avatar>SG</Avatar>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-5`} className='user-col5'>
									<Box className='cell-wrap'>
										<Avatar>SG</Avatar>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-6`} className='user-col6'></TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							<Fragment key={`permission`}>
								<TableRow className='team-assessment-row'>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<Typography>Self Assessment</Typography>
											<Typography variant='h4'>33% to be considered for final rating</Typography>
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
									<TableCell className='user-col4'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col5'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col6'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
								</TableRow>
								<TableRow className='team-assessment-row'>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<Typography>Manager Assessment</Typography>
											<Typography variant='h4'>33% to be considered for final rating</Typography>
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
									<TableCell className='user-col4'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col5'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col6'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
								</TableRow>
								<TableRow className='team-assessment-row'>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<Typography>Committed OKRs</Typography>
											<Typography variant='h4'>33% to be considered for final rating</Typography>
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
									<TableCell className='user-col4'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col5'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col6'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
								</TableRow>
								<TableRow className='team-assessment-row'>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<Typography>Final Rating</Typography>
											<Typography variant='h4'>Overall</Typography>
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
									<TableCell className='user-col4'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col5'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col6'>
										<Box className='cell-wrap'>
											<Typography>7.0</Typography>
										</Box>
									</TableCell>
								</TableRow>
							</Fragment>
						</TableBody>
					</Table>
				</TableContainer>
			</Box>
		</>
	);
};
