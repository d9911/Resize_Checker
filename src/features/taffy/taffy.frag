precision highp float;

uniform vec2 u_size;
uniform float u_time;
uniform float u_share;
uniform vec3 u_candy;
uniform vec3 u_deep;
uniform float u_dark;

float hash(float n) {
  return fract(sin(n * 91.7) * 4375.5);
}

void main() {
  vec2 p = gl_FragCoord.xy / u_size.y;
  float middle = u_size.x / u_size.y * 0.5;
  // Pulling lengthens the waves: a short gum is wrinkled, a long one is almost straight.
  float x = (p.x - middle) * mix(5.5, 0.9, smoothstep(0.15, 0.95, u_share));
  float t = u_time;

  float y = p.y + 0.075 * sin(x * 1.1 + t * 0.22) + 0.03 * sin(x * 2.7 - t * 0.17 + p.y * 5.0);
  float f = y * 6.5 + 0.7 * sin(x * 0.6 + y * 3.0 - t * 0.11);
  float id = floor(f);
  float l = fract(f);
  float height = sqrt(max(0.0, 1.0 - pow(2.0 * l - 1.0, 2.0)));
  float tone = hash(id);

  vec3 light = mix(u_candy, vec3(1.0), 0.12 + 0.38 * tone);
  light = mix(light, u_deep, (1.0 - height) * 0.16);
  light = mix(light, vec3(1.0), smoothstep(0.12, 0.0, abs(l - 0.74)) * (0.35 + 0.35 * sin(x * 1.3 + id * 2.1 + t * 0.2)));

  vec3 dark = mix(u_deep, u_candy, 0.05 + 0.13 * tone);
  dark = mix(dark, u_deep * 0.55, (1.0 - height) * 0.75);
  dark = mix(dark, u_candy, smoothstep(0.1, 0.0, abs(l - 0.76)) * (0.07 + 0.07 * sin(x * 1.3 + id * 2.1 + t * 0.2)));

  // The lower edge sags in drops.
  float sag = 0.11 + 0.035 * sin(p.x * 5.0 + 0.6) + 0.045 * sin(p.x * 11.0 + sin(p.x * 3.0) * 2.0 + t * 0.12);
  float edge = smoothstep(0.0, 2.5 / u_size.y, p.y - sag);
  vec3 color = mix(light, dark, u_dark);
  float lip = smoothstep(0.035, 0.0, p.y - sag);
  color = mix(color, mix(u_deep, u_deep * 0.4, u_dark), lip * 0.14);
  gl_FragColor = vec4(color * edge, edge);
}
