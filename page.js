const $ = id => document.getElementById(id);
const paper = document.querySelector('.paper');
if (paper) {
  const blank = $('blank'), filled = $('filled'), fill = $('fill'), again = $('again');
  fill.hidden = false;
  const peel = open => {
    blank.style.visibility = '';
    paper.offsetWidth; // the blank sheet must be back before it moves
    paper.classList.toggle('open', open);
    // Width plus height is how far the fold travels to leave the page.
    paper.style.setProperty('--d', open ? paper.offsetWidth + paper.offsetHeight + 'px' : '');
    blank.inert = open;
    filled.inert = !open;
    (open ? again : fill).focus({ preventScroll: true });
    if (open && matchMedia('(prefers-reduced-motion: reduce)').matches) blank.style.visibility = 'hidden';
  };
  fill.onclick = () => peel(true);
  again.onclick = () => peel(false);
  // Hidden once it is gone, so a wider window does not bring a corner back.
  paper.ontransitionend = () => { if (blank.inert) blank.style.visibility = 'hidden'; };
}
// The extension needs a computer, so a phone can send itself the link.
const send = $('send');
if (send && navigator.share) {
  send.hidden = false;
  send.onclick = () => navigator.share({ title: document.title, url: location.href }).catch(() => {}); // closed without sending
}
