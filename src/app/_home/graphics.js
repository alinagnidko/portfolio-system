// Without a graphics card the browser computes every WebGL frame on the processor, and a moving
// curtain then keeps the page busy for seconds. Such a browser gets the curtains drawn once, still.

// Names of the renderers that draw on the processor.
const software = /swiftshader|llvmpipe|softpipe|software|basic render/i;

let fast;

function detect() {
  const gl = document.createElement("canvas").getContext("webgl", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  // A browser does not always report the caveat, so the name of the renderer is checked too.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !software.test(renderer);
}

export function hasFastGraphics() {
  fast ??= detect();
  // The styles switch off their own costly layers by this mark, see globals.css
  document.documentElement.toggleAttribute("data-no-gpu", !fast);
  return fast;
}
