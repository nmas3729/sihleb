'use client'

import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { heroShowcaseSlides } from '@/lib/hero-showcase'

type HeroShowcaseProps = {
  variant: 'full' | 'compact'
  locationDisclaimer?: string
}

export function HeroShowcase({ variant, locationDisclaimer = '' }: HeroShowcaseProps) {
  const showcaseRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hoverPaused, setHoverPaused] = useState(false)
  const [focusPaused, setFocusPaused] = useState(false)
  const [hiddenPaused, setHiddenPaused] = useState(false)
  const [offscreenPaused, setOffscreenPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [manualChange, setManualChange] = useState(false)
  const manualChangeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const paused = userPaused || hoverPaused || focusPaused || hiddenPaused || offscreenPaused || reducedMotion

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => {
      setReducedMotion(media.matches)
      if (media.matches) setActiveIndex(0)
    }
    updatePreference()
    media.addEventListener('change', updatePreference)

    const updateVisibility = () => setHiddenPaused(document.hidden)
    updateVisibility()
    document.addEventListener('visibilitychange', updateVisibility)

    const element = showcaseRef.current
    const observer = element
      ? new IntersectionObserver(([entry]) => setOffscreenPaused(!entry.isIntersecting), {
          threshold: 0.12,
        })
      : null
    if (element) observer?.observe(element)

    return () => {
      media.removeEventListener('change', updatePreference)
      document.removeEventListener('visibilitychange', updateVisibility)
      observer?.disconnect()
      if (manualChangeTimer.current) clearTimeout(manualChangeTimer.current)
    }
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % heroShowcaseSlides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [paused])

  const showSlide = (index: number) => {
    setActiveIndex((index + heroShowcaseSlides.length) % heroShowcaseSlides.length)
    setManualChange(true)
    if (manualChangeTimer.current) clearTimeout(manualChangeTimer.current)
    manualChangeTimer.current = setTimeout(() => setManualChange(false), 1000)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showSlide(activeIndex - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      showSlide(activeIndex + 1)
    }
  }

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(false)
  }

  return (
    <div
      ref={showcaseRef}
      className={`hero-showcase hero-showcase-${variant}`}
      role="group"
      aria-roledescription="carousel"
      aria-label="Selected client projects"
      aria-live={paused || manualChange ? 'polite' : 'off'}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocusCapture={() => setFocusPaused(true)}
      onBlurCapture={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <div className="hero-showcase-caption">
        <span>Selected client projects</span>
        {locationDisclaimer && (
          <p>They are not represented as clients based in {locationDisclaimer}.</p>
        )}
      </div>
      <div className="hero-showcase-glow" aria-hidden="true" />
      <div className="hero-showcase-slides">
        {heroShowcaseSlides.map((slide, index) => (
          <article
            className={`hero-showcase-slide${index === activeIndex ? ' is-active' : ''}`}
            key={slide.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${heroShowcaseSlides.length}`}
            aria-hidden={index !== activeIndex}
            inert={index !== activeIndex}
          >
            <div className="hero-browser-frame">
              <div className="hero-browser-chrome" aria-hidden="true">
                <span /><span /><span />
                <i>{slide.url.replace(/^https?:\/\//, '')}</i>
              </div>
              <Image
                src={slide.desktopImage}
                alt={slide.alt}
                width={1440}
                height={900}
                sizes={variant === 'full'
                  ? '(max-width: 700px) calc(100vw - 40px), 46vw'
                  : '(max-width: 700px) calc(100vw - 40px), 40vw'}
                preload={variant === 'full' && index === 0}
                fetchPriority={variant === 'full' && index === 0 ? 'high' : undefined}
                loading={variant === 'compact' || index > 0 ? 'lazy' : undefined}
              />
            </div>
            <div className="hero-phone-frame">
              <div className="hero-phone-speaker" aria-hidden="true" />
              <Image
                src={slide.mobileImage}
                alt={`${slide.name} website homepage shown on mobile`}
                width={390}
                height={844}
                sizes={variant === 'full'
                  ? '(max-width: 700px) 44vw, 14vw'
                  : '(max-width: 700px) 34vw, 12vw'}
                loading="lazy"
              />
            </div>
            <div className="hero-showcase-copy">
              {slide.promoLabel && <span className="hero-showcase-promo">{slide.promoLabel}</span>}
              <h2>{slide.name}</h2>
              <p>{slide.industry}</p>
              <a href={slide.url} target="_blank" rel="noopener noreferrer">
                View live site <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="hero-showcase-controls">
        <button
          type="button"
          className="hero-showcase-toggle"
          aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
          aria-pressed={userPaused}
          onClick={() => setUserPaused(value => !value)}
        >
          {userPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          <span>{userPaused ? 'Play' : 'Pause'}</span>
        </button>
        <button
          type="button"
          className="hero-showcase-arrow"
          aria-label="Previous project"
          onClick={() => showSlide(activeIndex - 1)}
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <div className="hero-showcase-dots" aria-label="Choose a project">
          {heroShowcaseSlides.map((slide, index) => (
            <button
              type="button"
              key={slide.slug}
              aria-label={`Show ${slide.name}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => showSlide(index)}
            >
              <span />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="hero-showcase-arrow"
          aria-label="Next project"
          onClick={() => showSlide(activeIndex + 1)}
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
