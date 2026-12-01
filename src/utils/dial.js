// Turns a phone code like "*126#" into a link that opens the phone's dialler.
// "#" has a special meaning inside URLs, so it must be written as %23.
export const dialHref = (code) => 'tel:' + code.replace(/#/g, '%23')
