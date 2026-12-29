function Clock() {
  const [now, setNow] = React.useState(new Date())
  React.useEffect(function startClock() {
    const timer = setInterval(function tick() { setNow(new Date()) }, 1000)
    return function stopClock() { clearInterval(timer) }
  }, [])
  const day = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][now.getDay()]
  return h('time', null, h('small', null, day), now.toTimeString().slice(0, 8).split('').map((digit, i) => h('span', { key: i }, digit)))
}

