(() => {
  const host=document.querySelector('#scene');
  const help=document.querySelector('#scene-help');
  window.leafViewerFallback=error=>{
    console.error('The 3D viewer could not start:',error);
    host.dataset.mode='preview';
    const img=document.createElement('img');img.className='scene-preview';img.src='/projects/leaf-in-reach/markers-armbase-20261215.jpg';img.alt='Go2 and RX150 in the lab';
    const retry=document.createElement('button');retry.className='scene-retry';retry.textContent='Retry 3D viewer';retry.onclick=()=>location.reload();
    host.replaceChildren(img,retry);help.textContent='Preview only. Retry to load 3D.';
    document.querySelectorAll('[data-focus],#markers').forEach(el=>el.disabled=true);
  };
  window.leafViewerInteractive=()=>{
    host.dataset.mode='interactive';help.textContent='Drag to orbit · Scroll to zoom · Right-drag to pan';
    document.querySelectorAll('[data-focus],#markers').forEach(el=>el.disabled=false);
  };
})();
