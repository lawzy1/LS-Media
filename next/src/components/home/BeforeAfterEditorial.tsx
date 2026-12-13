'use client';
import { Tr } from '../ui/Tr';
import { BeforeAfterSlider } from '../ui/BeforeAfterSlider';
import { Reveal } from '../ui/Reveal';
import { media } from '../../lib/media';

// Dark, editorial "proof" section: one large before/after (day to dusk) with a short serif headline.
const BEFORE = [media('/assets/slide-02-before.jpg'), media('/assets/slide 02 before.jpg'), media('/assets/slide 02 before-1.jpg')];
const AFTER = [media('/assets/slide-02-after.jpg'), media('/assets/slide 02 after.jpg')];

export function BeforeAfterEditorial() {
  return (
    <section className="on-dark bg-[#1B2625] text-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 grid gap-10 lg:gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center">
        <Reveal>
          <h2 className="text-white">
            <Tr>See the</Tr> <em><Tr>difference</Tr></em>
          </h2>
          <p className="mt-6 text-[17px] text-white/75 max-w-md leading-[1.7]">
            <Tr>Drag to compare the original photo with the edited result.</Tr>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <BeforeAfterSlider
            beforeImage={BEFORE}
            afterImage={AFTER}
            beforeLabel="Before"
            afterLabel="After"
            aspectRatioClass="aspect-4/3 sm:aspect-16/10"
            className="rounded-[4px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
