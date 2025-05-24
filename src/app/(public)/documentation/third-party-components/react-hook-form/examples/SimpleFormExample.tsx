import { Controller, useForm } from 'react-hook-form';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import Typography from '@mui/material/Typography';
import Autocomplete from '@mui/material/Autocomplete';
import _ from 'lodash';
import clsx from 'clsx';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormHelperText from '@mui/material/FormHelperText';
import { DateTimePicker } from '@mui/x-date-pickers';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { DevTool } from '@hookform/devtools';

let renderCount = 0;

const options = [
	{
		value: 'chocolate',
		label: 'Chocolate'
	},
	{
		value: 'strawberry',
		label: 'Strawberry'
	},
	{
		value: 'vanilla',
		label: 'Vanilla'
	}
];

/**
 * Form Validation Schema
 */
const schema = z.object({
	TextField: z.string().nonempty('You must enter a value'),
	Native: z.string().nonempty('You must enter a value'),
	Select: z
		.string()
		.nonempty('You must select a value')
		.refine((val) => ['20', '30'].includes(val), 'Select 20 or 30.'),
	Checkbox: z.boolean().refine((val) => val === true, 'You must check.'),
	Switch: z.boolean().refine((val) => val === true, 'You must turn it on.'),
	RadioGroup: z.string().superRefine((val, ctx) => {
		if (val !== 'female') {
			ctx.addIssue({
				code: z.ZodIssueCode.custom,
				message: 'You must select female.'
			});
		}
	}),
	Autocomplete: z.array(z.string()).min(2, 'Select at least two.'),
	DateTimePicker: z.string().refine((val) => val === null || val.trim().length > 0, 'You must select a date')
});

type FormType = z.infer<typeof schema>;

const defaultValues: FormType = {
	Native: '',
	TextField: '',
	Select: '',
	Autocomplete: [],
	Checkbox: false,
	Switch: false,
	RadioGroup: 'male',
	DateTimePicker: ''
};

/**
 * Simple Form Example
 */
function SimpleFormExample() {
	const { handleSubmit, register, reset, control, watch, formState } = useForm<FormType>({
		defaultValues,
		mode: 'all',
		resolver: zodResolver(schema)
	});

	const { isValid, dirtyFields, errors, touchedFields } = formState;

	renderCount += 1;

	const data = watch();

	return (
		<div className="flex w-full max-w-screen-md items-start justify-start">
			<form
				className="flex w-1/2 flex-col gap-4"
				// eslint-disable-next-line no-console
				onSubmit={handleSubmit((_data) => console.info(_data))}
			>
				<div>
					<Typography className="mb-1 text-base font-medium">Native Input:</Typography>

					<input
						className={clsx('rounded-lg border-1 outline-hidden', !!errors.Native && 'border-red')}
						{...register('Native')}
						required
					/>

					{!!errors.Native && (
						<FormHelperText
							className="mt-2"
							color="error"
							error={!!errors.Native}
						>
							{errors?.Native?.message}
						</FormHelperText>
					)}
				</div>

				<Controller
					name="Checkbox"
					control={control}
					render={({ field: { onChange, value, onBlur, ref } }) => (
						<FormControl
							error={!!errors.Checkbox}
							required
						>
							<FormLabel>MUI Checkbox</FormLabel>
							<FormControlLabel
								label="I agree"
								control={
									<Checkbox
										checked={value}
										onBlur={onBlur}
										onChange={(ev) => onChange(ev.target.checked)}
										required
									/>
								}
							/>
							<FormHelperText>{errors?.Checkbox?.message}</FormHelperText>
						</FormControl>
					)}
				/>
				<Controller
					render={({ field }) => (
						<FormControl
							error={!!errors.RadioGroup}
							required
						>
							<FormLabel>Radio Group</FormLabel>
							<RadioGroup
								{...field}
								aria-label="gender"
								name="gender1"
							>
								<FormControlLabel
									value="female"
									control={<Radio />}
									label="Female"
								/>
								<FormControlLabel
									value="male"
									control={<Radio />}
									label="Male"
								/>
							</RadioGroup>
							<FormHelperText>{errors?.RadioGroup?.message}</FormHelperText>
						</FormControl>
					)}
					name="RadioGroup"
					control={control}
				/>

				<Controller
					name="TextField"
					control={control}
					render={({ field }) => (
						<FormControl className="w-full">
							<FormLabel>MUI TextField</FormLabel>
							<TextField
								{...field}
								label="MUI TextField"
								variant="outlined"
								error={!!errors.TextField}
								helperText={errors?.TextField?.message}
								required
								fullWidth
							/>
						</FormControl>
					)}
				/>
				<Controller
					render={({ field }) => (
						<FormControl
							error={!!errors.Select}
							required
							fullWidth
						>
							<FormLabel>MUI Select</FormLabel>
							<Select
								{...field}
								variant="outlined"
								fullWidth
							>
								<MenuItem value="10">Ten (10)</MenuItem>
								<MenuItem value="20">Twenty (20)</MenuItem>
								<MenuItem value="30">Thirty (30)</MenuItem>
							</Select>
							<FormHelperText>{errors?.Select?.message}</FormHelperText>
						</FormControl>
					)}
					name="Select"
					control={control}
				/>
				<Controller
					name="Switch"
					control={control}
					render={({ field: { onChange, value, ref, onBlur } }) => (
						<FormControl
							required
							error={!!errors.Switch}
						>
							<FormLabel>MUI Switch</FormLabel>
							<Switch
								checked={value}
								onBlur={onBlur}
								onChange={(ev) => onChange(ev.target.checked)}
								required
							/>
							<FormHelperText>{errors?.Switch?.message}</FormHelperText>
						</FormControl>
					)}
				/>
				<Controller
					name="Autocomplete"
					control={control}
					render={({ field: { onChange, value, onBlur, ref } }) => (
						<FormControl>
							<FormLabel>MUI Autocomplete</FormLabel>
							<Autocomplete
								multiple
								options={options.map((option) => option.value)}
								getOptionLabel={(option) => options.find((o) => o.value === option)?.label || ''}
								renderInput={(params) => (
									<TextField
										{...params}
										placeholder="Select multiple tags"
										error={!!errors.Autocomplete}
										helperText={errors?.Autocomplete?.message}
										onBlur={onBlur}
										inputRef={ref}
									/>
								)}
								filterSelectedOptions
								value={value || []}
								onChange={(_event, newValue) => {
									onChange(newValue);
								}}
							/>
						</FormControl>
					)}
				/>

				<Controller
					name="DateTimePicker"
					control={control}
					render={({ field: { onChange, value } }) => (
						<FormControl>
							<FormLabel htmlFor="date-time-picker">MUI DateTimePicker</FormLabel>
							<DateTimePicker
								value={new Date(value)}
								onChange={(val) => {
									onChange(val.toISOString());
								}}
								slotProps={{
									textField: {
										id: 'date-time-picker',
										fullWidth: true,
										variant: 'outlined',
										size: 'small',
										error: !!errors.DateTimePicker,
										helperText: errors?.DateTimePicker?.message
									}
								}}
							/>
						</FormControl>
					)}
				/>

				<div className="mt-4 flex items-center gap-4">
					<Button
						variant="contained"
						color="secondary"
						type="submit"
						disabled={_.isEmpty(dirtyFields) || !isValid}
					>
						Submit
					</Button>

					<Button
						type="button"
						onClick={() => {
							reset(defaultValues);
						}}
					>
						Reset Form
					</Button>
				</div>
			</form>

			<div className="my-12 w-1/2 p-6">
				<div className="mb-3">
					<Typography>Is Valid: {isValid ? 'true' : 'false'}</Typography>
				</div>

				<div className="mb-3">
					<Typography>Form data</Typography>
				</div>

				<div className="mb-3">
					<pre className="language-js w-100 p-6">{JSON.stringify(data, null, 2)}</pre>
				</div>

				<div className="mb-3">
					<Typography>Touched fields</Typography>

					<pre className="language-js w-100 p-6">{JSON.stringify(touchedFields, null, 2)}</pre>
				</div>

				<div className="mb-3">
					<Typography
						className="text-md mt-4 font-medium italic"
						color="text.secondary"
					>
						Render Count: {renderCount}
					</Typography>
				</div>
			</div>
			<DevTool
				control={control}
				styles={{ button: { position: 'relative' } }}
			/>
		</div>
	);
}

export default SimpleFormExample;
