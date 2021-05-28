'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
/**
 * Local data for diagram layouts
 */

exports.localBindData = [
	{ Id: 'parent', Role: 'Board', color: '#71AF17', children: ['group', 'group1'] },
	//{ Id: '1', Role: 'General Manager', Manager: 'parent', ChartType: 'right', color: '#71AF17' },
	//{ Id: '11', Role: 'Assistant General Manager', Manager: 'parent', color: '#71AF17' },
	{ Id: '2', Role: 'Human Resource Manager', Manager: 'group', ChartType: 'right', color: '#1859B7' },
	{ Id: '3', Role: 'Trainers', Manager: 'group', color: '#2E95D8' },
	{ Id: '4', Role: 'Recruiting Team', Manager: 'group', color: '#2E95D8' },
	{ Id: '5', Role: 'Finance Asst. Manager', Manager: 'group1', color: '#2E95D8' },
	{ Id: '6', Role: 'Design Manager', Manager: 'group1', ChartType: 'right', color: '#1859B7' },
	{ Id: '7', Role: 'Design Supervisor', Manager: 'group1', color: '#2E95D8' },
	//{ Id: '8', Role: 'Development Supervisor', Manager: 'parent', color: '#2E95D8' },
	//{ Id: '9', Role: 'Drafting Supervisor', Manager: 'parent', color: '#2E95D8' },
	//{ Id: '10', Role: 'Operations Manager', Manager: 'parent', ChartType: 'right', color: '#1859B7' },
	//{ Id: '11', Role: 'Statistics Department', Manager: 'parent', color: '#2E95D8' },
	//{ Id: '12', Role: 'Logistics Department', Manager: 'parent', color: '#2E95D8' },
	//{ Id: '16', Role: 'Marketing Manager', Manager: 'parent', ChartType: 'right', color: '#1859B7' },
	//{ Id: '17', Role: 'Overseas Sales Manager', Manager: 'parent', color: '#2E95D8' },
	//{ Id: '18', Role: 'Petroleum Manager', Manager: 'parent', color: '#2E95D8' },
	//{ Id: '20', Role: 'Service Department Manager', Manager: 'parent', color: '#2E95D8' },
	//{ Id: '21', Role: 'Quality Control Department', Manager: 'parent', color: '#2E95D8' },
	{
		Id: 'group',
		children: ['2', '3', '4'],
		Manager: 'parent',
	},
	{
		Id: 'group1',
		children: ['5', '6', '7'],
		Manager: 'parent',
	},
];
