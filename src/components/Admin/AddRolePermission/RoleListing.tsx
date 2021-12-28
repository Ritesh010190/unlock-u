import * as React from 'react';
import { Fragment } from 'react';
import {
	Box,
	Checkbox,
	Collapse,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography,
} from '@material-ui/core';
import '../styles/rolesPage.scss';
import { RoleCard } from './RoleCard';
export const RoleListing: React.FC<any> = (props) => {
	const [open, setOpen] = React.useState(false);

	return (
		<Fragment>
			<TableContainer className='roles-listing'>
				<Table stickyHeader aria-label='collapsible table'>
					<TableHead>
						<TableRow>
							<TableCell>
								<Box className='cell-wrap'>Permission</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<RoleCard roleName='Admin' />
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<RoleCard roleName='CEO' />
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<RoleCard roleName='Team Leader' />
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<RoleCard roleName='User' />
								</Box>
							</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						<TableRow hover onClick={() => setOpen(!open)}>
							<TableCell>
								<Box className='cell-wrap'>
									<Typography variant='body1'>General</Typography>
									<Typography variant='subtitle2' className='subtitle3'>
										Impersonate Users, Create/Assign OKRs, Create OKRs on behalf of another, Add Contributor etc.
									</Typography>
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<Checkbox aria-label='Permission Checkbox' />
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<Checkbox aria-label='Permission Checkbox' />
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<Checkbox aria-label='Permission Checkbox' />
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<Checkbox aria-label='Permission Checkbox' />
								</Box>
							</TableCell>
						</TableRow>
						<TableRow>
							<TableCell style={{ padding: 0 }} colSpan={5}>
								<Collapse in={open} timeout='auto' unmountOnExit>
									<Box>
										<Table>
											<TableBody>
												<TableRow>
													<TableCell>
														<Box className='cell-wrap'>
															<Typography variant='body1'>View Organization Mgmt page</Typography>
														</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>
															<Checkbox aria-label='Permission Checkbox' />
														</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>
															<Checkbox aria-label='Permission Checkbox' />
														</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>
															<Checkbox aria-label='Permission Checkbox' />
														</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>
															<Checkbox aria-label='Permission Checkbox' />
														</Box>
													</TableCell>
												</TableRow>

												<TableRow>
													<TableCell>
														<Box className='cell-wrap'>
															<Typography variant='body1'>Create New Org (L0) </Typography>
														</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>
															<Checkbox aria-label='Permission Checkbox' />
														</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>
															<Checkbox aria-label='Permission Checkbox' />
														</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>
															<Checkbox aria-label='Permission Checkbox' />
														</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>
															<Checkbox aria-label='Permission Checkbox' />
														</Box>
													</TableCell>
												</TableRow>
											</TableBody>
										</Table>
									</Box>
								</Collapse>
							</TableCell>
						</TableRow>
						<TableRow hover onClick={() => setOpen(!open)}>
							<TableCell>
								<Box className='cell-wrap'>
									<Typography variant='body1'>Organization</Typography>
									<Typography variant='subtitle2' className='subtitle3'>
										View Organization Mgmt page, Create/Edit/Delete New Org (L0) & New Child Org (L2, L3… Lnth), etc
									</Typography>
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<Checkbox aria-label='Permission Checkbox' />
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<Checkbox aria-label='Permission Checkbox' />
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<Checkbox aria-label='Permission Checkbox' />
								</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>
									<Checkbox aria-label='Permission Checkbox' />
								</Box>
							</TableCell>
						</TableRow>
					</TableBody>
				</Table>
			</TableContainer>
		</Fragment>
	);
};
