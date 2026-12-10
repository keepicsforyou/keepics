(() => {
    if (new Date().getMonth() !== 11) return;

    const christmasStylesheet = document.createElement('link');
    christmasStylesheet.rel = 'stylesheet';
    christmasStylesheet.href = new URL('./christmas.css', document.currentScript.src).href;
    document.head.append(christmasStylesheet);
})();
