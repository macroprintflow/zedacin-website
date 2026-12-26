// A page further inside the preview was reloaded or opened directly: the sample world starts fresh, so begin at the first page.
if (/^\/preview\//.test(location.pathname)) location.replace("/preview/");
