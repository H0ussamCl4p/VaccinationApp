import { useParams } from 'react-router';
import { useMemo } from 'react';
import PageBreadcrumb from 'src/components/PageBreadcrumb';
import _ from 'lodash';
import GuideListMenu from './GuideListMenu';
import { useGuideCategories } from '../../api/hooks/guides/useGuideCategories';
import { useGuidesByCategory } from '../../api/hooks/guides/useGuidesByCategory';

/**
 * The guide category.
 */
function GuideCategory() {
	const routeParams = useParams();
	const { categorySlug } = routeParams;

	const { data: categories } = useGuideCategories();
	const category = useMemo(() => _.find(categories, { slug: categorySlug }), [categories, categorySlug]);

	const { data: guides } = useGuidesByCategory(category?.id);

	return (
		<div className="container flex flex-col items-center p-6 sm:p-10">
			<div className="flex w-full max-w-6xl flex-col">
				<div className="sm:mt-8">
					<PageBreadcrumb />
				</div>
				<div className="mt-2 text-4xl leading-[1.25] font-extrabold tracking-tight sm:text-7xl">
					{category?.title}
				</div>
				<div className="mt-8 sm:mt-12">
					<GuideListMenu
						list={guides}
						categorySlug={categorySlug}
					/>
				</div>
			</div>
		</div>
	);
}

export default GuideCategory;
