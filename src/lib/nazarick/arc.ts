const DISPOSABLE = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "tempmail.com",
  "10minutemail.com",
  "yopmail.com",
  "trashmail.com",
  "discard.email",
]);

export function isDisposableEmail(email: string): boolean {
  const domain = email.toLowerCase().split("@")[1] ?? "";
  return DISPOSABLE.has(domain);
}

export interface ArcScoreInput {
  platforms: string[];
  profileUrls: string[];
  email: string;
}

/**
 * Score sorts the queue. It never uses star ratings, and it does not auto-reject.
 */
export function scoreArcApplication(input: ArcScoreInput): { score: number; flags: string[] } {
  let score = 0;
  const flags: string[] = [];
  if (input.platforms.some((platform) => platform === "Amazon" || platform === "Goodreads")) {
    score += 1;
  }
  if (input.profileUrls.length === 0) flags.push("missing_profile");
  else flags.push("profile_unverified");
  if (isDisposableEmail(input.email)) flags.push("disposable_email");
  return { score, flags };
}

export const ARC_POLICY =
  "I understand reviews are voluntary and honest. Nothing is offered in exchange, and a review is not required.";

export const ARC_DISCLOSURE =
  "I received a free advance copy and am leaving this review voluntarily.";

export function arcEmail(input: {
  day: 0 | 7 | 14 | 21 | 28;
  bookTitle: string;
  firstName: string;
  penName: string;
  postalAddress: string;
  downloadLink: string;
  resendLink: string;
  reviewLink: string;
  leaveLink: string;
  stayLink: string;
  dueDate: string;
  launchDate: string;
}): { subject: string; body: string } {
  const footer = `\n\n— ${input.penName} · ${input.postalAddress || "[postal address required before send]"} · Leave the team: ${input.leaveLink}`;
  if (input.day === 0) {
    return {
      subject: `You're on the ${input.bookTitle} ARC team`,
      body: `Hi ${input.firstName}, thanks for joining. Your advance copy is here: ${input.downloadLink} (expires in 7 days, 3 downloads). It's watermarked to you, so please don't share it.\nIf you decide to review, aim for around ${input.dueDate}. Any honest opinion is welcome, positive or negative. You're never obligated to review, and nothing is offered in exchange.\nSuggested disclosure: "${ARC_DISCLOSURE}"${footer}`,
    };
  }
  if (input.day === 7) {
    return {
      subject: `How's ${input.bookTitle} going?`,
      body: `Hi ${input.firstName}, just checking in. Need a fresh download link? ${input.resendLink}. No pressure. If it isn't for you, you can step off the team here: ${input.leaveLink}${footer}`,
    };
  }
  if (input.day === 14) {
    return {
      subject: `A quick note on reviews for ${input.bookTitle}`,
      body: `If you've finished and want to share your thoughts, honest reviews of any rating help other readers decide. Once you've posted, you can drop the link here: ${input.reviewLink}. Please include: "${ARC_DISCLOSURE}"\n(If the book isn't live yet, it'll be up after ${input.launchDate}.)\n${footer}`,
    };
  }
  if (input.day === 21) {
    return {
      subject: `Last check-in for ${input.bookTitle}`,
      body: `This is the last reminder for this book. If you've posted a review, thank you, and you can log it here: ${input.reviewLink}. If life got busy, that's fine. Let us know if you'd like to stay on for future ARCs: ${input.stayLink} / ${input.leaveLink}${footer}`,
    };
  }
  return {
    subject: `Still interested in ${input.bookTitle}?`,
    body: `Hi ${input.firstName}, we haven't seen a download or a note. Stay on the team: ${input.stayLink}. Leave: ${input.leaveLink}. This is about activity, not about a star rating.${footer}`,
  };
}

const FORBIDDEN = [/5[- ]?star/i, /positive review/i, /gift card/i, /in exchange for/i, /giveaway/i];

export function arcCopyIsClean(text: string): boolean {
  return !FORBIDDEN.some((pattern) => pattern.test(text));
}
