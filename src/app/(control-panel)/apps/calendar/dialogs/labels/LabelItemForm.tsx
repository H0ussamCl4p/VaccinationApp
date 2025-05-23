import { Controller, useForm } from 'react-hook-form';
import TextField from '@mui/material/TextField';
import Input from '@mui/material/Input';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import ListItem from '@mui/material/ListItem';
import clsx from 'clsx';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useEffect } from 'react';
import { useDebounce } from '@fuse/hooks';
import _ from 'lodash';
import FormLabel from '@mui/material/FormLabel';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CalendarLabel } from '../../api/types';
import { useDeleteLabel } from '../../api/hooks/labels/useDeleteLabel';
import { useUpdateLabel } from '../../api/hooks/labels/useUpdateLabel';
import { useFuseDialog } from '@fuse/core/FuseDialog/FuseDialogContext';

/**
 * Form Validation Schema
 */
const schema = z.object({
	id: z.string().optional(),
	title: z.string().nonempty('You must enter a label title'),
	color: z.string().optional()
});

type FormType = z.infer<typeof schema>;

type NewLabelFormProps = {
	label: CalendarLabel;
	isLast: boolean;
};

/**
 * The new label form.
 */
function NewLabelForm(props: NewLabelFormProps) {
	const { label, isLast } = props;
	const { openDialog } = useFuseDialog();
	const { mutate: deleteLabel } = useDeleteLabel();
	const { mutate: updateLabel } = useUpdateLabel();

	const { control, formState, reset, watch } = useForm<FormType>({
		mode: 'onChange',
		defaultValues: label,
		resolver: zodResolver(schema)
	});

	const { errors } = formState;
	const form = watch();

	useEffect(() => {
		reset(label);
	}, [label, reset]);

	const debouncedUpdateLabel = useDebounce((_form: FormType) => {
		if (!_.isEqual(_form, label)) {
			const { title, color } = _form;
			updateLabel({ id: label.id, title, color });
		}
	}, 300);

	useEffect(() => {
		debouncedUpdateLabel(form);
	}, [debouncedUpdateLabel, form]);

	function handleOnRemove() {
		openDialog({
			id: 'confirm-delete-label',
			content: ({ handleClose }) => (
				<>
					<DialogTitle id="alert-dialog-title">Are you sure?</DialogTitle>
					<DialogContent>
						<DialogContentText id="alert-dialog-description">
							All associated events will be removed.
						</DialogContentText>
					</DialogContent>
					<DialogActions>
						<Button
							onClick={handleClose}
							color="primary"
						>
							Disagree
						</Button>
						<Button
							onClick={async () => {
								await deleteLabel(label.id);

								handleClose();
							}}
							color="primary"
							autoFocus
						>
							Agree
						</Button>
					</DialogActions>
				</>
			)
		});
	}

	return (
		<ListItem
			className="mb-2 p-0"
			dense
		>
			<Controller
				name="title"
				control={control}
				render={({ field }) => (
					<TextField
						{...field}
						className={clsx('flex flex-1')}
						error={!!errors.title}
						helperText={errors?.title?.message}
						placeholder="Create new label"
						variant="outlined"
						slotProps={{
							input: {
								startAdornment: (
									<InputAdornment position="start">
										<Controller
											name="color"
											control={control}
											render={({ field: { onChange: _onChange, value: _value } }) => (
												<FormLabel
													className="h-3 w-3 shrink-0 rounded-full"
													sx={{ backgroundColor: _value }}
												>
													<Input
														value={_value}
														onChange={(ev) => {
															_onChange(ev.target.value);
														}}
														type="color"
														className="opacity-0"
													/>
												</FormLabel>
											)}
										/>
									</InputAdornment>
								),
								endAdornment: !isLast && (
									<InputAdornment position="end">
										<IconButton
											onClick={handleOnRemove}
											className="p-0"
											aria-label="Delete"
											size="small"
										>
											<FuseSvgIcon color="action">heroicons-outline:trash</FuseSvgIcon>
										</IconButton>
									</InputAdornment>
								)
							}
						}}
					/>
				)}
			/>
		</ListItem>
	);
}

export default NewLabelForm;
