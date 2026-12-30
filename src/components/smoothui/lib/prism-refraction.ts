export const PRISM_REFRACTION = `
struct PrismPane {
  float strength;
  float shift;
  float dispersion;
  float vignette;
};

vec4 prismRefraction(vec2 uv, float time, float mixAmt, PrismPane pane) {
  vec2 d = (uv - 0.5) * 0.015 * pane.strength;
  float wave = sin(uv.y * 14.0 + time * 1.4) * 0.004 * pane.dispersion;
  vec2 off = d + vec2(wave, 0.0);
  float r = sampleScene(clamp(uv + off * mixAmt, 0.0, 1.0)).r;
  float g = sampleScene(clamp(uv, 0.0, 1.0)).g;
  float b = sampleScene(clamp(uv - off * mixAmt, 0.0, 1.0)).b;
  float a = sampleScene(clamp(uv, 0.0, 1.0)).a;
  return vec4(r, g, b, a);
}
`;
