import { useEffect, useMemo, useState } from 'react';
import { styled } from '@mui/material/styles';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import { CircularProgress, Backdrop } from '@mui/material';
import AiImageGenSidebarContent from './components/AiImageGenSidebarContent';
import AiImageGenContent from './components/AiImageGenContent';
import AiImageGenAppContext from './contexts/AiImageGenAppContext';
import { AiImageGenItem } from './api/types';
import FusePageSimple from '@fuse/core/FusePageSimple';

const Root = styled(FusePageSimple)(({ theme }) => ({
	'& .FusePageSimple-contentWrapper': {
		paddingTop: 2,
		paddingLeft: 2
	},
	'& .FusePageSimple-content': {
		boxShadow: theme.vars.shadows[2],
		borderRadius: '12px 0 0 0',
		[theme.breakpoints.down('md')]: {
			borderRadius: '12px 12px 0 0'
		},
		backgroundColor: theme.vars.palette.background.paper
	},
	'& .FusePageSimple-sidebarWrapper': {
		border: 'none'
	},
	'& .FusePageSimple-sidebarContent': {
		backgroundColor: theme.vars.palette.background.default,
		maxHeight: '100%'
	}
}));

function AiImageGenApp() {
	const [apiKey, setApiKey] = useState('');
	const [selectedItem, setSelectedItem] = useState<AiImageGenItem | null>(null);
	const [configDialogOpen, setConfigDialogOpen] = useState(false);
	const [loading, setLoading] = useState(false);
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));
	const [leftSidebarOpen, setLeftSidebarOpen] = useState(!isMobile);

	useEffect(() => {
		setLeftSidebarOpen(!isMobile);
	}, [isMobile]);

	useEffect(() => {
		if (isMobile && loading) {
			setLeftSidebarOpen(false);
		}
	}, [isMobile, loading]);

	const contextValue = useMemo(
		() => ({
			apiKey,
			setApiKey,
			configDialogOpen,
			setConfigDialogOpen,
			selectedItem,
			setSelectedItem,
			loading,
			setLoading
		}),
		[configDialogOpen, setConfigDialogOpen, apiKey, setApiKey, selectedItem, setSelectedItem, loading, setLoading]
	);

	return (
		<AiImageGenAppContext value={contextValue}>
			<>
				<Root
					content={<AiImageGenContent onSetSidebarOpen={setLeftSidebarOpen} />}
					leftSidebarProps={{
						open: leftSidebarOpen,
						onClose: () => {
							setLeftSidebarOpen(false);
						},
						content: <AiImageGenSidebarContent />,
						width: 320
					}}
					scroll={isMobile ? 'page' : 'content'}
				/>

				<Backdrop
					open={loading}
					className="z-50"
				>
					<CircularProgress color="secondary" />
				</Backdrop>
			</>
		</AiImageGenAppContext>
	);
}

export default AiImageGenApp;
