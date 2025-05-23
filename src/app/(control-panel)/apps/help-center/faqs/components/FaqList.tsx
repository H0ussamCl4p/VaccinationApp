import { motion } from 'motion/react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import Typography from '@mui/material/Typography';
import AccordionDetails from '@mui/material/AccordionDetails';
import { SyntheticEvent, useState } from 'react';
import clsx from 'clsx';
import { styled } from '@mui/material/styles';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { Faq } from '../../api/types';

const container = {
	show: {
		transition: {
			staggerChildren: 0.04
		}
	}
};

const item = {
	hidden: { opacity: 0, y: 20 },
	show: { opacity: 1, y: 0 }
};

const StyledAccordion = styled(Accordion)(() => ({
	border: 'none!important',
	borderRadius: '8px!important',
	'&:before': {
		display: 'none'
	}
}));

type FaqListProps = {
	list: Faq[];
	className?: string;
};

/**
 * The faq list component.
 */
function FaqList(props: FaqListProps) {
	const { list, className } = props;

	const [expanded, setExpanded] = useState<string | boolean>(false);

	const toggleAccordion = (panel: string) => (_: SyntheticEvent, _expanded: boolean) => {
		setExpanded(_expanded ? panel : false);
	};

	return (
		list?.length > 0 && (
			<motion.div
				variants={container}
				initial="hidden"
				animate="show"
				className={clsx('flex flex-col gap-3', className)}
			>
				{list.map((faq) => (
					<motion.div
						variants={item}
						key={faq.id}
					>
						<Accordion
							classes={{
								root: 'FaqPage-panel'
							}}
							expanded={expanded === faq.id}
							onChange={toggleAccordion(faq.id)}
						>
							<AccordionSummary expandIcon={<FuseSvgIcon>heroicons-outline:chevron-down</FuseSvgIcon>}>
								<div className="flex items-center py-1">
									<FuseSvgIcon color="action">heroicons-outline:question-mark-circle</FuseSvgIcon>
									<Typography className="px-3 font-medium">{faq.question}</Typography>
								</div>
							</AccordionSummary>

							<AccordionDetails>
								<Typography className="-mt-2 px-8 pb-2 text-base">{faq.answer}</Typography>
							</AccordionDetails>
						</Accordion>
					</motion.div>
				))}
			</motion.div>
		)
	);
}

export default FaqList;
