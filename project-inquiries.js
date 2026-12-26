// Reuse the selected case study's inquiry link while that case is on screen.
(() => {
  const links = document.querySelectorAll('header a[href="contact.html"], .invite a[href="contact.html"]');
  let observer;
  function selectCase() {
    observer?.disconnect();
    observer = null;
    const article = document.getElementById(location.hash.slice(1));
    const inquiry = article?.matches('.cases article') && article.querySelector('a[href^="contact.html?topic="]');
    function update(visible) {
      const href = visible && inquiry ? inquiry.getAttribute('href') : 'contact.html';
      for (const link of links) link.setAttribute('href',href);
    }
    update(true);
    if (inquiry && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries,current) => {
        if (current === observer) update(entries.at(-1).isIntersecting);
      },{rootMargin:'-80px 0px 0px'});
      observer.observe(article);
    }
  }
  selectCase();
  window.addEventListener('hashchange',selectCase);
})();
