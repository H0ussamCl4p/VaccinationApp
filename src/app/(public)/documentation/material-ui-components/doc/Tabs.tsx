import FuseExample from '@fuse/core/FuseExample';
import FuseHighlight from '@fuse/core/FuseHighlight';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import BasicTabsComponent from '../components/tabs/BasicTabs';
import BasicTabsRaw from '../components/tabs/BasicTabs.tsx?raw';
import LabTabsComponent from '../components/tabs/LabTabs';
import LabTabsRaw from '../components/tabs/LabTabs.tsx?raw';
import TabsWrappedLabelComponent from '../components/tabs/TabsWrappedLabel';
import TabsWrappedLabelRaw from '../components/tabs/TabsWrappedLabel.tsx?raw';
import ColorTabsComponent from '../components/tabs/ColorTabs';
import ColorTabsRaw from '../components/tabs/ColorTabs.tsx?raw';
import DisabledTabsComponent from '../components/tabs/DisabledTabs';
import DisabledTabsRaw from '../components/tabs/DisabledTabs.tsx?raw';
import FullWidthTabsComponent from '../components/tabs/FullWidthTabs';
import FullWidthTabsRaw from '../components/tabs/FullWidthTabs.tsx?raw';
import CenteredTabsComponent from '../components/tabs/CenteredTabs';
import CenteredTabsRaw from '../components/tabs/CenteredTabs.tsx?raw';
import ScrollableTabsButtonAutoComponent from '../components/tabs/ScrollableTabsButtonAuto';
import ScrollableTabsButtonAutoRaw from '../components/tabs/ScrollableTabsButtonAuto.tsx?raw';
import ScrollableTabsButtonForceComponent from '../components/tabs/ScrollableTabsButtonForce';
import ScrollableTabsButtonForceRaw from '../components/tabs/ScrollableTabsButtonForce.tsx?raw';
import ScrollableTabsButtonVisibleComponent from '../components/tabs/ScrollableTabsButtonVisible';
import ScrollableTabsButtonVisibleRaw from '../components/tabs/ScrollableTabsButtonVisible.tsx?raw';
import ScrollableTabsButtonPreventComponent from '../components/tabs/ScrollableTabsButtonPrevent';
import ScrollableTabsButtonPreventRaw from '../components/tabs/ScrollableTabsButtonPrevent.tsx?raw';
import CustomizedTabsComponent from '../components/tabs/CustomizedTabs';
import CustomizedTabsRaw from '../components/tabs/CustomizedTabs.tsx?raw';
import VerticalTabsComponent from '../components/tabs/VerticalTabs';
import VerticalTabsRaw from '../components/tabs/VerticalTabs.tsx?raw';
import NavTabsComponent from '../components/tabs/NavTabs';
import NavTabsRaw from '../components/tabs/NavTabs.tsx?raw';
import IconTabsComponent from '../components/tabs/IconTabs';
import IconTabsRaw from '../components/tabs/IconTabs.tsx?raw';
import IconLabelTabsComponent from '../components/tabs/IconLabelTabs';
import IconLabelTabsRaw from '../components/tabs/IconLabelTabs.tsx?raw';
import IconPositionTabsComponent from '../components/tabs/IconPositionTabs';
import IconPositionTabsRaw from '../components/tabs/IconPositionTabs.tsx?raw';
import AccessibleTabs1Component from '../components/tabs/AccessibleTabs1';
import AccessibleTabs1Raw from '../components/tabs/AccessibleTabs1.tsx?raw';
import AccessibleTabs2Component from '../components/tabs/AccessibleTabs2';
import AccessibleTabs2Raw from '../components/tabs/AccessibleTabs2.tsx?raw';

function TabsDoc(props) {
    return (
        <>
            <Button
                className="normal-case absolute right-0 not-prose"
                variant="contained"
                color="secondary"
                component="a"
                href="https://mui.com/components/tabs"
                target="_blank"
                role="button"
                size="small"
                startIcon={<FuseSvgIcon>lucide:external-link</FuseSvgIcon>}
            >
                Reference
            </Button>
            <Typography
                className="text-5xl my-4 font-bold"
                component="h1"
            >
                Tabs
            </Typography>
            <Typography className="description">
                Tabs make it easy to explore and switch between different views.
            </Typography>

            <Typography
                className="text-base mb-8"
                component="div"
            >
                Tabs organize and allow navigation between groups of content that are related and at the same level of
                hierarchy.
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Introduction
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                Tabs are implemented using a collection of related components:
            </Typography>
            <ul className="flex flex-col gap-4">
                <li>
                    <code>{`<Tab />`}</code> - the tab element itself. Clicking on a tab displays its corresponding
                    panel.
                </li>
                <li>
                    <code>{`<Tabs />`}</code> - the container that houses the tabs. Responsible for handling focus and
                    keyboard navigation between tabs.
                </li>
            </ul>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="BasicTabs.js"
                    className="my-4"
                    iframe={false}
                    component={BasicTabsComponent}
                    raw={BasicTabsRaw}
                />
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Basics
            </Typography>

            <FuseHighlight
                component="pre"
                className="language-jsx"
            >
                {` 
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
`}
            </FuseHighlight>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Experimental API
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <code>@mui/lab</code> offers utility components that inject props to implement accessible tabs
                following{' '}
                <a href="https://www.w3.org/WAI/ARIA/apg/patterns/tabs/">WAI-ARIA Authoring Practices</a>:
            </Typography>
            <ul className="flex flex-col gap-4">
                <li>
                    <code>{`<TabList />`}</code> - the container that houses the tabs. Responsible for handling focus
                    and keyboard navigation between tabs.
                </li>
                <li>
                    <code>{`<TabPanel />`}</code> - the card that hosts the content associated with a tab.
                </li>
                <li>
                    <code>{`<TabContext />`}</code> - the top-level component that wraps the Tab List and Tab Panel
                    components.
                </li>
            </ul>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="LabTabs.js"
                    className="my-4"
                    iframe={false}
                    component={LabTabsComponent}
                    raw={LabTabsRaw}
                />
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Wrapped labels
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                Long labels will automatically wrap on tabs. If the label is too long for the tab, it will overflow, and
                the text will not be visible.
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="TabsWrappedLabel.js"
                    className="my-4"
                    iframe={false}
                    component={TabsWrappedLabelComponent}
                    raw={TabsWrappedLabelRaw}
                />
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Colored tab
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="ColorTabs.js"
                    className="my-4"
                    iframe={false}
                    component={ColorTabsComponent}
                    raw={ColorTabsRaw}
                />
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Disabled tab
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                A tab can be disabled by setting the <code>disabled</code> prop.
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="DisabledTabs.js"
                    className="my-4"
                    iframe={false}
                    component={DisabledTabsComponent}
                    raw={DisabledTabsRaw}
                />
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Fixed tabs
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                Fixed tabs should be used with a limited number of tabs, and when a consistent placement will aid muscle
                memory.
            </Typography>
            <Typography
                className="text-lg mt-5 mb-2.5 font-bold"
                component="h3"
            >
                Full width
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                The <code>{`variant="fullWidth"`}</code> prop should be used for smaller views.
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="FullWidthTabs.js"
                    className="my-4"
                    iframe={false}
                    component={FullWidthTabsComponent}
                    raw={FullWidthTabsRaw}
                />
            </Typography>
            <Typography
                className="text-lg mt-5 mb-2.5 font-bold"
                component="h3"
            >
                Centered
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                The <code>centered</code> prop should be used for larger views.
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="CenteredTabs.js"
                    className="my-4"
                    iframe={false}
                    component={CenteredTabsComponent}
                    raw={CenteredTabsRaw}
                />
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Scrollable tabs
            </Typography>
            <Typography
                className="text-lg mt-5 mb-2.5 font-bold"
                component="h3"
            >
                Automatic scroll buttons
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                Use the <code>{`variant="scrollable"`}</code> and <code>{`scrollButtons="auto"`}</code> props to display
                left and right scroll buttons on desktop that are hidden on mobile:
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="ScrollableTabsButtonAuto.js"
                    className="my-4"
                    iframe={false}
                    component={ScrollableTabsButtonAutoComponent}
                    raw={ScrollableTabsButtonAutoRaw}
                />
            </Typography>
            <Typography
                className="text-lg mt-5 mb-2.5 font-bold"
                component="h3"
            >
                Forced scroll buttons
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                Apply <code>{`scrollButtons={true}`}</code> and the <code>allowScrollButtonsMobile</code> prop to
                display the left and right scroll buttons on all viewports:
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="ScrollableTabsButtonForce.js"
                    className="my-4"
                    iframe={false}
                    component={ScrollableTabsButtonForceComponent}
                    raw={ScrollableTabsButtonForceRaw}
                />
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                If you want to make sure the buttons are always visible, you should customize the opacity.
            </Typography>

            <FuseHighlight
                component="pre"
                className="language-css"
            >
                {` 
.MuiTabs-scrollButtons.Mui-disabled {
  opacity: 0.3;
}
`}
            </FuseHighlight>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="ScrollableTabsButtonVisible.js"
                    className="my-4"
                    iframe={false}
                    component={ScrollableTabsButtonVisibleComponent}
                    raw={ScrollableTabsButtonVisibleRaw}
                />
            </Typography>
            <Typography
                className="text-lg mt-5 mb-2.5 font-bold"
                component="h3"
            >
                Prevent scroll buttons
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                Left and right scroll buttons are never be presented with <code>{`scrollButtons={false}`}</code>. All
                scrolling must be initiated through user agent scrolling mechanisms (for example left/right swipe, shift
                mouse wheel, etc.)
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="ScrollableTabsButtonPrevent.js"
                    className="my-4"
                    iframe={false}
                    component={ScrollableTabsButtonPreventComponent}
                    raw={ScrollableTabsButtonPreventRaw}
                />
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Customization
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                Here is an example of customizing the component. You can learn more about this in the{' '}
                <a href="/material-ui/customization/how-to-customize/">overrides documentation page</a>.
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="CustomizedTabs.js"
                    className="my-4"
                    iframe={false}
                    component={CustomizedTabsComponent}
                    raw={CustomizedTabsRaw}
                />
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                🎨 If you are looking for inspiration, you can check{' '}
                <a href="https://mui-treasury.com/?path=/docs/tabs-introduction--docs">
                    MUI Treasury&#39;s customization examples
                </a>
                .
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Vertical tabs
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                To make vertical tabs instead of default horizontal ones, there is{' '}
                <code>{`orientation="vertical"`}</code>:
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="VerticalTabs.js"
                    className="my-4"
                    iframe={false}
                    component={VerticalTabsComponent}
                    raw={VerticalTabsRaw}
                />
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                Note that you can restore the scrollbar with <code>visibleScrollbar</code>.
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Nav tabs
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                By default, tabs use a <code>button</code> element, but you can provide your custom tag or component.
                Here&#39;s an example of implementing tabbed navigation:
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="NavTabs.js"
                    className="my-4"
                    iframe={false}
                    component={NavTabsComponent}
                    raw={NavTabsRaw}
                />
            </Typography>
            <Typography
                className="text-lg mt-5 mb-2.5 font-bold"
                component="h3"
            >
                Third-party routing library
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                One frequent use case is to perform navigation on the client only, without an HTTP round-trip to the
                server. The <code>Tab</code> component provides the <code>component</code> prop to handle this use case.
                Here is a <a href="/material-ui/integrations/routing/#tabs">more detailed guide</a>.
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Icon tabs
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                Tab labels may be either all icons or all text.
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="IconTabs.js"
                    className="my-4"
                    iframe={false}
                    component={IconTabsComponent}
                    raw={IconTabsRaw}
                />
                <FuseExample
                    name="IconLabelTabs.js"
                    className="my-4"
                    iframe={false}
                    component={IconLabelTabsComponent}
                    raw={IconLabelTabsRaw}
                />
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Icon position
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                By default, the icon is positioned at the <code>top</code> of a tab. Other supported positions are{' '}
                <code>start</code>, <code>end</code>, <code>bottom</code>.
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="IconPositionTabs.js"
                    className="my-4"
                    iframe={false}
                    component={IconPositionTabsComponent}
                    raw={IconPositionTabsRaw}
                />
            </Typography>
            <Typography
                className="text-3xl mt-6 mb-2.5 font-bold"
                component="h2"
            >
                Accessibility
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                (WAI-ARIA:{' '}
                <a href="https://www.w3.org/WAI/ARIA/apg/patterns/tabs/">
                    https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
                </a>
                )
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                The following steps are needed in order to provide necessary information for assistive technologies:
            </Typography>
            <ol>
                <li>
                    Label <code>Tabs</code> via <code>aria-label</code> or <code>aria-labelledby</code>.
                </li>
                <li>
                    <code>Tab</code>s need to be connected to their corresponding <code>{`[role="tabpanel"]`}</code> by
                    setting the correct <code>id</code>, <code>aria-controls</code> and <code>aria-labelledby</code>.
                </li>
            </ol>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                An example for the current implementation can be found in the demos on this page. We&#39;ve also
                published <a href="#experimental-api">an experimental API</a> in <code>@mui/lab</code> that does not
                require extra work.
            </Typography>
            <Typography
                className="text-lg mt-5 mb-2.5 font-bold"
                component="h3"
            >
                Keyboard navigation
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                The components implement keyboard navigation using the &quot;manual activation&quot; behavior. If you
                want to switch to the &quot;selection automatically follows focus&quot; behavior you have to pass{' '}
                <code>selectionFollowsFocus</code> to the <code>Tabs</code> component. The WAI-ARIA authoring practices
                have a detailed guide on{' '}
                <a href="https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/#x6-4-deciding-when-to-make-selection-automatically-follow-focus">
                    how to decide when to make selection automatically follow focus
                </a>
                .
            </Typography>
            <Typography
                className="text-base mt-3 mb-2.5"
                component="h4"
            >
                Demo
            </Typography>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                The following two demos only differ in their keyboard navigation behavior. Focus a tab and navigate with
                arrow keys to notice the difference, for example <kbd className="key">Arrow Left</kbd>.
            </Typography>

            <FuseHighlight
                component="pre"
                className="language-jsx"
            >
                {` 
/* Tabs where selection follows focus */
<Tabs selectionFollowsFocus />
`}
            </FuseHighlight>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="AccessibleTabs1.js"
                    className="my-4"
                    iframe={false}
                    component={AccessibleTabs1Component}
                    raw={AccessibleTabs1Raw}
                />
            </Typography>

            <FuseHighlight
                component="pre"
                className="language-jsx"
            >
                {` 
/* Tabs where each tab needs to be selected manually */
<Tabs />
`}
            </FuseHighlight>
            <Typography
                className="text-base mb-8"
                component="div"
            >
                <FuseExample
                    name="AccessibleTabs2.js"
                    className="my-4"
                    iframe={false}
                    component={AccessibleTabs2Component}
                    raw={AccessibleTabs2Raw}
                />
            </Typography>
        </>
    );
}

export default TabsDoc;
