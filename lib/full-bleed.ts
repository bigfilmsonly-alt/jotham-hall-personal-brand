// The one route that hands the whole screen to a guest: the Path room at
// /services/path (it keeps its own strip with a way back). Every other page
// shows the site's top navigation. The venture viewers that also lived here
// are gone: Visit links now open each venture's own site.
export function isFullBleed(pathname: string | null) {
  return !!pathname && /^\/services\/path\/?$/.test(pathname);
}
