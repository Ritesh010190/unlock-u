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
							<text
								stroke='white'
								transform='translate(-3.5, 4.5)'
								class='minus'
								style={{ fontSize: '15px', fontFamily: 'lighter' }}
							>
								+
							</text>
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
						}
					</g>
				)}
				<foreignObject width={nodeSize.x} height={height} {...foreignObjectWrapper}>
					{React.cloneElement(render, { nodeData, handleToggle, handleDeleteOrganization })}
				</foreignObject>
				{((nodeData['_children'] && nodeData['_children'].length > 0) || nodeData.isChild) && (
					<g
						fill='none'
						transform={`translate(${x},${y})`}
						width={10}
						height={10}
						onClick={!nodeData.currentUser && handleOnClick}
						opacity={chartType === 'people' && nodeData.currentUser ? 0 : 0.5}
					>
						<circle r='9' fill='#39A3FA' stroke='white' />
						{nodeData['_collapsed'] ? (
							<text
								stroke='white'
								transform='translate(-3.5, 4.5)'
								class='minus'
								style={{ fontSize: '15px', fontFamily: 'lighter' }}
							>
								+
							</text>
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
						}
					</g>
				)}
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
