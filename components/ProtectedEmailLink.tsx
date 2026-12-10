type ProtectedEmailLinkProps = {
  variant: 'footer' | 'contact' | 'inline' | 'global'
}

const emailLinkMarkup: Record<ProtectedEmailLinkProps['variant'], string> = {
  footer: '<!--email_off--><a href="mailto:hello@sihleb.co.za">HELLO@SIHLEB.CO.ZA</a><!--/email_off-->',
  contact: '<!--email_off--><a class="text-link light-link" href="mailto:hello@sihleb.co.za">HELLO@SIHLEB.CO.ZA <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></a><!--/email_off-->',
  inline: '<!--email_off--><a href="mailto:hello@sihleb.co.za">hello@sihleb.co.za</a><!--/email_off-->',
  global: '<!--email_off--><a href="mailto:hello@sihleb.co.za" class="inline-flex min-h-11 items-center gap-1.5 font-bold underline decoration-[#c7ff3d] underline-offset-4 transition hover:text-[#080a0d]"><span>Email:</span><span>hello@sihleb.co.za</span></a><!--/email_off-->',
}

export function ProtectedEmailLink({ variant }: ProtectedEmailLinkProps) {
  return <span dangerouslySetInnerHTML={{ __html: emailLinkMarkup[variant] }} />
}
