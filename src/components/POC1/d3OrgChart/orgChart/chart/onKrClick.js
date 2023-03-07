// module.exports = onParentClick;

import collapse from '../utils/collapse';
import plusIcon from '../../assets/plusIcon.svg';
import minusIcon from '../../assets/minusIcon.svg';

export default function onKrClick(configOnClick, children, record, kr) {
	const { event } = configOnClick;
	event && event.preventDefault();

	const { loadConfig } = configOnClick;
	const config = loadConfig();
	const { loadParent } = config;
	console.log('in here', configOnClick, children);
	// If this person have `hasParent` is true,
	// attempt to load using the `loadParent` config function
	if (kr.parentId) {
		if (0 && !loadParent) {
			console.error('react-org-chart.onClick: loadParent() not found in config');
			return;
		}

		const result = loadParent(record, kr);
		const handler = handleResult(config, record, children);

		// Check if the result is a promise and render the children
		if (result.then) {
			return result.then(handler);
		} else {
			return handler(result);
		}
	}
}

function handleResult(config, record, datum) {
	const { tree, render } = config;

	return (children) => {
		const result = children;

		// Collapse the nested children
		//children.forEach(collapse);

		result.children.forEach((child) => {
			if (!tree.nodes(datum)[0]._children) {
				tree.nodes(datum)[0]._children = [];
			}

			child.x = datum.x;
			child.y = datum.y;
			child.x0 = datum.x0;
			child.y0 = datum.y0;

			tree.nodes(datum)[0]._children.push(child);
		});

		render({
			...config,
			treeData: { ...result },
			sourceNode: result,
		});
		// Pass in the newly rendered datum as the sourceNode
		// which tells the child nodes where to animate in from
	};
}
