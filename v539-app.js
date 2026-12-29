---
permalink: /js/app-v535.js
---
{% capture old %}{% include_relative js/app.js %}{% endcapture %}{% capture r1o %}  if (section === 'sing-it-back' || (section === 'tools' && parts[1] === 'sing-it-back')) {
    return { name: 'singItBack', tab: 'sing' };
  }
{% endcapture %}{% capture r1n %}  if (section === 'sing-it-back' || (section === 'tools' && parts[1] === 'sing-it-back')) {
    return { name: 'singItBack', tab: 'sing' };
  }
  if (section === 'find-your-range' || (section === 'tools' && parts[1] === 'find-your-range')) {
    return { name: 'findYourRange', tab: 'sing' };
  }
  if (section === 'breathe-for-singing' || (section === 'tools' && parts[1] === 'breathe-for-singing')) {
    return { name: 'breatheForSinging', tab: 'sing' };
  }
  if (section === 'vocal-sirens' || (section === 'tools' && parts[1] === 'vocal-sirens')) {
    return { name: 'vocalSirens', tab: 'sing' };
  }
{% endcapture %}{% capture r2o %}  } else if (route.name === 'singItBack') {
    const [{ renderSingItBack }] = await loadRoute('./views/sing-it-back.js');
    if (stale()) return;
    assignedCleanup = renderSingItBack(view);
    title = 'Sing it back';
  } else if (route.name === 'tools') {
{% endcapture %}{% capture r2n %}  } else if (route.name === 'singItBack') {
    const [{ renderSingItBack }] = await loadRoute('./views/sing-it-back.js');
    if (stale()) return;
    assignedCleanup = renderSingItBack(view);
    title = 'Sing it back';
  } else if (route.name === 'findYourRange') {
    const [{ renderFindYourRange }] = await loadRoute('./views/find-your-range.js');
    if (stale()) return;
    assignedCleanup = renderFindYourRange(view);
    title = 'Find your range';
  } else if (route.name === 'breatheForSinging') {
    const [{ renderBreatheForSinging }] = await loadRoute('./views/breathe-for-singing.js');
    if (stale()) return;
    assignedCleanup = renderBreatheForSinging(view);
    title = 'Breathe for singing';
  } else if (route.name === 'vocalSirens') {
    const [{ renderVocalSirens }] = await loadRoute('./views/vocal-sirens.js');
    if (stale()) return;
    assignedCleanup = renderVocalSirens(view);
    title = 'Vocal sirens';
  } else if (route.name === 'tools') {
{% endcapture %}{% capture r3o %}    const { mountSingItBackLink } = await import('./sing-it-back.js');
    if (stale()) return;
    assignedCleanup = renderSing(view);
    mountSingItBackLink(view);
    title = 'Sing';{% endcapture %}{% capture r3n %}    const { mountSingItBackLink } = await import('./sing-it-back.js');
    const { mountFindYourRangeLink } = await import('./find-your-range.js');
    const { mountBreatheForSingingLink } = await import('./breathe-for-singing.js');
    const { mountVocalSirensLink } = await import('./vocal-sirens.js');
    if (stale()) return;
    assignedCleanup = renderSing(view);
    mountSingItBackLink(view);
    mountFindYourRangeLink(view);
    mountBreatheForSingingLink(view);
    mountVocalSirensLink(view);
    title = 'Sing';{% endcapture %}{{ old | replace: r1o, r1n | replace: r2o, r2n | replace: r3o, r3n }}