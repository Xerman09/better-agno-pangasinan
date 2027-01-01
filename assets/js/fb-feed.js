(function () {
  'use strict';

  const frame = document.getElementById('lgu-fb-iframe');
  if (!frame) return;

  const FB_PAGE_URL = 'https://www.facebook.com/MunicipalityOfAgnoPangasinan';
  const pluginSrc =
    'https://www.facebook.com/plugins/page.php?href=' +
    encodeURIComponent(FB_PAGE_URL) +
    '&tabs=timeline&width=500&height=420&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false';

  if (!frame.getAttribute('src')) {
    frame.setAttribute('src', pluginSrc);
  }
})();
