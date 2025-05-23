import Typography from '@mui/material/Typography';
import { useMemo } from 'react';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import FaqList from './components/FaqList';
import { useFaqs } from '../api/hooks/faqs/useFaqs';
import { useFaqCategories } from '../api/hooks/faqs/useFaqCategories';

/**
 * The help center faqs page.
 */
function HelpCenterFaqs() {
	const { data: faqs } = useFaqs();
	const { data: categories } = useFaqCategories();

	const groupedFaqs = useMemo(() => {
		return categories?.map((category) => ({
			...category,
			faqs: faqs?.filter((faq) => faq.categoryId === category.id)
		}));
	}, [faqs, categories]);

	return (
		<div className="flex flex-col items-center container p-4">
			<div className="flex flex-col w-full max-w-6xl">
				<PageBreadcrumb className="mb-2" />
				<div className="text-3xl font-bold tracking-tight leading-[1.25] mb-8">Frequently Asked Questions</div>

				{groupedFaqs?.map((category) => (
					<div
						key={category.id}
						className="mb-10"
					>
						<Typography className="text-xl font-semibold leading-[1.25] tracking-tight mb-4">
							{category.title}
						</Typography>
						<FaqList
							className="w-full"
							list={category.faqs}
						/>
					</div>
				))}
			</div>
		</div>
	);
}

export default HelpCenterFaqs;
