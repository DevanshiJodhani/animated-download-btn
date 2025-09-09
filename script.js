const downloadBtn = document.getElementById('downloadBtn');
const progressBar = document.getElementById('progressBar');
const btnText = document.getElementById('btnText');
const iconContainer = document.getElementById('icon');

downloadBtn.addEventListener('click', () => {
  if (
    downloadBtn.classList.contains('downloading') ||
    downloadBtn.classList.contains('downloaded')
  )
    return;

  downloadBtn.classList.add('downloading');
  btnText.textContent = 'Downloading...';

  const duration = 3500; // 3 seconds
  const startTime = performance.now();

  function animateProgress(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min((elapsed / duration) * 100, 100);
    progressBar.style.width = progress + '%';

    if (progress < 100) {
      requestAnimationFrame(animateProgress);
    } else {
      // Download complete
      downloadBtn.classList.remove('downloading');
      downloadBtn.classList.add('downloaded');
      btnText.textContent = 'Downloaded';

      iconContainer.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path fill="#fff" d="M9 16.2l-3.5-3.5L4 14.2l5 5 10-10-1.5-1.5z"/>
            </svg>
          `;

      progressBar.style.opacity = '0';
    }
  }

  requestAnimationFrame(animateProgress);
});
