/**
 * The authRoles object defines the authorization roles for the Fuse application.
 */
// Normalized role keys (lowercase, without ROLE_ prefix) should be produced by auth layer.
// Backend provides roles like ROLE_USER, ROLE_ADMIN, ROLE_ROOT (moderator removed).

const authRoles = {
	/** Single-role groups */
	admin: ['admin'],
	root: ['root'],

	/** Staff = admin + staff (legacy) + root */
	staff: ['admin', 'staff', 'root'],

	/** User = any logged-in functional role (user + staff + admin + root) */
	user: ['user', 'staff', 'admin', 'root'],

	/** All authenticated (alias) */
	allAuthenticated: ['user', 'staff', 'admin', 'root'],

	/** Public only */
	onlyGuest: []
} as const;

export default authRoles;
