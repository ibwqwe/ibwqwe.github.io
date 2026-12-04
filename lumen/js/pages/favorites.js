import {initLayout} from '../layout.js';
import {$} from '../dom.js';
import {all,mine,favs} from '../storage.js';
import {grid} from '../cards.js';
initLayout();
function draw(){
  grid($('#fav'),all().filter(w=>favs().includes(w.id)));
  grid($('#my'),mine());
}
document.addEventListener('favchange',draw);
draw();
