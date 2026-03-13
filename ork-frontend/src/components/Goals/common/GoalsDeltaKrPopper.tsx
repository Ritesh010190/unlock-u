import * as React from 'react';
import { Fragment, useState } from 'react';
import { NativePopper, NativeTooltip } from '../utils/NativeMui';
import { useClickAway } from '../hooks/useClickAway';
import { ProgressUpArrow } from '../../../config/svg/ArrowSvg';
import { RecentRedIcon } from '../../../config/svg/CommonSvg';
import { getUserName, getRandomColor, getRandomBackgroundColor } from '../../../config/utils';

const DeltaKrPopper: React.FC<any> = (props: any) => {
	const { recentContribution } = props;
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const handleClose = (event: any) => {
		event.preventDefault();
		setAnchorEl(null);
		setOpenFilter(false);
	};

	const showDelta = (event: any) => {
		if (recentContribution?.contributorsRecentProgress.length !== 0) {
			setAnchorEl(event.currentTarget);
			setOpenFilter(true);
		}
	};

	const clickAwayRef = useClickAway<HTMLDivElement>(() => {
		setAnchorEl(null);
		setOpenFilter(false);
	});

	return (
		<Fragment>
			<div className='delta-settings' onMouseLeave={handleClose} onMouseOver={showDelta}>
				{recentContribution?.recentContribution >= 0 ? <ProgressUpArrow /> : <RecentRedIcon />}
				<span className='text-okr-base'>
					{recentContribution.recentContribution >= 0 ? (
						<span> {recentContribution.recentContribution}% </span>
					) : (
						<span className='red-text'> {recentContribution.recentContribution}% </span>
					)}
				</span>
			</div>
			<NativePopper
				className='okr-filter alignmentmap-filter-list deltaKr recent-contribution'
				open={openFilter}
				anchorEl={anchorEl}
				placement='bottom-end'
			>
				<div ref={clickAwayRef}>
					<div className='bg-white rounded shadow-md'>
						<p className='text-okr-base recentContrib'>
							Recent Contributions by your Colleagues
						</p>
						<ul className='list-none p-0 m-0'>
							{recentContribution?.contributorsRecentProgress.map((item: any, index: number) => (
								<li className='flex py-2' key={index}>
									<div style={{ display: 'flex', alignItems: 'center' }} className='usersList'>
										<div className='userDetails'>
											{item.imagePath ? (
												<div className='w-10 h-10 rounded-full overflow-hidden flex items-center justify-center text-sm font-bold avatar-default'>
													<img
														alt={`${item.firstName} ${item.lastName}`}
														src={item.imagePath}
														className='w-full h-full object-cover'
													/>
												</div>
											) : (
												<div
													className='w-10 h-10 rounded-full overflow-hidden flex items-center justify-center text-sm font-bold'
													style={{
														backgroundColor: getRandomBackgroundColor(item.backGroundColorCode),
														color: getRandomColor(item.colorCode),
													}}
												>
													{getUserName({ firstName: item.firstName, lastName: item.lastName, fullName: '' })}
												</div>
											)}
											<div className='employeeDetail'>
												<NativeTooltip title={`${item.firstName} ${item.lastName}`} arrow>
													<p className='text-okr-base detail name'>
														<span>{`${item.firstName} ${item.lastName}`}</span>
													</p>
												</NativeTooltip>
												<NativeTooltip title={`${item.designation}`} arrow>
													<p className='text-okr-base detail designaton'>
														<span>{`${item.designation}`}</span>
													</p>
												</NativeTooltip>
											</div>
										</div>
										<div className='scoreCount'>
											{item.contributorsContribution >= 0 ? <ProgressUpArrow /> : <RecentRedIcon />}
											{item.contributorsContribution >= 0 ? (
												<span> {item.contributorsContribution}% </span>
											) : (
												<span className='red-text'> {item.contributorsContribution}% </span>
											)}
										</div>
									</div>
								</li>
							))}
						</ul>
					</div>
				</div>
			</NativePopper>
		</Fragment>
	);
};

export default DeltaKrPopper;
