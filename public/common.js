const h = React.createElement
const root = ReactDOM.createRoot(document.getElementById('root'))

async function request(url, options) {
  const response = await fetch(url, options)
  if (response.status === 204) return
  const body = await response.json()
  if (!response.ok) throw new Error(body.error)
  return body
}

