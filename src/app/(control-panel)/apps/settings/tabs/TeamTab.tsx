import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import IconButton from '@mui/material/IconButton';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Typography from '@mui/material/Typography';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { useTeamMembers } from '../api/hooks/team/useTeamMembers';
import { useUpdateTeamMembers } from '../api/hooks/team/useUpdateTeamMembers';

const roles = [
	{
		label: 'Read',
		value: 'read',
		description: 'Can read and clone this repository. Can also open and comment on issues and pull requests.'
	},
	{
		label: 'Write',
		value: 'write',
		description: 'Can read, clone, and push to this repository. Can also manage issues and pull requests.'
	},
	{
		label: 'Admin',
		value: 'admin',
		description:
			'Can read, clone, and push to this repository. Can also manage issues, pull requests, and repository settings, including adding collaborators.'
	}
];

function TeamTab() {
	const { data: teamMembers } = useTeamMembers();
	const { mutate: updateTeamMembers } = useUpdateTeamMembers();

	function handleRemoveMember(email: string) {
		updateTeamMembers(teamMembers?.filter((member) => member.email !== email));
	}

	return (
		<div>
			<TextField
				className="mb-2 w-full"
				label="Add team member"
				placeholder="Enter email"
				slotProps={{
					input: {
						startAdornment: (
							<InputAdornment position="start">
								<FuseSvgIcon>heroicons-outline:user</FuseSvgIcon>
							</InputAdornment>
						),
						endAdornment: (
							<InputAdornment position="end">
								<IconButton>
									<FuseSvgIcon>heroicons-outline:plus-circle</FuseSvgIcon>
								</IconButton>
							</InputAdornment>
						)
					},
					inputLabel: {
						shrink: true
					}
				}}
			/>
			{teamMembers?.length === 0 && (
				<Typography
					className="my-8 text-center"
					color="textSecondary"
				>
					No team members found.
				</Typography>
			)}
			<List>
				{teamMembers?.map((member) => (
					<ListItem
						divider
						key={member.email}
						disablePadding
						className="py-3"
					>
						<div className="flex flex-1 items-center">
							<ListItemAvatar>
								<Avatar
									src={member.avatar}
									alt={`Avatar °${member.name}`}
								/>
							</ListItemAvatar>
							<ListItemText
								primary={member.name}
								secondary={member.email}
								classes={{ secondary: 'truncate' }}
							/>
						</div>

						<div className="flex items-center gap-1">
							<div>
								<Select
									sx={{
										'& .MuiSelect-select': {
											minHeight: '0!important'
										}
									}}
									value={member.role}
									size="small"
								>
									{roles.map((role) => (
										<MenuItem
											key={role.value}
											value={role.value}
										>
											{role.label}
										</MenuItem>
									))}
								</Select>
							</div>
							<IconButton onClick={() => handleRemoveMember(member.email)}>
								<FuseSvgIcon>heroicons-outline:trash</FuseSvgIcon>
							</IconButton>
						</div>
					</ListItem>
				))}
			</List>
		</div>
	);
}

export default TeamTab;
