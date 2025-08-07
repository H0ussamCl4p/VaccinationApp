export type SettingsAccount = {
	id?: string;
	name?: string;
	username?: string;
	title?: string;
	company?: string;
	about?: string;
	email?: string;
	phone?: string;
	country?: string;
	language?: string;
};


export type SettingsSecurity = {
	id: string;
	currentPassword?: string;
	newPassword?: string;
	twoStepVerification?: boolean;
	askPasswordChange?: boolean;
};



