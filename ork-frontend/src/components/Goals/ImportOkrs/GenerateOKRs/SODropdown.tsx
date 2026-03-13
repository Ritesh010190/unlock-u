import React from 'react';
import { NativeTooltip as Tooltip } from '../../utils/NativeMui';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../common/GoalsButton';
import { BottomArrowIcon, CalendarIcon } from '../../../../config/svg/CommonSvgIcon';
import { useClickAway } from '../../hooks/useClickAway';

export const SODropdown: React.FC<any> = (props: any) => {
	const { soDetails, setSoItem, selectedSo } = props;
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);

	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	const selectSoItem = (item: any) => {
		setSoItem(item);
		handleClick();
	};
	const clickAwayRef = useClickAway<HTMLDivElement>(handleClickAway);
	return (
		<div className={`okr-team-dropdown dropdown-list-item ${open ? 'active' : ''} `}>
			<OKRButton
				className={'dropdown-button placeholder-button'}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				text={
					selectedSo && selectedSo.soName ? (
						selectedSo.soName && selectedSo.soName.length > 15 ? (
							<Tooltip arrow title={selectedSo.soName} aria-label='Email'>
								<span>{selectedSo.soName.substring(0, 15)}...</span>
							</Tooltip>
						) : (
							<span>{selectedSo.soName}</span>
						)
					) : (
						'Select'
					)
				}
				//title={'Full text'}
			/>
			{open && (
				<div className='team-dropdown' ref={clickAwayRef}>
					<div className='team-dropdown-inner'>
						<div style={{ padding: 0, listStyle: 'none' }}>
							<div
								key={`key-current-`}
								id={`time-frame-current-`}
								onClick={(event) => {
									selectSoItem({});
								}}
							>
								<span>Select</span>
							</div>
							{soDetails.map((item: any) => {
								return (
									<div
										key={`key-current-`}
										id={`time-frame-current-`}
										className={item.soDetailsId === selectedSo?.soDetailsId ? 'active' : ''}
										onClick={(event) => {
											selectSoItem(item);
										}}
									>
										{item?.soName && item?.soName.length > 55 ? (
											<Tooltip arrow title={item?.soName} aria-label='soName'>
												<span>{item?.soName.substring(0, 55)}...</span>
											</Tooltip>
										) : (
											<span>{item?.soName}</span>
										)}
									</div>
								);
							})}
						</div>
					</div>
				</div>
			)}
		</div>
	);
};
