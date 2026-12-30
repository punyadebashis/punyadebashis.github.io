const modal = document.querySelector('#vision-modal');
const grid = document.querySelector('.vgrid');
modal.querySelector('.vscroll').append(grid.cloneNode(true));
function enlarge() {
  modal.showModal();
  modal.querySelector('.vscroll').scrollTo(0,0);
}
document.querySelector('#zoom-vision').onclick = grid.onclick = enlarge;
modal.querySelector('button').onclick = () => modal.close();
modal.onclick = event => { if (event.target === modal) modal.close(); };
