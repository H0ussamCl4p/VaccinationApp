/**
 * The authRoles object defines the authorization roles for the Fuse application.
 */
// Normalized role keys (lowercase, without ROLE_ prefix) should be produced by auth layer.
// Backend provides roles like ROLE_USER, ROLE_ADMIN, ROLE_ROOT, ROLE_MODERATOR.

const authRoles = {
	/** Single-role groups */
	admin: ['admin'],
	root: ['root'],
	moderator: ['moderator'],

	/** Staff = admin + staff (legacy) + moderator + root */
	staff: ['admin', 'staff', 'moderator', 'root'],

	/** User = any logged-in functional role (user + staff + admin + moderator + root) */
	user: ['user', 'staff', 'admin', 'moderator', 'root'],

	/** All authenticated (alias) */
	allAuthenticated: ['user', 'staff', 'admin', 'moderator', 'root'],

	/** Public only */
	onlyGuest: []
} as const;

export default authRoles;
