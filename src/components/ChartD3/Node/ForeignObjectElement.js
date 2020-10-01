import React, { Fragment } from 'react';
import T from 'prop-types';

export let BASE_MARGIN = 200;

export default class ForeignObjectElement extends React.PureComponent {
	render() {
		const {
			nodeData,
			nodeSize,
			render,
			foreignObjectWrapper,
			handleOnClick,
			handleToggle,
			handleDeleteOrganization,
			chartType,
		} = this.props;
		//	console.log(nodeData);
		const x = nodeSize.x / 2;
		const y =
			chartType === 'alignment'
				? nodeSize.y / 2 + 30
				: nodeData.parentId === 0
				? nodeSize.y / 2 + 60
				: nodeSize.y / 2 - 15;
		const height =
			chartType === 'alignment'
				? nodeSize.y - BASE_MARGIN
				: nodeData.name === 'parent'
				? 0
				: nodeData.parentId === 0
				? nodeSize.y - BASE_MARGIN
				: nodeSize.y / 2;
		return (
			<Fragment>
				{nodeData.isParent && (
					<g
						fill='none'
						transform={`translate(${x},10)`}
						width={10}
						height={10}
						onClick={!nodeData.currentUser && handleOnClick}
						opacity={chartType === 'people' && nodeData.currentUser ? 0 : 0.5}
					>
						<circle r='9' fill='#39A3FA' stroke='white' />
						{nodeData['_collapsed'] ? (
							<svg width='48' height='48' viewBox='0 0 48 48' fill='none' xmlns='http://www.w3.org/2000/svg'>
								<g filter='url(#filter0_d)'>
									<path
										d='M24 32C30.624 32 36 26.624 36 20C36 13.376 30.624 8 24 8C17.376 8 12 13.376 12 20C12 26.624 17.376 32 24 32Z'
										fill='white'
									/>
								</g>
								<path
									d='M18.293 18.7071C17.9024 18.3166 17.9024 17.6834 18.293 17.2929C18.6835 16.9024 19.3166 16.9024 19.7072 17.2929L18.293 18.7071ZM24.0001 23L24.7072 23.7071C24.3166 24.0976 23.6835 24.0976 23.293 23.7071L24.0001 23ZM28.293 17.2929C28.6835 16.9024 29.3166 16.9024 29.7072 17.2929C30.0977 17.6834 30.0977 18.3166 29.7072 18.7071L28.293 17.2929ZM19.7072 17.2929L24.7072 22.2929L23.293 23.7071L18.293 18.7071L19.7072 17.2929ZM23.293 22.2929L28.293 17.2929L29.7072 18.7071L24.7072 23.7071L23.293 22.2929Z'
									fill='#A1ABB9'
								/>
								<defs>
									<filter
										id='filter0_d'
										x='0'
										y='0'
										width='48'
										height='48'
										filterUnits='userSpaceOnUse'
										color-interpolation-filters='sRGB'
									>
										<feFlood flood-opacity='0' result='BackgroundImageFix' />
										<feColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' />
										<feOffset dy='4' />
										<feGaussianBlur stdDeviation='6' />
										<feColorMatrix
											type='matrix'
											values='0 0 0 0 0.683333 0 0 0 0 0.683333 0 0 0 0 0.683333 0 0 0 0.2 0'
										/>
										<feBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow' />
										<feBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow' result='shape' />
									</filter>
								</defs>
							</svg>
						) : (
							<text
								stroke='white'
								transform='translate(-2.5, 3.5)'
								class='minus'
								style={{ fontSize: '15px', fontFamily: 'lighter' }}
							>
								-
							</text>
						)}
					</g>
				)}
				<foreignObject width={nodeSize.x} height={height} {...foreignObjectWrapper}>
					{React.cloneElement(render, { nodeData, handleToggle, handleDeleteOrganization })}
				</foreignObject>
				{((nodeData['_children'] && nodeData['_children'].length > 0) || nodeData.isChild) && (
					<g
						fill='none'
						transform={`translate(${x - 24},${y - 24})`}
						width={48}
						height={48}
						onClick={!nodeData.currentUser && handleOnClick}
						opacity={chartType === 'people' && nodeData.currentUser ? 0 : 1}
					>
						{/* <circle r='9' fill='#39A3FA' stroke='white' /> */}
						<svg width='48' height='48' viewBox='0 0 48 48' fill='none' xmlns='http://www.w3.org/2000/svg'>
							<g filter='url(#filter0_d)'>
								<path
									d='M24 32C30.624 32 36 26.624 36 20C36 13.376 30.624 8 24 8C17.376 8 12 13.376 12 20C12 26.624 17.376 32 24 32Z'
									fill='white'
									stroke='none'
								/>
							</g>
							{nodeData['_collapsed'] ? (
								<path
									d='M18.293 18.7071C17.9024 18.3166 17.9024 17.6834 18.293 17.2929C18.6835 16.9024 19.3166 16.9024 19.7072 17.2929L18.293 18.7071ZM24.0001 23L24.7072 23.7071C24.3166 24.0976 23.6835 24.0976 23.293 23.7071L24.0001 23ZM28.293 17.2929C28.6835 16.9024 29.3166 16.9024 29.7072 17.2929C30.0977 17.6834 30.0977 18.3166 29.7072 18.7071L28.293 17.2929ZM19.7072 17.2929L24.7072 22.2929L23.293 23.7071L18.293 18.7071L19.7072 17.2929ZM23.293 22.2929L28.293 17.2929L29.7072 18.7071L24.7072 23.7071L23.293 22.2929Z'
									fill='#A1ABB9'
									stroke='none'
								/>
							) : (
								<path
									d='M0.292954 5.29289C-0.09757 5.68342 -0.09757 6.31658 0.292954 6.70711C0.683479 7.09763 1.31664 7.09763 1.70717 6.70711L0.292954 5.29289ZM6.00006 0.999998L6.70717 0.292891C6.31665 -0.0976335 5.68348 -0.0976335 5.29296 0.292891L6.00006 0.999998ZM10.293 6.70711C10.6835 7.09763 11.3166 7.09763 11.7072 6.70711C12.0977 6.31658 12.0977 5.68342 11.7072 5.29289L10.293 6.70711ZM1.70717 6.70711L6.70717 1.7071L5.29296 0.292891L0.292954 5.29289L1.70717 6.70711ZM5.29296 1.7071L10.293 6.70711L11.7072 5.29289L6.70717 0.292891L5.29296 1.7071Z'
									fill='#A1ABB9'
									stroke='none'
								/>
							)}
							<defs>
								<filter
									id='filter0_d'
									x='0'
									y='0'
									width='48'
									height='48'
									filterUnits='userSpaceOnUse'
									color-interpolation-filters='sRGB'
								>
									<feFlood flood-opacity='0' result='BackgroundImageFix' />
									<feColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0' />
									<feOffset dy='4' />
									<feGaussianBlur stdDeviation='6' />
									<feColorMatrix
										type='matrix'
										values='0 0 0 0 0.683333 0 0 0 0 0.683333 0 0 0 0 0.683333 0 0 0 0.2 0'
									/>
									<feBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow' />
									<feBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow' result='shape' />
								</filter>
							</defs>
						</svg>
					</g>
				)}
				s
			</Fragment>
		);
	}
}

ForeignObjectElement.defaultProps = {
	foreignObjectWrapper: {},
};

ForeignObjectElement.propTypes = {
	render: T.oneOfType([T.element, T.node]).isRequired,
	nodeData: T.object.isRequired,
	nodeSize: T.shape({
		x: T.number,
		y: T.number,
	}).isRequired,
	foreignObjectWrapper: T.object,
	handleOnClick: T.func,
};
