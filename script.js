console.log("Love is in the air!");
let btnYes = document.querySelector('.btn-yes');
let btnNo = document.querySelector('.btn-no');
let container = document.querySelector('.container');

function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }

function placeInitial(){
	btnYes.style.position = 'absolute';
	btnNo.style.position = 'absolute';

	// initial positions (within 400x400 container)
	btnYes.style.left = '80px';
	btnYes.style.top = '260px';

	btnNo.style.left = '240px';
	btnNo.style.top = '260px';
}

let lastMove = 0;
function moveNo(){
	const now = Date.now();
	if(now - lastMove < 150) return; // throttle rapid moves
	lastMove = now;

	const rect = container.getBoundingClientRect();
	const btnRect = btnNo.getBoundingClientRect();

	const maxX = Math.max(0, container.clientWidth - btnNo.offsetWidth - 10);
	const maxY = Math.max(0, container.clientHeight - btnNo.offsetHeight - 10);

	// avoid the top area where the heading sits
	const minY = 140;

	const x = Math.floor(Math.random() * maxX);
	const y = Math.floor(Math.random() * (maxY - minY + 1)) + minY;

	btnNo.style.left = clamp(x, 0, maxX) + 'px';
	btnNo.style.top = clamp(y, minY, maxY) + 'px';
}

// move when user tries to hover or click
btnNo.addEventListener('mouseenter', moveNo);
btnNo.addEventListener('click', function(e){ e.preventDefault(); moveNo(); });
btnNo.addEventListener('touchstart', function(e){ e.preventDefault(); moveNo(); });

// move when cursor approaches
container.addEventListener('mousemove', function(e){
	const mouseX = e.clientX - container.getBoundingClientRect().left;
	const mouseY = e.clientY - container.getBoundingClientRect().top;
	const btnCenterX = btnNo.offsetLeft + btnNo.offsetWidth / 2;
	const btnCenterY = btnNo.offsetTop + btnNo.offsetHeight / 2;
	const dx = mouseX - btnCenterX;
	const dy = mouseY - btnCenterY;
	const dist = Math.sqrt(dx*dx + dy*dy);
	if(dist < 120) moveNo();
});

// Ensure buttons are positioned after layout
requestAnimationFrame(placeInitial);

// --- show modal/gif when YES is clicked ---
let modal = document.getElementById('successModal');
let modalClose = modal && modal.querySelector('.modal-close');

function showModal(){
	if(!modal) return;
	modal.style.display = 'flex';
	modal.setAttribute('aria-hidden','false');
}
function hideModal(){
	if(!modal) return;
	modal.style.display = 'none';
	modal.setAttribute('aria-hidden','true');
}

btnYes.addEventListener('click', function(){
	showModal();
});

if(modalClose) modalClose.addEventListener('click', hideModal);
if(modal) modal.addEventListener('click', function(e){ if(e.target === modal) hideModal(); });
