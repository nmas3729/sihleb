if (window.__sihlebAnalyticsConsent === 'accepted') {
  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', 'G-6FX0L2L9GN')

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-6FX0L2L9GN'
  script.nonce = document.currentScript?.nonce || ''
  document.head.appendChild(script)
}
