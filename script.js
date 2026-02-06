console.log("Love is in the air!");

const btnYes = document.querySelector('.btn-yes');
const btnNo = document.querySelector('.btn-no');
const buttonContainer = document.querySelector('.btn');

if (!btnYes || !btnNo || !buttonContainer) {
  console.warn('Buttons or container not found; script aborted.');
} else {
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }

  function placeInitial(){
    btnYes.style.position = 'absolute';
    btnNo.style.position = 'absolute';

    // place YES on the left, NO on the right inside the button container
    btnYes.style.left = '16px';
    btnYes.style.top = '50%';
    btnYes.style.transform = 'translateY(-50%)';

    // place NO near the right side (use left so we can animate/move it)
    const containerWidth = buttonContainer.clientWidth;
    const noWidth = btnNo.offsetWidth || 140;
    const initialLeft = Math.max(0, containerWidth - noWidth - 16);
    btnNo.style.left = initialLeft + 'px';
    btnNo.style.top = '50%';
    btnNo.style.transform = 'translateY(-50%)';
  }

  let lastMove = 0;
  function moveNoRandom(){
    const now = Date.now();
    if(now - lastMove < 150) return; // throttle
    lastMove = now;

    const maxX = Math.max(0, buttonContainer.clientWidth - btnNo.offsetWidth - 4);
    const maxY = Math.max(0, buttonContainer.clientHeight - btnNo.offsetHeight - 4);
    const minY = 4;

    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * (maxY - minY + 1)) + minY;

    btnNo.style.left = clamp(x, 0, maxX) + 'px';
    btnNo.style.top = clamp(y, minY, maxY) + 'px';
    btnNo.style.right = 'auto';
    btnNo.style.transform = 'none';
  }

  // get CSS pixels for 1 inch on current device
  function getInchPx(){
    const el = document.createElement('div');
    el.style.width = '1in';
    el.style.position = 'absolute';
    el.style.visibility = 'hidden';
    document.body.appendChild(el);
    const px = el.offsetWidth;
    document.body.removeChild(el);
    return px;
  }

  // Move the NO button exactly one inch away from the click/touch point
  function moveOneInch(e){
    // Allow touch and mouse
    if (e.cancelable) e.preventDefault();

    const inch = getInchPx();
    const rect = buttonContainer.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();

    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const clientY = (e.touches && e.touches[0]) ? e.touches[0].clientY : e.clientY;

    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // direction from pointer to button center (move away from pointer)
    let dx = btnCenterX - clientX;
    let dy = btnCenterY - clientY;
    const dist = Math.sqrt(dx*dx + dy*dy) || 1;
    dx = dx / dist;
    dy = dy / dist;

    const newCenterX = btnCenterX + dx * inch;
    const newCenterY = btnCenterY + dy * inch;

    let newLeft = newCenterX - rect.left - btnRect.width / 2;
    let newTop = newCenterY - rect.top - btnRect.height / 2;

    const maxLeft = Math.max(0, buttonContainer.clientWidth - btnNo.offsetWidth);
    const maxTop = Math.max(0, buttonContainer.clientHeight - btnNo.offsetHeight);

    newLeft = clamp(Math.round(newLeft), 0, maxLeft);
    newTop = clamp(Math.round(newTop), 0, maxTop);

    btnNo.style.left = newLeft + 'px';
    btnNo.style.top = newTop + 'px';
    btnNo.style.right = 'auto';
    btnNo.style.transform = 'none';
  }

  // proximity move
  function onContainerMove(e){
    const mouseX = e.clientX - buttonContainer.getBoundingClientRect().left;
    const mouseY = e.clientY - buttonContainer.getBoundingClientRect().top;
    const btnCenterX = btnNo.offsetLeft + btnNo.offsetWidth / 2;
    const btnCenterY = btnNo.offsetTop + btnNo.offsetHeight / 2;
    const dx = mouseX - btnCenterX;
    const dy = mouseY - btnCenterY;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if(dist < 120) moveNoRandom();
  }

  // Attach listeners
  btnNo.addEventListener('mouseenter', moveNoRandom);
  btnNo.addEventListener('click', moveOneInch);
  btnNo.addEventListener('touchstart', moveOneInch, { passive: false });
  buttonContainer.addEventListener('mousemove', onContainerMove);

  // set initial positions after layout
  requestAnimationFrame(placeInitial);

  // Modal logic
  const modal = document.getElementById('successModal');
  const modalClose = modal && modal.querySelector('.modal-close');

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

  btnYes.addEventListener('click', showModal);
  if(modalClose) modalClose.addEventListener('click', hideModal);
  if(modal) modal.addEventListener('click', function(e){ if(e.target === modal) hideModal(); });
}
