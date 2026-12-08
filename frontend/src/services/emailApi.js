async function request(path, text) {
  const params = new URLSearchParams({ payload: text })

  let response
  try {
    response = await fetch(`${path}?${params}`)
  } catch {
    throw new Error('Could not reach the backend. Make sure FastAPI is running on port 8000.')
  }

  let data
  try {
    data = await response.json()
  } catch {
    throw new Error('The backend returned an invalid response.')
  }

  if (!response.ok || data.response === 'Error') {
    const message = typeof data.message === 'string' ? data.message : `Request failed (${response.status}).`
    throw new Error(message)
  }
  if (!Object.hasOwn(data, 'message')) {
    throw new Error('The backend response is missing its message.')
  }

  return data.message
}

export async function summarizeEmail(text) {
  const result = await request('/api/summarize', text)
  if (typeof result === 'string') {
    return { overview: result, actionItems: [], details: [] }
  }
  if (!result || typeof result !== 'object') {
    throw new Error('The backend returned an unsupported summary format.')
  }

  const overview = result.overview ?? result.summary ?? result.Content ?? result.content
  if (typeof overview !== 'string') {
    throw new Error('The backend summary is missing its overview.')
  }

  return {
    overview,
    actionItems: Array.isArray(result.actionItems) ? result.actionItems : [],
    details: Array.isArray(result.details) ? result.details : [],
  }
}

export async function generateReply(text) {
  const result = await request('/api/replayMail', text)
  if (typeof result === 'string') return result
  if (!result || typeof result !== 'object') {
    throw new Error('The backend returned an unsupported reply format.')
  }

  const content = result.Content ?? result.content ?? result.reply
  if (typeof content !== 'string') {
    throw new Error('The backend reply is missing its content.')
  }

  const header = [
    result.To ? `To: ${result.To}` : '',
    result.Subject ? `Subject: ${result.Subject}` : '',
  ].filter(Boolean)
  return [...header, ...(header.length ? [''] : []), content].join('\n')
}
