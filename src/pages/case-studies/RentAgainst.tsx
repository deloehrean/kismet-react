import React from 'react';

import cn from 'clsx';

import AfterHome from 'src/assets/images/case-studies/rent-against/after-home.jpg';
import BeforeHome from 'src/assets/images/case-studies/rent-against/before-home.jpg';
import BeforeRead from 'src/assets/images/case-studies/rent-against/before-read.jpg';
import BrandHero from 'src/assets/images/case-studies/rent-against/brand-hero.jpg';
import LogoGreen from 'src/assets/images/case-studies/rent-against/brand-logo-green.jpg';
import LogoLime from 'src/assets/images/case-studies/rent-against/brand-logo-lime.jpg';
import LogoMint from 'src/assets/images/case-studies/rent-against/brand-logo-mint.jpg';
import BrandYellow from 'src/assets/images/case-studies/rent-against/brand-yellow.jpg';
import Filters from 'src/assets/images/case-studies/rent-against/filters.jpg';
import FormLandlord from 'src/assets/images/case-studies/rent-against/form-landlord.jpg';
import FormPrivate from 'src/assets/images/case-studies/rent-against/form-private.jpg';
import FormRegion from 'src/assets/images/case-studies/rent-against/form-region.jpg';
import Ledger from 'src/assets/images/case-studies/rent-against/ledger.jpg';
import PhoneHome from 'src/assets/images/case-studies/rent-against/phone-home.jpg';
import PhoneRead from 'src/assets/images/case-studies/rent-against/phone-read.jpg';
import PhoneReceipt from 'src/assets/images/case-studies/rent-against/phone-receipt-open.jpg';
import ReceiptDark from 'src/assets/images/case-studies/rent-against/receipt-dark.jpg';
import Receipt from 'src/assets/images/case-studies/rent-against/receipt.jpg';
import AfterCommunity from 'src/assets/images/websites/rent-against/rent-against-community.jpg';
import Mark from 'src/assets/images/websites/rent-against/rent-against-logo-light.svg';
import AfterRead from 'src/assets/images/websites/rent-against/rent-against-read.jpg';
import AfterWrite from 'src/assets/images/websites/rent-against/rent-against-write.jpg';
import { LinkStyled, Typography } from 'src/components';
import { CaseStudiesStyles as s } from 'src/pages/case-studies';
import { Code, Section, Stats, Tile } from 'src/pages/case-studies/CaseStudyParts';

const REBUILD = [
  { value: '25 → 0', label: 'Files relying on Carbon' },
  { value: '13 → 61', label: 'Components of its own' },
  { value: '142 → 3', label: 'Line breaks used as spacing' },
];

const LOGIN_BEFORE = `<Modal
  bind:open={openLogin}
  modalHeading="Login"
  primaryButtonText="Login"
  secondaryButtonText="Cancel"
  hasForm
  formId="login"
>
  <Content>
    <Grid>
      <Form id="login">
        <Row>
          <Column>
            <TextInput
              invalid={loginErrors.email.length > 0}
              invalidText={loginErrors.email}
              labelText="Email"
              bind:value={loginFormData.email}
            />
          </Column>
        </Row>
      </Form>
    </Grid>
  </Content>
</Modal>`;

const LOGIN_AFTER = `<Dialog bind:open={$loginOpenStore} title="Log in">
  <form id="login" onsubmit={handleLoginSubmit}>
    <Field
      error={loginErrors.email}
      label="Email"
      type="email"
      bind:value={loginFormData.email}
    />
  </form>
  {#snippet actions()}
    <Button
      variant="outlined"
      theme="success"
      type="submit"
      form="login"
    >
      Log in
    </Button>
  {/snippet}
</Dialog>`;

const RentAgainstBody = () => (
  <React.Fragment>
    <Section
      eyebrow={'01 — The starting point'}
      title={'It worked, but it whispered'}
      lead={
        'Landlords run background checks on tenants all day long. Rent Against the Machine is where tenants get to check back. When I started, the hard part was already running: accounts, reviews, rent histories, and a forum. The front end was built on Carbon, IBM’s component framework, so a site about standing up to your landlord looked an awful lot like the software your landlord uses.'
      }
    >
      <div className={s.pair}>
        <Tile img={BeforeHome} label={'Home, before'} ratio={1.44} top />
        <Tile img={AfterHome} label={'Home, after'} ratio={1.44} top />
      </div>
    </Section>

    <Section
      eyebrow={'02 — The brand'}
      title={'Part picket sign, part receipt'}
      lead={
        'This is the design that sold me on the brand: a headline as loud as a picket sign, with a receipt beside it showing exactly what a tenant was charged, line by line.'
      }
    >
      <Tile img={BrandHero} label={'The sign and the receipt, together'} ratio={1.61} />
      <div className={s.split}>
        <Typography variant={'body2'} className={s.lead}>
          It wasn’t always green. The first highlighter was yellow, and I liked how loud it was.
          Next to black, though, it’s a pairing that already stands for ideals pretty far from what
          this site is trying to do. A brand for tenants should feel like it’s on their side at
          first glance, so the yellow had to go.
        </Typography>
        <Tile img={BrandYellow} label={'The original yellow, in dark mode'} ratio={2.25} />
      </div>
      <Typography variant={'body2'} className={cn(s['section-head'], s.lead)}>
        So I tried greens. Mint felt more like an app than a protest. The color of an actual green
        highlighter still screams, and that’s why it stuck. From there I tuned it: softer tints for
        fields and menus, a separate set for dark mode, and a header that trades colors with the
        page so the sign always stands out.
      </Typography>
      <div className={s.row3}>
        <Tile img={LogoLime} label={'Lime'} ratio={2} />
        <Tile img={LogoMint} label={'Mint'} ratio={2} />
        <Tile img={LogoGreen} label={'Highlighter green, still screaming'} ratio={2} />
      </div>
    </Section>

    <Section
      eyebrow={'03 — The review'}
      title={'A rent history should read like a bill'}
      lead={
        'The old results showed a row of stars and an address, with the review and the rents tucked away in two drawers. Now every review is a receipt. What the rent was, what it became, and how big the raise was sit right on the front as line items, the score is stamped in the corner, and the whole story and its comments unroll underneath. Anyone who wants to compare quickly can switch the same results to a ledger and run straight down the numbers.'
      }
    >
      <div className={s.pair}>
        <Tile img={BeforeRead} label={'Search results, before'} ratio={0.9} top />
        <Tile img={AfterRead} label={'Search results, after'} ratio={0.9} top />
      </div>
      <div className={s.row3}>
        <Tile img={Receipt} label={'One review, unrolled'} ratio={0.59} />
        <Tile img={ReceiptDark} label={'The same review as carbon paper'} ratio={0.59} />
        <Tile img={Ledger} label={'The ledger, for comparing quickly'} ratio={0.59} />
      </div>
    </Section>

    <Section
      eyebrow={'04 — The product'}
      title={'The decisions behind the form'}
      lead={
        'A lot of my work here was product work. Someone who still lives in the building has the most to lose, so the form asks about that before it asks for an address, and the street, unit, and rent fields disappear for anyone who says yes. Landlords who already have reviews are suggested with where they rent, so new reviews join the old ones instead of starting a second landlord with the same name. And rents, pet weights, and form labels follow each country, without ever asking to track anyone’s location.'
      }
    >
      <div className={s.row3}>
        <Tile img={FormLandlord} label={'Which Kathy Morgan?'} ratio={1.2} />
        <Tile img={FormPrivate} label={'Still living there, so no street or rent'} ratio={1.2} />
        <Tile img={FormRegion} label={'The same form in Ireland'} ratio={1.2} />
      </div>
    </Section>

    <Section
      eyebrow={'05 — Finding a place'}
      title={'Filters that stay out of the way'}
      lead={
        'Someone hunting for an apartment has two questions: what does it cost, and will they take my dog. The read page used to make you pick a type of address, a country, a state, and a city before it showed a single review. Now the reviews are there when you arrive, and rent, pets, date, landlord, and address type each sit one tap away. Cards glide to their new places when a filter changes and hold their column when one opens, so nothing jumps out from under your thumb.'
      }
    >
      <Tile img={Filters} label={'Filtering for places that take pets'} ratio={1.44} top />
    </Section>

    <Section
      eyebrow={'06 — Out of Carbon'}
      title={'One piece at a time'}
      lead={
        'New features kept arriving while I rebuilt the floor underneath them, so I replaced Carbon in pieces: buttons and fields first, then menus, dialogs, icons, and pagination, and finally the layout and the last of its stylesheet. Each piece is written for this site and named for what it does, so a login form reads like a login form again.'
      }
    >
      <Stats items={REBUILD} source={'From the repository, November 5 to December 24, 2026.'} />
      <div className={s.codes}>
        <Code
          code={LOGIN_BEFORE}
          highlight={'TextInput'}
          label={'Before: one login field, on Carbon (shortened)'}
        />
        <Code
          code={LOGIN_AFTER}
          highlight={'Field'}
          label={'After: the same field, on the site’s own components (shortened)'}
        />
      </div>
    </Section>

    <Section
      eyebrow={'07 — Everywhere else'}
      title={'The same voice on every page'}
      lead={
        'Writing a review became a few short sections, with rent as a list of dated rows. The community got a topic list of its own and a proper way to start a conversation. All of it works on a phone, because that is what’s in your hand when you’re standing in a kitchen deciding whether or not to sign the lease.'
      }
    >
      <div className={s.pair}>
        <Tile img={AfterWrite} label={'Writing a review'} ratio={1.14} top />
        <Tile img={AfterCommunity} label={'The community'} ratio={1.14} top />
      </div>
      <div className={s.row3}>
        <Tile img={PhoneHome} label={'Home'} ratio={0.46} />
        <Tile img={PhoneRead} label={'Reading reviews'} ratio={0.46} />
        <Tile img={PhoneReceipt} label={'A receipt on a phone'} ratio={0.46} />
      </div>
    </Section>

    <Section
      eyebrow={'08 — My part'}
      title={'From the logo to the last hover state'}
      lead={
        'I own the brand and the front end, and I shape the product along with them: what we build, what waits, and how each piece should work. When something needs the back end, I plan it out and prove it in a working version first. The site was already built in Svelte, so I learned Svelte. A tenant looking up a landlord doesn’t care which framework I know best.'
      }
    >
      <Typography variant={'body2'} className={s.lead}>
        The screenshots come from the real code, run against made-up landlords, tenants, and
        reviews.
      </Typography>
      <LinkStyled to={'/websites#site-rent-against-the-machine'} data-motion={'text'}>
        See Rent Against the Machine on Websites &rarr;
      </LinkStyled>
    </Section>
  </React.Fragment>
);

const rentAgainst = {
  id: 'rent-against',
  mark: Mark,
  markAlt: 'The Rent Against the Machine picket sign',
  markFill: '#161513',
  markInset: true,
  title: 'Rent Against the Machine',
  meta: 'Brand, Product & Front end · Tenant reviews · 2026',
  summary: (
    <React.Fragment>
      A landlord review site for tenants that worked well and looked like office software. I gave it
      a voice, part picket sign and part receipt, worked through the product decisions behind it,
      and rebuilt the front end piece by piece on components of its own.
    </React.Fragment>
  ),
  Body: RentAgainstBody,
};

export default rentAgainst;
