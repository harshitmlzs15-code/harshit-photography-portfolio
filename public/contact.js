function Contact() {
  const status = useSection() === '#status'
  const email = profile.email.trim()
  const current = useAvailability()
  const messages = {
    available: ['Available for work', 'I’m taking photography bookings. Send me your date, location and the kind of shoot you have in mind.'],
    enquiries: ['Enquiries only', 'I’m taking enquiries only. Email me to ask about future dates.'],
    unavailable: ['Unavailable', 'I’m currently not accepting photography bookings. You can still email me about my work.'],
    loading: ['Checking availability…', 'Please wait while I check my booking status.'],
    unknown: ['Check availability', 'Please email me to confirm my availability.']
  }
  const [availability, description] = messages[current]
  const details = status ? {
    title: availability, label: 'Status', text: description
  } : {
    title: current === 'unavailable' ? 'Get in touch' : 'Let’s work together', label: availability,
    text: current === 'available'
      ? 'Landscape · Portrait · Street · Nature\n\nTell me a little about your idea, where you’d like to shoot and when.'
      : description
  }
  return h(TextPage, details,
    email && h('a', { href: 'mailto:' + email }, email),
    h(Socials),
    h('a', { href: status ? '#contact' : '#status' }, status ? 'Contact' : 'Status'))
}
root.render(h(Contact))
