import jungPrompt from './jungPrompt.js'
import adlerPrompt from './adlerPrompt.js'
import freudPrompt from './freudPrompt.js'
import lacanPrompt from './lacanPrompt.js'

export const thinkerPrompts = {
  jung: jungPrompt,
  adler: adlerPrompt,
  freud: freudPrompt,
  lacan: lacanPrompt,
}

export function getThinkerPrompt(thinkerId) {
  return thinkerPrompts[thinkerId] ?? thinkerPrompts.jung
}

export { jungPrompt, adlerPrompt, freudPrompt, lacanPrompt }
