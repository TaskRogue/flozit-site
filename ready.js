/* Marks the page as loaded (<html class="ready">), after which site.css turns smooth scrolling on. Until
   then a jump to a section, from a link on another page or the address bar, is instant and lands on the
   settled layout. No cookies, no tracking. */
(function () {
  function ready() { setTimeout(function () { document.documentElement.classList.add("ready"); }, 0); }
  if (document.readyState === "complete") ready();
  else window.addEventListener("load", ready);
})();
