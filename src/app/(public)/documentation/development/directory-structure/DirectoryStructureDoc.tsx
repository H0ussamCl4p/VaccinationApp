import Typography from '@mui/material/Typography';
import FuseHighlight from '@fuse/core/FuseHighlight';

/**
 * Directory Structure Doc
 * This document explains the directory structure and naming conventions used in Fuse React.
 */
function DirectoryStructureDoc() {
	return (
		<>
			<Typography
				variant="h4"
				className="mb-10 font-bold"
			>
				Directory Structure and Naming Conventions
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				This document explains the directory structure and naming conventions used in Fuse React. Fuse React is
				a modular approach based on route settings determined from config files. The directory structure and
				naming conventions are designed to make it easy to navigate and understand the codebase.
			</Typography>
			<FuseHighlight
				component="pre"
				className="language-jsx my-6"
			>
				{`
				├── contacts
            ├── ContactsApp.tsx
            ├── ContactsAppRoute.tsx
            ├── api
            │   ├── contactsApi.ts
            │   ├── hooks
            │   │   ├── contacts
            │   │   ├── countries
            │   │   └── tags
            │   └── types.ts
            ├── components
            │   ├── ContactTitle.tsx
            │   ├── ContactsHeader.tsx
            │   ├── ContactsSidebarContent.tsx
            │   ├── contact-list
            │   │   ├── ContactListItem.tsx
            │   │   └── ContactsList.tsx
            │   ├── email-selector
            │   │   ├── ContactEmailSelector.tsx
            │   │   └── EmailInput.tsx
            │   └── phone-number-selector
            │       ├── CountryCodeSelector.tsx
            │       ├── PhoneNumberInput.tsx
            │       └── PhoneNumberSelector.tsx
            ├── contact
            │   ├── ContactNewEditForm.tsx
            │   └── ContactView.tsx
            ├── context
            │   └── ContactsAppContext.tsx
            ├── hooks
            │   ├── useFilteredContacts.ts
            │   ├── useGroupedContacts.ts
            │   └── useSearch.ts
            └── models
                ├── ContactModel.ts
                ├── CountryModel.ts
                └── TagModel.ts
        `}
			</FuseHighlight>
			<Typography
				className="mb-4"
				component="p"
			>
				The directory structure of Fuse React is organized by route, with each route having its own directory.
				As shown in the example above, a route (like "/contacts") contains several subdirectories that organize
				all the functionality needed for that route to work properly.
			</Typography>
			<Typography
				variant="h6"
				className="mt-8 mb-2 font-semibold"
			>
				Directory and File Naming Conventions
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Directories:</strong> named in lowercase and use hyphens to separate words. Example: `chat`,
				`contacts`, `contact-form`.
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Files:</strong> named in PascalCase and use the name of the component, type, or model they
				represent. Example: `ContactsApp.tsx`.
			</Typography>
			<Typography
				variant="h6"
				className="mt-8 mb-2 font-semibold"
			>
				Route Structure Breakdown
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Main Application:</strong> The root of each route typically contains the main application
				component and route definition (e.g., `ContactsApp.tsx`, `ContactsAppRoute.tsx`).
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Components:</strong> named in PascalCase and organized in a `components` directory. Related
				components can be grouped in subdirectories. Example: `ContactsHeader.tsx`,
				`contact-list/ContactListItem.tsx`.
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Views/Pages:</strong> Specific views or pages are often separated in their own directories.
				Example: `contact/ContactView.tsx`, `contact/ContactNewEditForm.tsx`.
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Context:</strong> React context providers and related files are placed in a `context` directory.
				These files manage shared state across components within the route. Example:
				`context/ContactsAppContext.tsx`.
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Hooks:</strong> Custom React hooks are placed in a `hooks` directory. These files contain
				reusable logic separated from the UI. Example: `hooks/useFilteredContacts.ts`, `hooks/useSearch.ts`.
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Models:</strong> named in PascalCase and placed in a `models` directory. These files define the
				data structures used in the route. Example: `models/ContactModel.ts`, `models/CountryModel.ts`.
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>API:</strong> API-related files are organized in an `api` directory with the following
				structure:
				<ul className="list-disc ml-8 mt-2">
					<li>
						API files are named in camelCase (e.g., `contactsApi.ts`) and contain the API endpoints and
						request functions
					</li>
					<li>
						Tanstack Query (formerly React Query) is used for data fetching, caching, and state management
					</li>
					<li>
						Type definitions are centralized in a `types.ts` file for better type safety and reusability
					</li>
					<li>
						API-related hooks are organized in a dedicated `hooks` folder, grouped by entity (e.g.,
						`/api/hooks/contacts`)
					</li>
				</ul>
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Sidebars/Tabs/Sections/Dialogs:</strong> These UI components use PascalCase naming and may have
				their own dedicated directories when needed. Example: `components/ContactsSidebarContent.tsx`.
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Route files:</strong> named in PascalCase and use the name of the route they represent, followed
				by `Route`. Example: `ContactsAppRoute.tsx`.
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				By following these conventions, developers can quickly find the files and components they need and
				understand their purpose. This makes it easier to navigate and maintain the codebase, especially as the
				project grows in size and complexity.
			</Typography>
			<Typography
				className="mb-4"
				component="p"
			>
				<strong>Benefits of route-based organization:</strong>
			</Typography>
			<ul className="list-disc ml-8 mb-4">
				<li>Each route is self-contained with all necessary components, hooks, models, and API calls</li>
				<li>Makes it easier to understand the codebase by focusing on one route at a time</li>
				<li>Facilitates code splitting and lazy loading for better performance</li>
				<li>Improves maintainability by clearly separating concerns</li>
			</ul>
			<Typography
				className="mb-4"
				component="p"
			>
				Before diving into the code, understanding Fuse React's directory structure will significantly improve
				your development experience.
			</Typography>
		</>
	);
}

export default DirectoryStructureDoc;
