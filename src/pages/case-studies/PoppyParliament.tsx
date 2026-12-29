import React from 'react';

import cn from 'clsx';

import CampHappyHour from 'src/assets/images/case-studies/poppy/camp-happy-hour.jpg';
import CampHuttonSmith from 'src/assets/images/case-studies/poppy/camp-hutton-smith.jpg';
import CampIndustry from 'src/assets/images/case-studies/poppy/camp-industry-night.jpg';
import CampMardiGras from 'src/assets/images/case-studies/poppy/camp-mardi-gras.jpg';
import CampNewYears from 'src/assets/images/case-studies/poppy/camp-new-years.jpg';
import CampPhoneBox from 'src/assets/images/case-studies/poppy/camp-phone-box.jpg';
import CampRugby from 'src/assets/images/case-studies/poppy/camp-rugby-night.jpg';
import CampRugbyWorldCup from 'src/assets/images/case-studies/poppy/camp-rugby-world-cup.jpg';
import CampStPatricks from 'src/assets/images/case-studies/poppy/camp-st-patricks-day.jpg';
import CampTrivia from 'src/assets/images/case-studies/poppy/camp-trivia.jpg';
import CampValentines from 'src/assets/images/case-studies/poppy/camp-valentines-tea.jpg';
import Concept1 from 'src/assets/images/case-studies/poppy/concept-01.jpg';
import Concept2 from 'src/assets/images/case-studies/poppy/concept-02.jpg';
import Concept3 from 'src/assets/images/case-studies/poppy/concept-03.jpg';
import CovidAnnouncement from 'src/assets/images/case-studies/poppy/covid-announcement.jpg';
import CovidPostponed from 'src/assets/images/case-studies/poppy/covid-events-postponed.jpg';
import CovidFoundersAfter from 'src/assets/images/case-studies/poppy/covid-founders-after.jpg';
import CovidFoundersBefore from 'src/assets/images/case-studies/poppy/covid-founders-before.jpg';
import KitBloody from 'src/assets/images/case-studies/poppy/covid-kit-bloody-mary.jpg';
import KitKentucky from 'src/assets/images/case-studies/poppy/covid-kit-kentucky-mule.jpg';
import KitTennessee from 'src/assets/images/case-studies/poppy/covid-kit-tennessee-mule.jpg';
import CovidPythonAfter from 'src/assets/images/case-studies/poppy/covid-python-after.jpg';
import CovidPythonBefore from 'src/assets/images/case-studies/poppy/covid-python-before.jpg';
import CovidSickDeals from 'src/assets/images/case-studies/poppy/covid-sick-deals.jpg';
import GiftCards from 'src/assets/images/case-studies/poppy/gift-cards.jpg';
import LogoBlack from 'src/assets/images/case-studies/poppy/logo-full-black.png';
import MarkRed from 'src/assets/images/case-studies/poppy/mark-red.svg';
import MenuBeer from 'src/assets/images/case-studies/poppy/menu-beer.jpg';
import MenuCask from 'src/assets/images/case-studies/poppy/menu-cask.jpg';
import MenuDraft from 'src/assets/images/case-studies/poppy/menu-draft.jpg';
import MenuHutton from 'src/assets/images/case-studies/poppy/menu-hutton-smith-draft.jpg';
import MerchTee from 'src/assets/images/case-studies/poppy/merch-st-pats-tee.jpg';
import MerchBack from 'src/assets/images/case-studies/poppy/merch-support-local-back.jpg';
import Banner from 'src/assets/images/case-studies/poppy/print-st-patricks-banner.svg';
import { Divider, Typography, Zoomable } from 'src/components';
import { CaseStudiesStyles as s } from 'src/pages/case-studies';
import { Section, Tile } from 'src/pages/case-studies/CaseStudyParts';

const PALETTE = [
  { hex: '#CF1C21', name: 'Poppy Red' },
  { hex: '#26110F', name: 'Ink' },
  { hex: '#331612', name: 'Mark Brown' },
  { hex: '#FFFFFF', name: 'Paper' },
];

const TYPE = [
  { face: 'Cheddar Gothic', role: 'Display / headlines' },
  { face: 'Yonkers', role: 'Feature lettering' },
  { face: 'Goudy Mediaeval', role: 'Pub character, menus' },
  { face: 'Archivo Narrow', role: 'Body / listings' },
];

const CAMPAIGNS = [
  { img: CampRugbyWorldCup, label: 'Rugby World Cup', ratio: 1 },
  { img: CampTrivia, label: 'Trivia', ratio: 1 },
  { img: CampNewYears, label: "New Year's Party", ratio: 1 },
  { img: CampRugby, label: 'Rugby Night', ratio: 1 },
  { img: CampMardiGras, label: 'Mardi Gras', ratio: 1 },
  { img: CampValentines, label: 'Valentines Tea', ratio: 1 },
  { img: CampPhoneBox, label: 'Phone Box', ratio: 1 },
  { img: CampHuttonSmith, label: 'Hutton & Smith takeover', ratio: 1 },
  { img: CampStPatricks, label: "St Patrick's Day", ratio: 1 },
  { img: CampHappyHour, label: 'Happy Hour', ratio: 0.83 },
  { img: CampIndustry, label: 'Industry Night', ratio: 1.78 },
];

const PoppyParliamentBody = () => (
  <React.Fragment>
    <Section
      eyebrow={'01 — The mark'}
      title={'Three routes, one poppy'}
      lead={
        'Early directions explored the pub name, the flower, and the parliament reference. I went with the route that keeps the poppy as a standalone mark, because a pub’s logo has to work everywhere: on a menu, a tee, a gift card, and all the way down to something the size of a postage stamp.'
      }
    >
      <div className={cn(s.row3, s.concepts)}>
        {[Concept1, Concept2, Concept3].map((c, i) => (
          <figure key={i} className={s.tile} data-motion={'photo'}>
            <Zoomable img={c} title={`Logo concept ${i + 1}`}>
              <img src={c} alt={`Logo concept ${i + 1}`} loading={'lazy'} />
            </Zoomable>
            <figcaption>Concept {`0${i + 1}`}</figcaption>
          </figure>
        ))}
      </div>
      <div className={s.lockups}>
        <div className={s['lockup-light']} data-motion={'logo'}>
          <Zoomable img={LogoBlack} title={'Full lockup, dark on light'} background={'#ffffff'}>
            <img src={LogoBlack} alt={'Full lockup, dark on light'} />
          </Zoomable>
        </div>
        <div className={s['lockup-dark']} data-motion={'logo'}>
          <Zoomable img={MarkRed} title={'Poppy mark'}>
            <img src={MarkRed} alt={'Poppy mark'} />
          </Zoomable>
        </div>
      </div>
    </Section>

    <Section
      eyebrow={'02 — Palette & type'}
      title={'Four colors, four faces'}
      lead={
        'Poppy red does the shouting, and two browns that are nearly black do the work black usually would, only warmer. The four typefaces each have a job of their own, from headlines you can read across the bar to the small print on a beer list, so a menu and a rugby poster can look nothing alike and still come from the same pub.'
      }
    >
      <div className={s.swatches}>
        {PALETTE.map(c => (
          <div key={c.hex} className={s.swatch} data-motion={'card'}>
            <span style={{ background: c.hex }} />
            <strong>{c.name}</strong>
            <code>{c.hex}</code>
          </div>
        ))}
      </div>
      <ul className={s.typelist}>
        {TYPE.map(t => (
          <li key={t.face} data-motion={'card'}>
            <strong>{t.face}</strong>
            <span>{t.role}</span>
          </li>
        ))}
      </ul>
    </Section>

    <Section
      eyebrow={'03 — In the wild'}
      title={'Merch, print, and gift cards'}
      lead={
        'The same two colors and the standalone mark carried across everything guests could hold, wear, or give. A tee or a gift card goes home with somebody, so the poppy had to say where it came from all on its own.'
      }
    >
      <div className={s.row3}>
        <Tile img={MerchTee} label={"St Patrick's Day tee"} ratio={1.49} />
        <Tile img={MerchBack} label={'Support Local — back'} ratio={0.96} />
        <Tile img={GiftCards} label={'Gift cards'} ratio={1.29} />
      </div>
      <Typography variant={'body2'} className={s.lead}>
        The menus were where the identity did its everyday work: four lists, reprinted every time
        the taps changed. It isn&rsquo;t the glamorous part of a brand, but it&rsquo;s the part
        everybody at the bar actually reads.
      </Typography>
      <div className={s.row4}>
        <Tile img={MenuDraft} label={'Draft list'} ratio={0.71} />
        <Tile img={MenuCask} label={'Cask list'} ratio={0.71} />
        <Tile img={MenuBeer} label={'Beer list'} ratio={0.77} />
        <Tile img={MenuHutton} label={'Hutton & Smith takeover'} ratio={0.71} />
      </div>
      <figure className={s.banner} data-motion={'photo'}>
        <Zoomable img={Banner} title={"St. Patrick's Day banner"} background={'#01a555'}>
          <img src={Banner} alt={"St Patrick's Day banner"} />
        </Zoomable>
        <figcaption>St. Patrick&rsquo;s Day banner, supplied as AI, EPS, PSD, and SVG</figcaption>
      </figure>
    </Section>

    <Section
      eyebrow={'04 — Campaign cadence'}
      title={'A year of events'}
      lead={
        'Thirteen campaigns across 2019 and early 2020, each sized for Instagram and Facebook, to give regulars a reason to keep coming back (and newcomers a reason to show up).'
      }
    >
      <div className={s.grid}>
        {CAMPAIGNS.map(c => (
          <Tile key={c.label} img={c.img} label={c.label} ratio={c.ratio} />
        ))}
      </div>
    </Section>

    <Divider />

    <Section
      eyebrow={'05 — March 2020'}
      title={'The same system, under pressure'}
      lead={
        'Within three weeks the pub went from booking tap events to closing its doors. There was no time for a redesign, and there didn’t need to be. I reissued the existing artwork, and the identity held.'
      }
    >
      <div className={s.compare}>
        <Tile img={CovidFoundersBefore} label={'Founders tap event — announced'} ratio={1} />
        <Tile img={CovidFoundersAfter} label={'… and postponed'} ratio={1} />
        <Tile img={CovidPythonBefore} label={'Monty Python night — announced'} ratio={1.9} />
        <Tile img={CovidPythonAfter} label={'… and postponed'} ratio={1.9} />
      </div>
      <div className={s.row3}>
        <Tile img={CovidAnnouncement} label={'Coronavirus announcement'} ratio={1} />
        <Tile img={CovidPostponed} label={'All events postponed'} ratio={1} />
        <Tile img={CovidSickDeals} label={'“Sick Deals” — trading through'} ratio={1} />
      </div>
      <Typography variant={'body2'} className={s.lead}>
        Then came the pivot: cocktail starter kits, sold to take home, in the same look as
        everything before them.
      </Typography>
      <div className={s.row3}>
        <Tile img={KitKentucky} label={'Kentucky Mule kit'} ratio={0.75} />
        <Tile img={KitBloody} label={'Bloody Mary kit'} ratio={0.75} />
        <Tile img={KitTennessee} label={'Tennessee Mule kit'} ratio={0.75} />
      </div>
    </Section>
  </React.Fragment>
);

const poppyParliament = {
  id: 'poppy-parliament',
  mark: MarkRed,
  markFill: '#FFFFFF',
  markInset: true,
  markAlt: 'The Poppy & Parliament mark',
  title: 'The Poppy & Parliament',
  meta: 'Identity · British pub · Huntsville, AL · 2019–2020',
  summary: (
    <React.Fragment>
      I designed a full identity for a British pub: the mark, type system, menus, merch, print, and
      a year of social campaigns. Then March 2020 arrived, and the same system had to carry closure
      notices and a takeout pivot within three weeks.
    </React.Fragment>
  ),
  Body: PoppyParliamentBody,
};

export default poppyParliament;
