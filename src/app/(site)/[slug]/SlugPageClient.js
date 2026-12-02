'use client';

import { useAppContext } from "@/app/components/AppContext";
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import DirectorsPageFullBleed from "@/app/components/DirectorsPageFullBleed";
import WorkMotionView from "@/app/components/WorkMotionView";
import WorkStillsView from "@/app/components/WorkStillsView";
import { useWorkPageChrome } from "@/app/components/WorkModeContext";
import workStillsStyles from "@/app/components/WorkStills.module.css";
import PageErrorState from "@/app/components/PageErrorState";
import LegalContent from "@/app/components/LegalContent";
import { PortableText } from "@portabletext/react";
import { defaultPortableTextComponents } from "@/app/lib/portableTextConfig";

export default function SlugPageClient({ initialLegal = null }) {
    const pathname = usePathname();
    const workChrome = useWorkPageChrome();
    const { allData } = useAppContext();
    const pagesData = allData?.pages || [];

    const { pageTalent, pageWork, missingPages } = useMemo(() => {
        const talent = pagesData.find(page => page.slug === 'directors');
        const work = pagesData.find(page => page.slug === 'work');
        const missing = [];
        if (!talent) missing.push('Directors');
        if (!work) missing.push('Work');
        return { pageTalent: talent, pageWork: work, missingPages: missing };
    }, [pagesData]);

    const slug = useMemo(() => pathname?.split('/').filter(Boolean)[0] || '', [pathname]);
    const isTalentPage = pathname === '/directors';
    const isWorkPage = pathname === '/work';
    const isLegalPage = !isTalentPage && !isWorkPage && !!slug;
    const legal = initialLegal;

    if (missingPages.length > 0 && (isTalentPage || isWorkPage)) {
        return <PageErrorState missingPages={missingPages} />;
    }

    return(
        <div className="pageContainer">
            {isLegalPage && legal && (
                <header>
                    <h1 className="pageTitle">{legal.title || 'Page Not Found'}</h1>
                    {legal.titleDescription && (
                        <div className="pageDescription">
                            <PortableText value={legal.titleDescription} components={defaultPortableTextComponents} />
                        </div>
                    )}
                    {legal.moreInfo && (
                        <div className="contactInfo">
                            <PortableText value={legal.moreInfo} components={defaultPortableTextComponents} />
                        </div>
                    )}
                </header>
            )}

            <div className="pageContent">
                {isTalentPage && pageTalent && (
                    <DirectorsPageFullBleed directors={pageTalent.teamMembers} />
                )}

                {isLegalPage && legal?.content ? <LegalContent value={legal.content} /> : null}

                {isWorkPage && pageWork && (
                    <div
                        className={workChrome?.mode === 'stills' ? workStillsStyles.pageShell : 'workPageMotionShell'}
                        {...(workChrome?.mode === 'stills' ? { 'data-work-stills-shell': '' } : {})}
                    >
                        {workChrome?.mode === 'stills' ? (
                            <WorkStillsView
                                stills={pageWork.workStills}
                                backgroundLogo={pageWork.workStillsBackgroundLogo}
                                fallbackLogo={pageWork.pageCompanyLogoWhite}
                                pageCompanyLogo={pageWork.pageCompanyLogo}
                                backgroundColor={pageWork.workStillsBackgroundColor}
                            />
                        ) : (
                            <WorkMotionView clips={pageWork.workMotionClips} />
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
