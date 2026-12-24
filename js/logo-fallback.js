document.addEventListener('error', (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) ||
        image.getAttribute('src') !== 'assets/images/nbkrist-logo.png') return;

    // The backup emblem has an opaque background. Inverting it hides the lettering.
    image.classList.remove('brightness-0', 'invert', 'dark:brightness-0', 'dark:invert');
    image.src = 'icons/nbkrist.jpg';
}, true);
