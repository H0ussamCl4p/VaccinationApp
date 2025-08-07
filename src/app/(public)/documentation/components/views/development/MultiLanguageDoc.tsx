import FuseHighlight from "@fuse/core/FuseHighlight";
import Typography from "@mui/material/Typography";
import i18Raw from "@i18n/i18n.ts?raw";
import i18nProviderRaw from "@i18n/I18nProvider.tsx?raw";

/**
 * Theme Layouts Doc
 * This document provides information on how to use theme layouts.
 */
function MultiLanguageDoc() {
  return (
    <>
      <Typography variant="h4" className="mb-10 font-bold">
        Multi Language
      </Typography>

      <Typography className="mb-4" component="p">
        Fuse React uses{" "}
        <a
          href="https://react.i18next.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <code>react-i18next</code>
        </a>{" "}
        for to support multiple languages.
      </Typography>

      <Typography
        className="mb-4 rounded-xl border-1 bg-yellow-50 p-4 text-gray-800"
        component="p"
      >
        Although most people don't require multi-language capabilities for their
        apps, we have chosen NOT to incorporate translations into every
        application. To get a glimpse of how translations work in practice, try
        visiting the Mail app and altering the language in the Toolbar. This is
        the only app specifically configured with translations for demonstration
        purposes. If you wish to delve into the details, you can review the
        source code for an example of how they are used.
      </Typography>

      <Typography className="mt-5 mb-2.5 text-2xl font-bold" variant="h5">
        Usage
      </Typography>

      <Typography className="mb-4" component="p">
        To use the translations, create a translation file called{" "}
        <code>i18n/en.ts</code> within the folder of the app you would like to
        use them with. For example, to use the translations in the Mail app,
        create this file inside the <code>apps/mail</code> folder.
      </Typography>

      <FuseHighlight component="pre" className="language-jsx mb-6">
        {`{
  "COMPOSE": "Compose",
  "DRAFT": "Draft",
  "SENT": "Sent",
  "TRASH": "Trash",
  "SPAM": "Spam",
  "JUNK": "Junk",
  "IMPORTANT": "Important",
  "STARRED": "Starred",
  "UNREAD": "Unread",
  "SEARCH": "Search",
  "REFRESH": "Refresh",
  "DELETE": "Delete",
  "MARK_AS_READ": "Mark as read",
  "MARK_AS_UNREAD": "Mark as unread",
  "MOVE_TO": "Move to",
  "COPY_TO": "Copy to",
  "LABELS": "Labels",
  "FILTER_BY": "Filter by",
  "SORT_BY": "Sort by",
  "SELECT_ALL": "Select all",
  "DESELECT_ALL": "Deselect all",
  "NO_MESSAGES": "No messages",
  "LOADING": "Loading...",
  "ERROR_LOADING": "Error loading messages",
  "CONFIRM_DELETE": "Are you sure you want to delete this message?",
  "CONFIRM_MARK_AS_READ": "Mark as read?",
  "CONFIRM_MARK_AS_UNREAD": "Mark as unread?",
  "CONFIRM_MOVE_TO": "Move to",
  "CONFIRM_COPY_TO": "Copy to",
  "CONFIRM_ADD_LABEL": "Add label",
  "CONFIRM_REMOVE_LABEL": "Remove label",
  "CONFIRM_ARCHIVE": "Archive",
  "CONFIRM_SPAM": "Report as spam",
  "CONFIRM_NOT_SPAM": "Not spam",
  "CONFIRM_IMPORTANT": "Mark as important",
  "CONFIRM_UNIMPORTANT": "Unmark as important",
  "CONFIRM_STARRED": "Star this message?",
  "CONFIRM_UNSTARRED": "Unstar this message?",
  "CONFIRM_PRINT": "Print this message?",
  "CONFIRM_DOWNLOAD": "Download this message?",
  "CONFIRM_REPLY": "Reply to this message?",
  "CONFIRM_FORWARD": "Forward this message?",
  "CONFIRM_COMPOSE": "Compose a new message?",
  "CONFIRM_SETTINGS": "Change settings?",
  "CONFIRM_LOGOUT": "Logout?",
  "CONFIRM_DISCARD": "Discard changes?",
  "CONFIRM_SAVE": "Save changes?",
  "CONFIRM_CANCEL": "Cancel changes?",
  "CONFIRM_CLOSE": "Close without saving?",
  "CONFIRM_OPEN": "Open this message?",
  "CONFIRM_VIEW": "View this message?",
  "CONFIRM_EDIT": "Edit this message?",
  "CONFIRM_UPDATE": "Update this message?",
  "CONFIRM_SEND": "Send this message?",
  "CONFIRM_SEND_LATER": "Send this message later?",
  "CONFIRM_SCHEDULE": "Schedule this message?",
  "CONFIRM_RESCHEDULE": "Reschedule this message?",
  "CONFIRM_UNSCHEDULE": "Unschedule this message?",
  "CONFIRM_DELETE_FOREVER": "Delete forever?",
  "CONFIRM_EMPTY_TRASH": "Empty trash?",
  "CONFIRM_EMPTY_SPAM": "Empty spam?",
  "CONFIRM_EMPTY_JUNK": "Empty junk?",
  "CONFIRM_EMPTY_ARCHIVE": "Empty archive?",
  "CONFIRM_EMPTY_IMPORTANT": "Remove all important markers?",
  "CONFIRM_EMPTY_STARRED": "Remove all stars?",
  "CONFIRM_EMPTY_UNREAD": "Mark all as read?",
  "CONFIRM_EMPTY_SENT": "Remove all sent markers?",
  "CONFIRM_EMPTY_DRAFT": "Remove all draft markers?",
  "CONFIRM_EMPTY_ALL": "Remove all markers?",
  "CONFIRM_IMPORT": "Import messages?",
  "CONFIRM_EXPORT": "Export messages?",
  "CONFIRM_PRINT_ALL": "Print all messages?",
  "CONFIRM_DOWNLOAD_ALL": "Download all messages?",
  "CONFIRM_REPLY_ALL": "Reply to all?",
  "CONFIRM_FORWARD_ALL": "Forward all?",
  "CONFIRM_COMPOSE_ALL": "Compose a new message to all?",
  "CONFIRM_SETTINGS_ALL": "Change settings for all?",
  "CONFIRM_LOGOUT_ALL": "Logout from all?",
  "CONFIRM_DISCARD_ALL": "Discard changes for all?",
  "CONFIRM_SAVE_ALL": "Save changes for all?",
  "CONFIRM_CANCEL_ALL": "Cancel changes for all?",
  "CONFIRM_CLOSE_ALL": "Close without saving for all?",
  "CONFIRM_OPEN_ALL": "Open all messages?",
  "CONFIRM_VIEW_ALL": "View all messages?",
  "CONFIRM_EDIT_ALL": "Edit all messages?",
  "CONFIRM_UPDATE_ALL": "Update all messages?",
  "CONFIRM_SEND_ALL": "Send all messages?",
  "CONFIRM_SEND_LATER_ALL": "Send all messages later?",
  "CONFIRM_SCHEDULE_ALL": "Schedule all messages?",
  "CONFIRM_RESCHEDULE_ALL": "Reschedule all messages?",
  "CONFIRM_UNSCHEDULE_ALL": "Unschedule all messages?",
  "CONFIRM_DELETE_FOREVER_ALL": "Delete forever for all?",
  "CONFIRM_EMPTY_TRASH_ALL": "Empty trash for all?",
  "CONFIRM_EMPTY_SPAM_ALL": "Empty spam for all?",
  "CONFIRM_EMPTY_JUNK_ALL": "Empty junk for all?",
  "CONFIRM_EMPTY_ARCHIVE_ALL": "Empty archive for all?",
  "CONFIRM_EMPTY_IMPORTANT_ALL": "Remove all important markers for all?",
  "CONFIRM_EMPTY_STARRED_ALL": "Remove all stars for all?",
  "CONFIRM_EMPTY_UNREAD_ALL": "Mark all as read for all?",
  "CONFIRM_EMPTY_SENT_ALL": "Remove all sent markers for all?",
  "CONFIRM_EMPTY_DRAFT_ALL": "Remove all draft markers for all?",
  "CONFIRM_EMPTY_ALL_ALL": "Remove all markers for all?"
}`}
      </FuseHighlight>

      <Typography className="mb-4" component="p">
        And register the language file with{" "}
        <code>i18next.addResourceBundle()</code> at
        <code>src/app/(control-panel)/apps/mailbox/i18n/index.ts</code>
      </Typography>

      <Typography className="mb-4" component="p">
        And use in a component with <code>useTranslation</code> hook as below:
      </Typography>

      <FuseHighlight component="pre" className="language-jsx mb-6">
        {`
                        import {useTranslation} from 'react-i18next';

                        const {t} = useTranslation('mailApp');
                    
                        return (
                            <div className="p-6">
                                <Button
                                    variant="contained"
                                    color="primary"
                                    className="w-full"
                                    onClick={handleOpenDialog}
                                >
                                    {t('COMPOSE')}
                                </Button>
                        `}
      </FuseHighlight>

      <Typography className="mt-5 mb-2.5 text-2xl font-bold" variant="h5">
        Default Language
      </Typography>

      <Typography className="mb-4" component="p">
        To change the default language of the Fuse React, you need to change{" "}
        <code>lng</code> setting in the file <code>@i18n/i18n.ts</code>
      </Typography>

      <Typography className="mb-4" component="p">
        You can change "eng" value to "ar" to test it out.
      </Typography>

      <FuseHighlight component="pre" className="language-jsx mb-6">
        {i18Raw}
      </FuseHighlight>

      <Typography className="mt-5 mb-2.5 text-2xl font-bold" variant="h5">
        Changing Language
      </Typography>

      <Typography className="mb-4" component="p">
        You should use <code>changeLanguage</code> in the hook to change
        language dynamically:
      </Typography>

      <FuseHighlight component="pre" className="language-jsx mb-6">
        {`
import useI18n from '@i18n/useI18n';

const { changeLanguage } = useI18n();

const handleLanguageChange = async (newLanguageId) => {
  await changeLanguage(newLanguageId);
};
                        `}
      </FuseHighlight>

      <Typography className="mb-4" component="p">
        Checkout example usage at
        <code>app/theme-layouts/components/LanguageSwitcher.tsx</code>
      </Typography>

      <Typography className="mt-5 mb-2.5 text-2xl font-bold" variant="h5">
        I18n Provider
      </Typography>

      <Typography className="mb-4" component="p">
        Fuse React uses a custom I18nProvider to manage language settings and
        provide language-related functionality throughout the application. The
        I18nProvider is defined in <code>@i18n/I18nProvider.tsx</code>.
      </Typography>

      <Typography className="mb-4" component="p">
        Key features of the I18nProvider:
      </Typography>

      <ul className="mb-4 list-inside list-disc">
        <li>Manages available languages</li>
        <li>Provides current language and language direction</li>
        <li>Offers a function to change the current language</li>
        <li>Integrates with Fuse settings to update the layout direction</li>
      </ul>

      <Typography className="mb-4" component="p">
        Here's the implementation of the I18nProvider:
      </Typography>

      <FuseHighlight component="pre" className="language-typescript mb-6">
        {i18nProviderRaw}
      </FuseHighlight>

      <Typography className="mb-4" component="p">
        To use the I18nProvider in your components, you can import and use the{" "}
        <code>useI18n</code> hook:
      </Typography>

      <FuseHighlight component="pre" className="language-jsx mb-6">
        {`
import useI18n from '@i18n/useI18n';

function MyComponent() {
  const { language, changeLanguage, langDirection } = useI18n();

  return (
    <div>
      <p>Current language: {language.title}</p>
      <p>Language direction: {langDirection}</p>
      <button onClick={() => changeLanguage('ar')}>
        Switch to Arabic
      </button>
    </div>
  );
}
				`}
      </FuseHighlight>
    </>
  );
}

export default MultiLanguageDoc;
