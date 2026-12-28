import React from 'react';

import ResumeImg from 'src/assets/images/andrew-loehr-resume_director-of-product.jpg';
import ResumePdf from 'src/assets/images/andrew-loehr-resume_director-of-product.pdf';
import { Container, LinkStyled, Typography } from 'src/components';
import { ResumeStyles as s } from 'src/components/Resume/index';

const Resume = ({ inAppbar = false }: { inAppbar?: boolean }) => (
  <Container align={'center'}>
    {!inAppbar && (
      <React.Fragment>
        <Typography variant={'h6'} gutter>
          Resume Download
        </Typography>
        <Typography variant={'overline'} color={'secondary'} gutter>
          Director of Product
        </Typography>
      </React.Fragment>
    )}
    <div className={s.resume}>
      <LinkStyled to={ResumePdf} target="_blank">
        <span className={s.page}>
          <img src={ResumeImg} alt={'Andrew M Loehr Resume'} data-motion={'paper'} />
        </span>
        <span className={s.label} data-motion={'text'}>
          PDF Download
        </span>
      </LinkStyled>
    </div>
  </Container>
);

export default Resume;
