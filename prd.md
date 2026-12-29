# Product requirements | Harxhitt Photography

A visitor should recognize the photographer, inspect a full photograph and find a way to get in touch within two actions from home. Harshit should be able to change the collection locally without editing React components.

## Visitor journeys

| Start | Action | Expected result |
|---|---|---|
| Home | View my work | A gallery opens in the photographer's chosen order. |
| Gallery | Select a thumbnail | The uncropped image opens with title, category and caption. A visible Back control returns to the gallery. |
| Home | Select a featured frame | Open that exact photo directly by ID. |
| Home | About | Read a short bio and see a link to the gallery. |
| Home | Say hello or status plus | Open Contact with a readable address and email link when configured. |
| Home | Toggle the moon or sun | Change all tile colors and the action label together. |
| Home | Select the gear arrow | Read the equipment section on About. |

## Content

Use Harshit Yadav and Harxhitt. Suggested introduction lines are “HELLO, I’M HARSHIT 👋”, “PHOTOGRAPHER” and “& VISUAL STORYTELLER.” Keep them editable. Begin with the known Canon EOS 1300D, 18–55 mm and 55–250 mm lenses. Use equipment names as text. Default status is “Enquiries” until availability is confirmed.

Support a short field note on the home page and a longer version on About. Use a factual starter such as “One camera, two lenses” followed by the gear list. Hide blank social links. Keep private contact details out of the seed data. Show “Contact details coming soon” in a draft with no address. A public release needs an approved contact method and real photos.

## Owner journey

On the loopback-only editing server, add a photo by selecting an existing local filename and entering descriptive metadata. Edit its caption and order, reload to confirm persistence, then cancel or confirm deletion. Deletion removes the record only. The owner manages the physical images in the photos folder.

## Completion criteria

- The ten home tiles fit the reference viewport with no scrolling or clipped labels. Supporting pages may scroll.
- Each control has an actual destination, a keyboard focus indicator and a readable name.
- The gallery handles loading, empty, missing-image and server-error states. A failed request offers Retry and leaves navigation usable.
- Local CRUD survives refresh. Public mode exposes no editing page or write operation.
- No accounts, booking system, payment, analytics, upload service or external feed.
