'use client';
import { PortableText } from '@portabletext/react';
import { defaultPortableTextComponents } from '@/app/lib/portableTextConfig';
import H2Animation from './H2Animator';
import PartnerLogos from './PartnerLogos';

const ApproachSection = ({ homePageData }) => {
  return (
    <section className="approachSection five">
      <div className="approachContainer">
        <H2Animation>{homePageData?.approachTitle || 'Approach'}</H2Animation>
        <div className="approachDescription">
          <span>
            <PortableText value={homePageData?.aDescription || 'We listen.'} components={defaultPortableTextComponents} />
          </span>
        </div>
        <PartnerLogos
          logos={homePageData?.partnerLogos}
          colsMobile={homePageData?.logoColsMobile}
          colsTablet={homePageData?.logoColsTablet}
          colsDesktop={homePageData?.logoColsDesktop}
          containerSize={homePageData?.logoContainerSize}
          rowGap={homePageData?.logoRowGap}
          fallbackDesktop={homePageData?.logosImageDesktop}
          fallbackMobile={homePageData?.logosImageMobile}
          fallbackAlt={`${homePageData?.approachTitle || 'Approach'} logos`}
        />
      </div>
    </section>
  );
};

export default ApproachSection;
