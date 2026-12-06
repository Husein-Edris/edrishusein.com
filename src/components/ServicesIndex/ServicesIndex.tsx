// Homepage services as an editorial index: one numbered, full-width link row
// per service, then one extra row (by default to the contact page). No images.
// The section header, intro and VIEW MORE links reuse the InfoCards classes.
import Image from 'next/image';
import Link from 'next/link';
import './ServicesIndex.scss';
import SectionHeader from '../SectionHeader/SectionHeader';
import { ViewMore } from '../InfoCards/InfoCards';
import { dictionary } from '@/src/lib/i18n/dictionary';
import { DEFAULT_LANG, type Lang } from '@/src/lib/i18n/lang';

export interface ServiceIndexRow {
  title: string;
  /** Plain text, one line under the title. */
  description: string;
  /** Already localized site path or full URL. */
  link: string;
}

interface ServicesIndexProps {
  sectionTitle?: string;
  /** Plain-text line under the section heading; nothing renders when empty. */
  intro?: string;
  rows?: ServiceIndexRow[];
  viewMoreLink?: string;
  viewMoreText?: string;
  lang?: Lang;
}

const rowNumber = (index: number): string => String(index + 1).padStart(2, '0');

export default function ServicesIndex({
  sectionTitle = '',
  intro,
  rows = [],
  viewMoreLink,
  viewMoreText,
  lang = DEFAULT_LANG,
}: ServicesIndexProps) {
  const text = dictionary(lang);

  return (
    <section className="info-cards services-index">
      <div className="container">
        <div className="section-header-wrapper">
          <SectionHeader title={sectionTitle} variant="dark" hideNumber />
          {viewMoreLink && <ViewMore href={viewMoreLink} text={viewMoreText} fallback={text.viewMore} className="view-more-desktop" />}
        </div>
        {intro && <p className="section-intro">{intro}</p>}
        <ol className="services-index__list">
          {rows.map((row, index) => (
            <li key={`${row.link}-${index}`} className="services-index__item">
              {/* The <ol> carries the number for screen readers; the link text is
                  title + description, read once. */}
              <Link href={row.link} className="services-index__link">
                <span className="services-index__number" aria-hidden="true">
                  {rowNumber(index)}
                </span>
                <div className="services-index__body">
                  <h3 className="services-index__title">{row.title}</h3>
                  {row.description && <p className="services-index__description">{row.description}</p>}
                </div>
                <Image src="/icons/arrow-active.svg" alt="" width={44} height={15} className="services-index__arrow" />
              </Link>
            </li>
          ))}
        </ol>
        {viewMoreLink && <ViewMore href={viewMoreLink} text={viewMoreText} fallback={text.viewMore} className="view-more-mobile" />}
      </div>
    </section>
  );
}
