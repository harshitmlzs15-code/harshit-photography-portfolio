function Contact() {
  const status = useSection() === '#status'
  const email = profile.email.trim()
  const availability = profile.available ? 'Available for work' : 'Enquiries only'
  const details = status ? {
    title: availability, label: 'Status',
    text: profile.available
      ? 'I’m taking photography bookings. Send me your date, location and the kind of shoot you have in mind.'
      : 'I’m taking enquiries only. Email me to ask about future dates.'
  } : {
    title: 'Let’s work together', label: availability,
    text: 'Landscape · Portrait · Street · Nature\n\nTell me a little about your idea, where you’d like to shoot and when.'
  }
  return h(TextPage, details,
    email && h('a', { href: 'mailto:' + email }, email),
    h(Socials),
    h('a', { href: status ? '#contact' : '#status' }, status ? 'Contact' : 'Status'))
}
root.render(h(Contact))
