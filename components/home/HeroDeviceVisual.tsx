import Image from 'next/image'

export function HeroDeviceVisual() {
  return (
    <div className="hero-device-visual" aria-label="Travel Class SA website shown on desktop and mobile">
      <div className="hero-device-glow" aria-hidden="true" />
      <div className="hero-browser-frame">
        <div className="hero-browser-chrome" aria-hidden="true">
          <span />
          <span />
          <span />
          <i>travelclasssa.com</i>
        </div>
        <Image
          src="/images/work/travel-class-sa-desktop.webp"
          alt="Travel Class SA website homepage shown in a desktop browser"
          width={1440}
          height={900}
          sizes="(max-width: 700px) calc(100vw - 40px), 46vw"
          priority
        />
      </div>
      <div className="hero-phone-frame">
        <div className="hero-phone-speaker" aria-hidden="true" />
        <Image
          src="/images/work/travel-class-sa-mobile.webp"
          alt="Travel Class SA website homepage shown on a mobile phone"
          width={390}
          height={844}
          sizes="(max-width: 700px) 44vw, 14vw"
        />
      </div>
    </div>
  )
}
