import React from 'react';

import BeforeFeed from 'src/assets/images/case-studies/villaged/before-dashboard.jpg';
import BeforeHome from 'src/assets/images/case-studies/villaged/before-home.jpg';
import EmailConfirm from 'src/assets/images/case-studies/villaged/email-confirm.jpg';
import EmailConnect from 'src/assets/images/case-studies/villaged/email-connect.jpg';
import EmailWelcome from 'src/assets/images/case-studies/villaged/email-welcome.jpg';
import Mark from 'src/assets/images/case-studies/villaged/mark.svg';
import FeedDark from 'src/assets/images/case-studies/villaged/phone-feed-dark.jpg';
import Feed from 'src/assets/images/case-studies/villaged/phone-feed.jpg';
import Help from 'src/assets/images/case-studies/villaged/phone-help.jpg';
import Kids from 'src/assets/images/case-studies/villaged/phone-kids.jpg';
import MemberDark from 'src/assets/images/case-studies/villaged/phone-member-dark.jpg';
import Member from 'src/assets/images/case-studies/villaged/phone-member.jpg';
import MessagesDark from 'src/assets/images/case-studies/villaged/phone-messages-dark.jpg';
import Messages from 'src/assets/images/case-studies/villaged/phone-messages.jpg';
import SupportDark from 'src/assets/images/case-studies/villaged/phone-support-dark.jpg';
import Support from 'src/assets/images/case-studies/villaged/phone-support.jpg';
import Zip from 'src/assets/images/case-studies/villaged/phone-zip.jpg';
import AfterFeed from 'src/assets/images/websites/villaged/villaged-feed.jpg';
import AfterHome from 'src/assets/images/websites/villaged/villaged-landing.jpg';
import { LinkStyled, Typography } from 'src/components';
import { CaseStudiesStyles as s } from 'src/pages/case-studies';
import { Code, Section, Stats, Tile } from 'src/pages/case-studies/CaseStudyParts';

const REBUILD = [
  { value: '32', label: 'Endpoints in the new API' },
  { value: '98', label: 'Automated tests behind them' },
  { value: '1', label: 'Stylesheet of tokens for the whole brand' },
];

const THEME_LIGHT = `:root {
  --v-ink: #111829;
  --v-ground: #ffffff;
  --v-accent: #ff3d7f;
  --v-accent-soft: #ffe4ee;

  --button-radius: var(--radius-full);
  --field-radius: 14px;

  --text-primary: var(--v-ink);
  --background-default: var(--v-surface);
}`;

const THEME_DARK = `.dark {
  --v-ink: #f2f4f7;
  --v-ground: #111829;
  --v-accent-soft: #45203a;
}`;

const VillagedBody = () => (
  <React.Fragment>
    <Section
      eyebrow={'01 — The starting point'}
      title={'The right idea in borrowed clothes'}
      lead={
        'Villaged is a place where single moms who live near each other can trade school pickups, cover a sick day, or even share a home. When I started, matching and sign-up already ran on Laravel, but the front end was an off-the-shelf template made for a very different kind of app. Signing in got a mom a grid of random users and a prompt to go premium. Now she gets the moms nearby, best fit first, with the reason they fit on every card.'
      }
    >
      <div className={s.pair}>
        <Tile img={BeforeHome} label={'Home, before'} ratio={1.44} />
        <Tile img={AfterHome} label={'Home, after'} ratio={1.44} top />
        <Tile img={BeforeFeed} label={'Signed in, before'} ratio={1.44} top />
        <Tile img={AfterFeed} label={'Signed in, after'} ratio={1.44} top />
      </div>
    </Section>

    <Section
      eyebrow={'02 — The brand'}
      title={'Every woman needs a village'}
      lead={
        'The brand is ink and blush: a deep blue-black that does nearly all of the work, and one warm pink that has to earn its place. Pink marks the one thing to do next, the word that matters in a headline, and what’s new. If everything is pink, nothing is. The logo is two rings, each a ribbon that turns over on its way around, so neither one is ever simply in front. Look at it long enough and it’s two people hugging.'
      }
    >
      <div className={s.lockups}>
        <div className={s['lockup-light']} data-motion={'logo'}>
          <img src={Mark} alt={'The Villaged rings, ink and pink, linked together'} />
        </div>
        <div className={s['lockup-blush']} data-motion={'logo'}>
          <p>
            Every woman needs a <em>village.</em>
          </p>
        </div>
      </div>
    </Section>

    <Section
      eyebrow={'03 — The rebuild'}
      title={'A new front end, one screen at a time'}
      lead={
        'I’m moving the whole member side out of the old PHP pages and into React, on Constellation, my own component library. Laravel stayed and became the API, which I extended so each new screen gets clean data to work with: sign-up, onboarding, matching, messaging, and profiles. Because Constellation is built on tokens, the entire brand lives in one stylesheet, and dark mode only names what changes.'
      }
    >
      <Stats items={REBUILD} source={'From the two repositories, November and December 2026.'} />
      <div className={s.codes}>
        <Code
          code={THEME_LIGHT}
          highlight={'--v-ink'}
          label={'The brand, as tokens Constellation already reads (shortened)'}
        />
        <Code
          code={THEME_DARK}
          highlight={'--v-ink'}
          label={'After dark, the page is the ink (shortened)'}
        />
      </div>
    </Section>

    <Section
      eyebrow={'04 — Getting started'}
      title={'Short questions for people with no time'}
      lead={
        'Nobody signing up for this has a free half hour. Onboarding asks one thing per screen, says why it’s asking, and saves every answer as it goes, so she can put the phone down when somebody spills something and pick up right where she left off.'
      }
    >
      <div className={s.row4}>
        <Tile img={Support} label={'What kind of support'} ratio={0.46} />
        <Tile img={Help} label={'What would help most'} ratio={0.46} />
        <Tile img={Zip} label={'Where, by zip code only'} ratio={0.46} />
        <Tile img={Kids} label={'The kids, by first name'} ratio={0.46} />
      </div>
    </Section>

    <Section
      eyebrow={'05 — Trust'}
      title={'Two yeses before a single message'}
      lead={
        'Trust is the whole product. Every match says why it’s a match in plain English, like needing help with the same school pickup or having kids close in age. Nobody can write to a mom until they have both said yes. A zip code finds who’s nearby and never shows on a profile, and removing, blocking, or reporting someone is always in the same menu.'
      }
    >
      <div className={s.row3}>
        <Tile img={Feed} label={'Moms nearby, best fit first'} ratio={0.46} />
        <Tile img={Member} label={'Why she’s a fit'} ratio={0.46} />
        <Tile img={Messages} label={'Making a plan'} ratio={0.46} />
      </div>
    </Section>

    <Section
      eyebrow={'06 — The rest of the experience'}
      title={'Dark mode for the late shift, and emails with manners'}
      lead={
        'A lot of planning happens after bedtime, so every screen has a dark mode of its own. The emails got the same care. Each one says one thing, gives her one button, and never repeats what was said in a private message.'
      }
    >
      <div className={s.row4}>
        <Tile img={SupportDark} label={'Onboarding, dark'} ratio={0.46} />
        <Tile img={FeedDark} label={'The feed, dark'} ratio={0.46} />
        <Tile img={MemberDark} label={'A profile, dark'} ratio={0.46} />
        <Tile img={MessagesDark} label={'Messages, dark'} ratio={0.46} />
      </div>
      <div className={s.row3}>
        <Tile img={EmailConfirm} label={'Confirming an email'} ratio={0.85} />
        <Tile img={EmailWelcome} label={'The welcome'} ratio={0.85} />
        <Tile img={EmailConnect} label={'A new connection'} ratio={0.85} />
      </div>
    </Section>

    <Section
      eyebrow={'07 — Where it stands'}
      title={'From the first hello to the last email'}
      lead={
        'I designed the brand, and I’m rebuilding everything a mom sees and touches, along with the API those screens run on. Signing up, onboarding, matching, messaging, profiles, and emails are all built. It’s still in development, though, so consider this one a work in progress.'
      }
    >
      <Typography variant={'body2'} className={s.lead}>
        The screenshots come from the real code, and the people in them are made up.
      </Typography>
      <LinkStyled to={'/websites#site-villaged'} data-motion={'text'}>
        See Villaged on Websites &rarr;
      </LinkStyled>
    </Section>
  </React.Fragment>
);

const villaged = {
  id: 'villaged',
  mark: Mark,
  markAlt: 'The Villaged rings',
  markFill: '#FFFFFF',
  title: 'Villaged',
  meta: 'Brand, Product & Front end · Mutual aid for single moms · 2026, in development',
  summary: (
    <React.Fragment>
      A network where single moms help each other out, held back by a template that was made for
      something else. I designed its brand and am rebuilding the whole experience in React, from the
      first hello to the emails.
    </React.Fragment>
  ),
  Body: VillagedBody,
};

export default villaged;
