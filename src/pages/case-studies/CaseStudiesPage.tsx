import React, { useState } from 'react';

import { flushSync } from 'react-dom';

import { CaseStudy, Column, PageHeading } from 'src/components';
import { useIsMobile } from 'src/lib/useMediaQuery';
import clearAca from 'src/pages/case-studies/ClearAca';
import designSystem from 'src/pages/case-studies/DesignSystem';
import freshWater from 'src/pages/case-studies/FreshWater';
import fusionOnline from 'src/pages/case-studies/FusionOnline';
import fusionWorldwide from 'src/pages/case-studies/FusionWorldwide';
import hrlogics from 'src/pages/case-studies/HRlogics';
import poppyParliament from 'src/pages/case-studies/PoppyParliament';
import rentAgainst from 'src/pages/case-studies/RentAgainst';
import solstice from 'src/pages/case-studies/Solstice';
import villaged from 'src/pages/case-studies/Villaged';

const CASES = [
  rentAgainst,
  villaged,
  fusionWorldwide,
  fusionOnline,
  hrlogics,
  clearAca,
  designSystem,
  freshWater,
  poppyParliament,
  solstice,
];

const caseTop = (id: string) =>
  document.getElementById(`case-${id}`)?.getBoundingClientRect().top ?? 0;

function CaseStudiesPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [instant, setInstant] = useState(false);
  const mobile = useIsMobile(767);

  const toggle = (id: string) => {
    const isOpening = openId !== id;
    const before = caseTop(id);

    flushSync(() => {
      setInstant(isOpening);
      setOpenId(isOpening ? id : null);
    });

    if (isOpening) {
      const top = window.scrollY + caseTop(id);
      window.scrollTo({ top: top - before, behavior: 'instant' });
      window.scrollTo({ top });
    }
  };

  return (
    <Column gap={!mobile ? 6 : 3}>
      <PageHeading
        title={'Case Studies'}
        subtitle={'The problem, the work, and how it held up'}
        divider
      />

      <Column gap={1} data-list>
        {CASES.map(({ Body, ...c }, i) => (
          <CaseStudy
            key={c.id}
            {...c}
            open={openId === c.id}
            instant={instant}
            last={i === CASES.length - 1}
            onToggle={toggle}
          >
            <Body />
          </CaseStudy>
        ))}
      </Column>
    </Column>
  );
}

export default CaseStudiesPage;
