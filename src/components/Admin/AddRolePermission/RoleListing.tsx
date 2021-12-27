import * as React from 'react';
import {
	Box,
	Collapse,
	IconButton,
	Paper,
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
		<React.Fragment>
			<RoleCard />
			<TableContainer className='roles-listing'>
				<Table aria-label='collapsible table'>
					<TableHead>
						<TableRow>
							<TableCell>
								<Box className='cell-wrap'>Permission</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>admin</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>CEO</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>Team Leader</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>USER</Box>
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
								<Box className='cell-wrap'>name</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>calories</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>fat</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>carbs</Box>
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
														<Box className='cell-wrap'>Date</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>Customer</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>Amount</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>Total price ($)</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>Total price ($)</Box>
													</TableCell>
												</TableRow>

												<TableRow>
													<TableCell>
														<Box className='cell-wrap'>date</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>customerId</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>amount</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>price</Box>
													</TableCell>
													<TableCell>
														<Box className='cell-wrap'>price</Box>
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
								<Box className='cell-wrap'>name</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>calories</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>fat</Box>
							</TableCell>
							<TableCell>
								<Box className='cell-wrap'>carbs</Box>
							</TableCell>
						</TableRow>
					</TableBody>
				</Table>
			</TableContainer>
		</React.Fragment>
	);
};
