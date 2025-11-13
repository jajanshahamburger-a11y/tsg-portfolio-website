this page will act as a library for books! into a types file, i should be able to put the following things:

- the name of a book
- the author
- a date
- a color (optional)
- a unicode glyph, such as ⚒︎, ⋆, or ☃︎ (optional)
- a little note (optional)
  the books in this types file will be used to fill this page like this:
  on the left will be a navigational sidebar (similar in size to the room nav sidebar) in black that features: the floor navigator at the top, with the current room being attic, underneath text that reads 'My Library'. under this will be a dynamic info panel that i will explain later on.
  right of the sidebar, css will be used to create rectangle 'book spines' arranged in one row across the page. all lined up next to each other, spanning much of the height of the page, the righthand main content page will act as a sort of book shelf that the user can scroll left to right on. The design of the 'book spine' can go a couple of ways. once the height and width are decided, the color from the types file for that book will be assesed as either light or dark, meaning the text that will go on it will be either black or white to assure contrast. the height of these books will be generated randomly from within a certain pixel range, considering the view height, so that books can go up to almost the top of the page or lower (but not too low, a min of 75%vh). the width will be similarly generated, but does not need to take into account any screen context, but should rather be any number within a pixel range.
  the text on the spine is where things can get a little more interesting, as we are working with a potential glyph, a name, and an author.
  (style note: the styles of the text should reflect the information hierarchy of the title over the author and glyph, etc., meaning it should be bigger + more legible. though there is now color involved, this new page should try to maintain the styles established across the site already, with clean typographt and simple lines — no drop shadows or intense hover interactions!)
- the name
  - if the name of the book is extremely short (less than or equal to 10 characters), the name can be stacked vertical letters.
  - the classic option will be to just have the name as a piece of text rotated to 90 degrees to the right. the algorithm for this should account for various lengths of titles, meaning short titles with a longer vertical clearance calculated from the length of the book will be a bigger font size, where longer titles will have to occupy more lines and be in a smaller font size. the algorithm should allow for all of these possible variances.
- the author - the author should go through a similar algorithm, determining how to distribute the text based off of vertical and horizontal clearance.  
  \*\* some notes on both the author and the title — they could be aligned to the center of the spine, the top, or the bottom, and in any order.

- the glyph (this could be the most interesting!)
  - the glyph could appear once in a larger font size either at the top or bottom of the spine
  - the glyph could appear repeated across the top, bottom, or top and bottom of the spine, creating a stripe of the repeated glyph in a small font size.
  - the glyph could appear rotated 90 degrees to the right in between the author and the title.

with all of the spines lined up, the user can then navigate the page, scrolling through the bookshelf horizontally. the dynamic info panel, as mentioned above will then come in handy. as the user hovers over a spine, the cursor will turn into the question mark symbol, and the info panel will show the user the rest of the info from the book object, showing the cover, the name, author, date, and little note if it exists. if no spine is currently hovered, then the info panel should display the info for the most recent addition to the types file (not by date, but by order in file, as not all books will have a date)
