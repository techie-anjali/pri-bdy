PRIYANSHI'S BIRTHDAY WEBSITE

FILES
- index.html : page content and sections
- style.css  : colours, layout, responsive design and animations
- script.js  : buttons, candle interactions, flowers, letter, confetti and music

PREVIEW
1. Keep all three files in the same folder.
2. Double-click index.html to open it in your browser.

PERSONALISE
- In script.js, change CONFIG.birthdayDate and CONFIG.friendName if needed.
- In index.html, edit the letter and flower messages to include your own memories.
- Replace the four photo-placeholder divs in the Memories section with:
  <img src="photos/photo1.jpg" alt="Our memory">
  Put your photos in a folder named photos. Add matching CSS if needed:
  .photo-placeholder img { width:100%; height:100%; object-fit:cover; }
- Optional music: add a royalty-free file named music.mp3 beside index.html.
  Music starts only after the visitor taps the music button.

DEPLOY ON NETLIFY
1. Visit https://app.netlify.com/drop
2. Drag the whole project folder (or its ZIP after extracting) onto the page.
3. Netlify will publish it and give you a shareable URL.

NOTE
The date is set to 1 December 2026 because you said the birthday is tomorrow
in the conversation dated 30 November 2026. Change it if that is not correct.

SCRAPBOOK + AUDIO ADDITIONS
- New Scrapbook section: tap the three scrapbook pages to flip them and reveal messages.
- The Add a photo button previews a photo in your browser. To include a photo in the published site,
  copy the photo into the project folder and replace the preview placeholder with an img element.
- To add a voice recording, save/export it as MP3 named voice-note.mp3 and place it beside index.html.
  The custom player will play it when Priyanshi taps the play button.
