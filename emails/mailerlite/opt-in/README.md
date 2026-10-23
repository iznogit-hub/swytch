# Seven-day opt-in series

Templates for a MailerLite automation. This repository does not send them.

Attach the automation to the reader or Halloween group (`MAILERLITE_READER_GROUP_ID` or `MAILERLITE_HALLOWEEN_GROUP_ID`), and only after double opt-in is on for that group.

Do not attach this automation to `MAILERLITE_AJ_GHOST_NEWSLETTER_GROUP_ID` or `MAILERLITE_FOUNDING_AUTHORS_GROUP_ID`. The AJ Ghost newsletter is a separate list. The founding-authors group is for authors, not readers.

`{{name}}` is the subscriber name field. Leave any unfilled merge tag blank in MailerLite rather than inventing a name.

Each letter ends with the postal address and `{$unsubscribe}`. This repository does not send the letters.
