// Free-text fields on lead forms never need web links or email addresses; spam bots almost
// always include them, so such submissions are refused.
const LINK = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|info|xyz|top|ru|cn|io|biz|click|link|site|online|shop|live)\b|@[a-z0-9-]+\.|<[a-z/!]|\[url|&#)/i;

export function hasLinkOrMarkup(text: string | null | undefined): boolean {
  return !!text && LINK.test(text);
}
