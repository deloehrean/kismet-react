import React, { useEffect } from 'react';

import { useLocation } from 'react-router-dom';

import { Column, LockedProjects, PageHeading, WebsitesCard } from 'src/components';
import type { WebsiteContent } from 'src/components/WebsitesCard/WebsitesCard';
import {
  aeaContent,
  assisiContent,
  axleContent,
  bangoContent,
  bravoContent,
  clearAcaContent,
  fishbatContent,
  fountainOfLifeContent,
  fusionOnlineContent,
  hrlPortalContent,
  intelContent,
  lakeAtitlanContent,
  pantryLedgerContent,
  petersFruitContent,
  prosemiContent,
  psdContent,
  rentAgainstContent,
  rocketChipsContent,
  sereneSpacesContent,
  solsticeContent,
  villagedContent,
  wotcContent,
} from 'src/components/WebsitesCard/WebsitesCardConstants';
import { useIsMobile } from 'src/lib/useMediaQuery';

const SITES: WebsiteContent[] = [
  rentAgainstContent,
  villagedContent,
  pantryLedgerContent,
  hrlPortalContent,
  wotcContent,
  rocketChipsContent,
  fusionOnlineContent,
  intelContent,
  clearAcaContent,
  prosemiContent,
  lakeAtitlanContent,
  fountainOfLifeContent,
  fishbatContent,
  sereneSpacesContent,
  assisiContent,
  bangoContent,
  axleContent,
  aeaContent,
  bravoContent,
  psdContent,
  petersFruitContent,
  solsticeContent,
];

const firstGated = SITES.findIndex(site => site.gated);
const lockedCount = SITES.filter(site => site.gated).length;

const isOdd = (count: number) => count % 2 === 1;

const isReverseLocked = (index: number) =>
  isOdd(SITES.slice(0, index).filter((site, i) => !site.gated || i === firstGated).length);

function WebsitesPage() {
  const { hash } = useLocation();
  const mobile = useIsMobile(767);

  useEffect(() => {
    if (!hash) {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <Column gap={!mobile ? 6 : 3}>
      <PageHeading
        title={'Websites'}
        subtitle={
          'Apps, stores, marketing sites, and compliance platforms, from small business to enterprise'
        }
        divider
      />
      {SITES.map((content, i) => (
        <React.Fragment key={content.title}>
          {i === firstGated && (
            <LockedProjects
              gallery={content.gallery}
              lockedCount={lockedCount}
              reverse={isReverseLocked(i)}
            />
          )}
          <WebsitesCard content={content} reverse={isOdd(i)} reverseLocked={isReverseLocked(i)} />
        </React.Fragment>
      ))}
    </Column>
  );
}

export default WebsitesPage;
