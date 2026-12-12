/* ==========================================================================
   AsciiStream (Vanilla WebGL2 Engine — Full React Bits Pro Parity)
   Zero-dependency multi-pass optical bloom, conformal ribbon streams,
   monospace glyph atlas, interactive ignite/burst physics, and auto-quality.
   ========================================================================== */
(function () {
  const DEFAULTS = {
    colors: ['#ff1c00', '#ff0800'],
    backgroundColor: '#0a0a0a',
    shape: 'funnel',
    characters: 'ABCEGKRSXZ0235689',
    text: '',
    scramble: 0.08,
    shuffle: 0.4,
    fontFamily: '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    fontWeight: 700,
    size: 13,
    spacing: 1.2,
    angle: 0,
    originX: 0,
    originY: 0,
    spread: 1,
    curve: 1.1,
    skew: 0.12,
    streams: 6,
    rows: 3,
    lines: 1,
    speed: 3,
    variance: 0.3,
    glyphs: 1,
    pulse: 1,
    pulseSpeed: 1,
    sheen: 1,
    beam: 1,
    flare: 1,
    glow: 1,
    grain: 0.2,
    intensity: 1,
    fade: 0,
    burstEvery: 6,
    intro: true,
    interactive: true,
    ignite: 1,
    burst: 1,
    seed: 0,
    paused: false,
    quality: 1
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function parseHexOrCss(str, fallback) {
    if (!str || str === 'transparent') return null;
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(str.trim());
    if (m) {
      let h = m[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      const n = parseInt(h, 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    }
    try {
      const ctx = document.createElement('canvas').getContext('2d');
      if (!ctx) return fallback;
      ctx.fillStyle = '#000000';
      ctx.fillStyle = str;
      const resolved = ctx.fillStyle;
      if (resolved.startsWith('#')) return parseHexOrCss(resolved, fallback);
      const nums = resolved.match(/[\d.]+/g);
      if (nums && nums.length >= 3) {
        return [Number(nums[0]) / 255, Number(nums[1]) / 255, Number(nums[2]) / 255];
      }
    } catch (_) {}
    return fallback;
  }

  function luminance(c) {
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
    console.warn('AsciiStream shader error:', gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('AsciiStream link error:', gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function makeFbo(gl, w, h) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, Math.max(1, w), Math.max(1, h), 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { fbo, tex, w: Math.max(1, w), h: Math.max(1, h) };
  }

  const VS_QUAD = `#version 300 es
    in vec2 a_pos;
    out vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FS_STREAM = `#version 300 es
    precision highp float;

    uniform vec2 u_res;
    uniform float u_dpr;
    uniform float u_time;
    uniform vec3 u_color1;
    uniform vec3 u_color2;
    uniform float u_shape;      // 0.0 = fan, 1.0 = funnel
    uniform float u_charCount;
    uniform float u_msgLen;
    uniform int u_msg[64];
    uniform float u_scramble;
    uniform float u_shuffle;
    uniform float u_size;
    uniform float u_spacing;
    uniform float u_angle;      // radians
    uniform vec2 u_origin;      // -1..1
    uniform float u_spread;
    uniform float u_curve;
    uniform float u_skew;
    uniform int u_streams;
    uniform float u_rows;
    uniform float u_lines;
    uniform float u_speed;
    uniform float u_variance;
    uniform float u_glyphs;
    uniform float u_pulse;
    uniform float u_pulseSpeed;
    uniform float u_sheen;
    uniform float u_beam;
    uniform float u_flare;
    uniform float u_intensity;
    uniform float u_fade;
    uniform float u_burstEvery;
    uniform float u_intro;      // 0..1 reveal
    uniform float u_igniteAmp;
    uniform vec2 u_ignitePt;    // rotated flow-space coords
    uniform float u_igniteAge;
    uniform float u_burstLevel;
    uniform float u_seed;
    uniform sampler2D u_atlas;

    in vec2 v_uv;
    out vec4 outColor;

    float hash11(float p) {
      p = fract(p * 0.1031);
      p *= p + 33.33;
      p *= p + p;
      return fract(p);
    }

    float hash21(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    float sampleGlyph(float idx, vec2 uv) {
      if (uv.x <= 0.02 || uv.x >= 0.98 || uv.y <= 0.02 || uv.y >= 0.98) return 0.0;
      float cols = 16.0;
      float rowsA = 4.0;
      float c = mod(idx, cols);
      float r = floor(idx / cols);
      vec2 auv = vec2((c + mix(0.06, 0.94, uv.x)) / cols, (r + mix(0.06, 0.94, uv.y)) / rowsA);
      return texture(u_atlas, auv).a;
    }

    float pickChar(float colIdx, float rowId, float streamSeed) {
      if (u_msgLen > 0.5) {
        float scram = hash21(vec2(colIdx * 1.13 + streamSeed, rowId * 7.3 + 4.1));
        if (scram >= u_scramble) {
          int pos = int(mod(mod(colIdx, u_msgLen) + u_msgLen, u_msgLen));
          return float(u_msg[pos]);
        }
      }
      float shufSlot = (u_shuffle > 0.001)
        ? floor(u_time * u_shuffle + hash21(vec2(colIdx, rowId + streamSeed)) * 3.0)
        : 0.0;
      float r = hash21(vec2(colIdx + streamSeed * 17.0, rowId * 13.0 + shufSlot * 5.7));
      return floor(clamp(r * u_charCount, 0.0, u_charCount - 1.0));
    }

    void streamCurve(float ax, float signSide, float rank01, float halfH, float halfW, float seedJitter, out float yVal, out float slopeVal) {
      // Smooth pinch near origin, progressively bowing ribbons across discrete tiers
      float sNorm = clamp(ax / max(halfW, 1.0), 0.0, 2.0);
      // Outer tiers peel & bow slightly earlier than inner tiers (natural trumpet dispersion)
      float expCurve = mix(1.38, 1.72, rank01) + (u_curve - 1.1) * 0.45;
      expCurve = clamp(expCurve, 1.05, 2.8);
      float basePow = pow(sNorm, expCurve);
      float baseDeriv = (sNorm > 0.0001) ? expCurve * pow(sNorm, expCurve - 1.0) / max(halfW, 1.0) : 0.0;

      // Skew makes one side open and bow more than the other
      float skewMult = 1.0 + signSide * u_skew * 0.72;
      // Distinct tier spacing matching React Bits Pro: inner ~0.22*halfH, mid ~0.62*halfH, outer ~1.45*halfH
      float tierScale = mix(0.24, 1.55, pow(rank01, 1.48));
      float amp = halfH * tierScale * u_spread * skewMult * (1.0 + seedJitter * 0.14);

      yVal = signSide * amp * basePow;
      slopeVal = signSide * amp * baseDeriv;
    }

    void main() {
      vec2 res = u_res / u_dpr;
      vec2 px = gl_FragCoord.xy / u_dpr;

      // Pixel coordinate relative to origin
      vec2 origPx = (u_origin * 0.5 + 0.5) * res;
      // Screen y from top vs GL bottom-up: keep Y+ upward in flow coords
      vec2 d = px - vec2(origPx.x, res.y - origPx.y);

      float ca = cos(u_angle);
      float sa = sin(u_angle);
      vec2 fp = vec2(d.x * ca - d.y * sa, d.x * sa + d.y * ca);

      float halfW = max(res.x * 0.5, 220.0);
      float halfH = max(res.y * 0.5, 160.0);

      // Clip or sweep forward for "fan" shape (fp.x >= 0) vs both sides for "funnel"
      float ax = (u_shape < 0.5) ? max(fp.x, 0.0) : abs(fp.x);
      float sideMask = (u_shape < 0.5) ? smoothstep(-14.0, 22.0, fp.x) : 1.0;

      // Intro sweep from origin outward (soft feathered edge, never a hard box)
      float radialDist = length(vec2(fp.x / max(halfW, 1.0), fp.y / max(halfH, 1.0) * 0.45));
      float introSweep = smoothstep(0.0, 0.45, u_intro * 1.55 - radialDist * 0.9);

      vec3 accum = vec3(0.0);

      // Periodic auto burst wave travelling from origin along flow +x
      float period = max(u_burstEvery, 0.001);
      float cyc = (u_burstEvery > 0.01) ? mod(u_time, period) : 999.0;
      float autoBurst = (u_burstEvery > 0.01) ? exp(-cyc * 2.2) : 0.0;
      float autoPulseFront = cyc * 1.15;
      float burstWavePos = (cyc < 1.8) ? autoPulseFront : 9.0;
      float activeBurst = clamp(u_burstLevel + autoBurst * 0.9, 0.0, 2.2);

      // Warm flare color derived smoothly from color2
      vec3 cWarm = mix(u_color2, vec3(1.0, 0.92, 0.78), 0.52);
      vec3 cCore = mix(u_color1, vec3(1.0, 0.96, 0.9), 0.72);

      // -----------------------------------------------------------------------
      // 1. CENTRAL BEAM & FLARE & BEAM ASCII BAND
      // -----------------------------------------------------------------------
      if (u_beam > 0.001) {
        float yBeam = fp.y;
        float absY = abs(yBeam);
        float xRel = clamp(fp.x / halfW, -1.0, 1.0); // -1 left .. +1 right

        // Beam brightness profile: hottest across middle -> intensifying smoothly into right exit flare
        float rightEdge = smoothstep(-0.25, 1.0, xRel);
        float rightSpear = exp(-pow((1.0 - max(xRel, 0.0)) / 0.34, 2.0));
        float burstSpike = exp(-pow((xRel - (burstWavePos - 0.15)) / 0.22, 2.0)) * activeBurst;

        // Sharp laser core + medium plasma + broad glow halo
        float coreLine = exp(-(yBeam * yBeam) / (2.0 * 1.15 * 1.15));
        float midBeam  = exp(-(yBeam * yBeam) / (2.0 * 4.8 * 4.8));
        float wideGlow = exp(-(yBeam * yBeam) / (2.0 * 24.0 * 24.0));

        float beamMask = (u_shape < 0.5) ? smoothstep(-10.0, 18.0, fp.x) : 1.0;

        vec3 beamRgb = mix(u_color1, cWarm, rightEdge * 0.45);
        vec3 flareRgb = mix(u_color2, vec3(1.0, 0.95, 0.88), 0.72);

        float rightFlareEnergy = u_flare * rightSpear * (0.85 + burstSpike * 1.1);
        float beamEnergy = u_beam * introSweep * beamMask * (0.85 + 0.35 * exp(-xRel * xRel * 2.5) + rightFlareEnergy + burstSpike);

        accum += vec3(1.0, 0.97, 0.92) * coreLine * (1.25 + rightFlareEnergy * 0.9) * u_beam * introSweep * beamMask;
        accum += mix(beamRgb, flareRgb, rightSpear) * midBeam * 0.85 * beamEnergy;
        accum += mix(u_color1, u_color2, 0.4 + 0.4 * rightEdge) * wideGlow * 0.28 * beamEnergy;

        // Beam horizontal specular bloom flare near exit
        if (u_flare > 0.001 && xRel > 0.0) {
          float fCorona = exp(-(yBeam * yBeam) / (2.0 * mix(16.0, 42.0, rightSpear) * mix(16.0, 42.0, rightSpear)));
          accum += flareRgb * fCorona * pow(rightSpear, 1.35) * u_flare * (0.45 + burstSpike * 0.7) * introSweep;
        }

        // Beam ASCII rows riding cleanly along the central corridor (compact delicate band matching reference)
        if (u_glyphs > 0.001 && absY < u_size * (u_rows + 0.85)) {
          float gH = u_size * 0.88;
          float bRows = clamp(floor(u_rows * 1.45 + 0.5), 1.0, 5.0);
          float rNorm = (yBeam / (gH * 1.08)) + bRows * 0.5;
          if (rNorm >= 0.0 && rNorm < bRows) {
            float rIdx = floor(rNorm);
            float cV = 1.0 - fract(rNorm);
            float varSpd = 1.0 + (hash11(rIdx * 7.1 + u_seed + 3.0) - 0.5) * u_variance;
            float charW = gH * 0.68 * u_spacing;
            float flowX = fp.x / charW - u_time * u_speed * varSpd;
            float colIdx = floor(flowX);
            float cU = fract(flowX);

            float gIdx = pickChar(colIdx, rIdx, 11.0 + u_seed);
            float gAlpha = sampleGlyph(gIdx, vec2(cU, cV));

            // Pulse wave lighting up beam characters
            float pulseP = fract(u_time * u_pulseSpeed * 0.2 + rIdx * 0.17) * 2.6 - 1.3;
            float pulseLit = u_pulse * exp(-pow((xRel - pulseP) / 0.24, 2.0));
            float centerEnvelope = exp(-xRel * xRel * 1.35);
            float rowBandFade = smoothstep(bRows * 0.54, 0.0, abs(yBeam / (gH * 1.08)));

            vec3 gCol = mix(u_color1 * 1.12, vec3(1.0, 0.92, 0.84), clamp(pulseLit * 0.65 + rightSpear * 0.8 + burstSpike * 0.6, 0.0, 1.0));
            accum += gCol * gAlpha * u_glyphs * (0.18 + 0.42 * rowBandFade * (0.45 + centerEnvelope) + pulseLit * 0.48 + rightSpear * 0.28 + burstSpike * 0.4) * introSweep * beamMask;
          }
        }
      }

      // -----------------------------------------------------------------------
      // 2. CURVED RIBBON STREAMS (sheen + fine lines + expanding conformal glyphs)
      // -----------------------------------------------------------------------
      int pairCount = clamp(u_streams / 2, 0, 4);
      int totalStreams = clamp(u_streams, 0, 8);

      for (int s = 0; s < 8; s++) {
        if (s >= totalStreams) break;

        // Pair streams top/bottom nicely; discrete tiers give clean dark space between ribbons
        float sideSign = (mod(float(s), 2.0) < 0.5) ? 1.0 : -1.0;
        int tierIdx = s / 2;
        int maxTier = max((totalStreams + 1) / 2, 1);
        float rank01 = float(tierIdx) / max(float(maxTier - 1), 1.0);
        if (maxTier == 1) rank01 = 0.5;

        float seedJ = (u_seed > 0.001) ? (hash11(float(s) * 19.3 + u_seed * 7.7) - 0.5) * 2.0 : 0.0;
        float yOuter, slopeOuter;
        streamCurve(ax, sideSign, rank01, halfH, halfW, seedJ, yOuter, slopeOuter);

        // Tangential distance perpendicular to stream centerline curve
        float invLen = inversesqrt(1.0 + slopeOuter * slopeOuter);
        float perp = (fp.y - yOuter) * invLen * sideSign; // + outward, - inward toward beam
        float inward = -perp;

        float xNorm = clamp(fp.x / halfW, -1.0, 1.0);
        float edgeGlow = smoothstep(0.06, 0.72, abs(xNorm));
        float growScale = clamp(1.0 + edgeGlow * 0.18 * u_spread, 1.0, 1.2);
        float rowH = (u_size * 0.86) * growScale * 1.06;
        float streamRows = clamp(floor(u_rows + 0.5), 0.0, 6.0);
        // Sleek luminous ribbon thickness with smooth misty sheen falloff
        float bandSpan = max(streamRows * rowH + 26.0, 48.0);
        if (perp > 38.0 || inward > bandSpan + 44.0) continue;

        // Color warms smoothly from color1 (inner stream) -> color2 (outer stream)
        vec3 sColor = mix(u_color1, u_color2, clamp(rank01 * 0.9 + 0.1, 0.0, 1.0));

        // Travelling highlight pulse along this stream
        float pulseCoord = (u_shape < 0.5) ? (fp.x / halfW) : (abs(fp.x) / halfW);
        float pOffset = hash11(float(s) * 13.7 + u_seed + 1.2);
        float pulsePos = fract(u_time * 0.18 * u_pulseSpeed * (0.8 + 0.4 * rank01) + pOffset) * 1.45 - 0.2;
        float pulseWave = u_pulse * exp(-pow((pulseCoord - pulsePos) / 0.18, 2.0));

        // Cursor ignite wave along crossed stream
        float igBoost = 0.0;
        if (u_igniteAmp > 0.005) {
          float iy, islp;
          streamCurve(abs(u_ignitePt.x), sideSign, rank01, halfH, halfW, seedJ, iy, islp);
          float iDistY = abs(u_ignitePt.y - iy);
          if (iDistY < 48.0) {
            float hit = 1.0 - smoothstep(0.0, 48.0, iDistY);
            float runFront = abs(u_ignitePt.x) + u_igniteAge * 520.0;
            float dxIgn = (abs(fp.x) - abs(u_ignitePt.x));
            float waveMask = (dxIgn >= -24.0) ? exp(-pow((abs(fp.x) - runFront) / 140.0, 2.0)) + 0.45 * exp(-abs(fp.x - u_ignitePt.x) / 90.0) : 0.0;
            igBoost = u_igniteAmp * hit * waveMask * exp(-u_igniteAge * 1.35);
          }
        }

        // 2a. Sharp Optical Laser Filament & Fine Parallel Sub-lines
        float ridgeCore = exp(-(perp * perp) / (2.0 * 1.15 * 1.15));
        float ridgeHalo = exp(-(perp * perp) / (2.0 * 8.0 * 8.0));
        float pinchFade = smoothstep(0.04, 0.28, abs(xNorm));
        float streamEnergy = (0.5 + 0.4 * edgeGlow + pulseWave * 1.05 + igBoost * 1.4 + activeBurst * 0.35) * introSweep * sideMask;

        accum += mix(sColor, vec3(1.0, 0.94, 0.9), clamp(0.45 + pulseWave * 0.45 + igBoost * 0.5, 0.0, 1.0)) * ridgeCore * (0.85 + pulseWave * 0.75 + igBoost) * streamEnergy * mix(0.35, 1.0, u_lines);
        accum += sColor * ridgeHalo * 0.26 * streamEnergy;

        // Subtle secondary harmonic hairlines trailing inside the ribbon
        if (u_lines > 0.01 && inward > 2.0 && inward < bandSpan) {
          float fracAcross = inward / bandSpan;
          float finePattern = pow(max(0.0, cos(fracAcross * 3.14159265 * 4.5)), 16.0);
          float innerFil = finePattern * exp(-fracAcross * 1.7) * u_lines * pinchFade;
          accum += sColor * innerFil * 0.22 * streamEnergy;
        }

        // 2b. Soft Luminous Sheet Wash inside the ribbon skirt (sheen)
        if (u_sheen > 0.01 && inward > -8.0 && inward < bandSpan + 12.0) {
          float fracW = clamp(inward / (bandSpan + 12.0), 0.0, 1.0);
          float sheetEnv = smoothstep(-8.0, 4.0, inward) * exp(-fracW * 2.0) * (1.0 - fracW * fracW);
          float sheetGlow = sheetEnv * u_sheen * (0.16 + pulseWave * 0.22 + igBoost * 0.28) * introSweep * sideMask;
          accum += mix(u_color1, sColor, 0.55) * sheetGlow;
        }

        // 2c. Delicate Monospace ASCII Rows whispering along each luminous ribbon
        if (u_glyphs > 0.001 && streamRows > 0.5 && inward >= 2.0) {
          float rowLocal = (inward - 2.0) / rowH;

          if (rowLocal < streamRows && inward < bandSpan) {
            float rIdx = floor(rowLocal);
            float cellV = (sideSign > 0.0) ? fract(rowLocal) : (1.0 - fract(rowLocal));

            float arcPx = fp.x * sqrt(1.0 + slopeOuter * slopeOuter * 0.55);
            float varSpd = 1.0 + (hash21(vec2(float(s), rIdx + 3.0 + u_seed)) - 0.5) * u_variance;
            float charW = (u_size * 0.86) * growScale * 0.68 * u_spacing;
            float flow = arcPx / charW - u_time * u_speed * varSpd;
            float colIdx = floor(flow);
            float cellU = fract(flow);

            float gIdx = pickChar(colIdx, rIdx, float(s) * 23.0 + u_seed);
            float gMask = sampleGlyph(gIdx, vec2(cellU, cellV));

            float rowFade = 1.0 - (rIdx / max(streamRows, 1.0)) * 0.5;
            float gLit = 0.08 + pulseWave * 0.58 + igBoost * 0.85 + ridgeHalo * 0.14 + activeBurst * 0.18;
            vec3 gCol = mix(sColor * 1.12, vec3(1.0, 0.92, 0.86), clamp(pulseWave * 0.68 + igBoost * 0.7, 0.0, 1.0));
            accum += gCol * gMask * gLit * rowFade * u_glyphs * pinchFade * introSweep * sideMask;
          }
        }
      }

      // -----------------------------------------------------------------------
      // 3. EDGE FADE & OVERALL INTENSITY
      // -----------------------------------------------------------------------
      if (u_fade > 0.001) {
        vec2 uvEdge = min(v_uv, 1.0 - v_uv);
        float edgeDist = min(uvEdge.x, uvEdge.y);
        float fMask = smoothstep(0.0, mix(0.01, 0.28, u_fade), edgeDist);
        accum *= fMask;
      }

      accum *= u_intensity;
      outColor = vec4(accum, 1.0);
    }
  `;

  const FS_BLUR = `#version 300 es
    precision highp float;
    uniform sampler2D u_tex;
    uniform vec2 u_dir; // (1/w, 0) or (0, 1/h)
    in vec2 v_uv;
    out vec4 outColor;

    void main() {
      vec3 sum = texture(u_tex, v_uv).rgb * 0.227027;
      sum += texture(u_tex, v_uv + u_dir * 1.384615).rgb * 0.316216;
      sum += texture(u_tex, v_uv - u_dir * 1.384615).rgb * 0.316216;
      sum += texture(u_tex, v_uv + u_dir * 3.230769).rgb * 0.070270;
      sum += texture(u_tex, v_uv - u_dir * 3.230769).rgb * 0.070270;
      outColor = vec4(sum, 1.0);
    }
  `;

  const FS_COMPOSITE = `#version 300 es
    precision highp float;
    uniform sampler2D u_scene;
    uniform sampler2D u_bloom;
    uniform float u_glow;
    uniform float u_grain;
    uniform float u_time;
    uniform vec3 u_bg;
    uniform float u_isLight;
    uniform float u_bgTransparent;

    in vec2 v_uv;
    out vec4 outColor;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    vec3 acesFilmic(vec3 x) {
      float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    void main() {
      vec3 crisp = texture(u_scene, v_uv).rgb;
      vec3 halo = texture(u_bloom, v_uv).rgb;

      if (u_isLight > 0.5) {
        // Light mode: draw lines & characters as ink over soft washes of colour
        vec3 comb = crisp + halo * u_glow * 0.55;
        float strength = clamp(max(comb.r, max(comb.g, comb.b)) * 0.88, 0.0, 0.94);
        vec3 inkTint = comb / max(strength, 0.001) * 0.55;
        vec3 col = mix(u_bg, inkTint * 0.45, strength);
        float n = (hash21(gl_FragCoord.xy + fract(u_time) * 97.0) - 0.5) * 0.08 * u_grain * strength;
        outColor = vec4(clamp(col - n, 0.0, 1.0), 1.0);
        return;
      }

      vec3 hdr = crisp + halo * (0.72 * u_glow);
      vec3 mapped = acesFilmic(hdr * 1.12);
      float lit = max(mapped.r, max(mapped.g, mapped.b));

      // Film grain strictly proportional to lit regions (void background stays crisp & clean)
      float n = (hash21(gl_FragCoord.xy + fract(u_time) * 97.0) - 0.5) * 0.14 * u_grain * smoothstep(0.015, 0.28, lit);
      vec3 litFinal = clamp(mapped + n, 0.0, 1.0);

      if (u_bgTransparent > 0.5) {
        float a = clamp(lit * 1.18, 0.0, 1.0);
        outColor = vec4(litFinal, a);
      } else {
        outColor = vec4(clamp(u_bg + litFinal * (1.0 - 0.12 * length(u_bg)), 0.0, 1.0), 1.0);
      }
    }
  `;

  window.createAsciiStream = function createAsciiStream(canvas, initialProps) {
    if (!canvas) return null;
    const props = Object.assign({}, DEFAULTS, initialProps || {});

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance'
    });

    if (!gl) {
      const cx = canvas.getContext('2d');
      const paint2d = () => {
        if (!cx) return;
        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        canvas.width = w;
        canvas.height = h;
        const g = cx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.6);
        g.addColorStop(0, 'rgba(255, 28, 0, 0.22)');
        g.addColorStop(0.55, 'rgba(255, 8, 0, 0.05)');
        g.addColorStop(1, 'rgba(10, 10, 10, 1)');
        cx.fillStyle = props.backgroundColor === 'transparent' ? 'rgba(0,0,0,0)' : props.backgroundColor;
        cx.fillRect(0, 0, w, h);
        cx.fillStyle = g;
        cx.fillRect(0, 0, w, h);
      };
      paint2d();
      addEventListener('resize', paint2d);
      return { burst() {}, update(next) { Object.assign(props, next); paint2d(); }, destroy() {} };
    }

    const progStream = createProgram(gl, VS_QUAD, FS_STREAM);
    const progBlur = createProgram(gl, VS_QUAD, FS_BLUR);
    const progComp = createProgram(gl, VS_QUAD, FS_COMPOSITE);
    if (!progStream || !progBlur || !progComp) return null;

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    // Uniform locations cache
    const uS = {};
    [
      'u_res', 'u_dpr', 'u_time', 'u_color1', 'u_color2', 'u_shape',
      'u_charCount', 'u_msgLen', 'u_msg', 'u_scramble', 'u_shuffle',
      'u_size', 'u_spacing', 'u_angle', 'u_origin', 'u_spread', 'u_curve',
      'u_skew', 'u_streams', 'u_rows', 'u_lines', 'u_speed', 'u_variance',
      'u_glyphs', 'u_pulse', 'u_pulseSpeed', 'u_sheen', 'u_beam', 'u_flare',
      'u_intensity', 'u_fade', 'u_burstEvery', 'u_intro', 'u_igniteAmp',
      'u_ignitePt', 'u_igniteAge', 'u_burstLevel', 'u_seed', 'u_atlas'
    ].forEach(n => { uS[n] = gl.getUniformLocation(progStream, n); });

    const uB = {
      u_tex: gl.getUniformLocation(progBlur, 'u_tex'),
      u_dir: gl.getUniformLocation(progBlur, 'u_dir')
    };

    const uC = {};
    ['u_scene', 'u_bloom', 'u_glow', 'u_grain', 'u_time', 'u_bg', 'u_isLight', 'u_bgTransparent']
      .forEach(n => { uC[n] = gl.getUniformLocation(progComp, n); });

    // Monospace 16x4 (64-glyph) atlas texture
    const atlasCanvas = document.createElement('canvas');
    const CELL = 48;
    atlasCanvas.width = 16 * CELL;
    atlasCanvas.height = 4 * CELL;
    const atlasTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const msgIndices = new Int32Array(64);
    let uniqueChars = '';

    function rebuildAtlas() {
      const baseChars = (props.characters || DEFAULTS.characters).slice(0, 64);
      const textStr = (props.text || '').slice(0, 64);
      const seen = new Map();
      const order = [];
      for (const ch of (baseChars + textStr)) {
        if (!seen.has(ch) && order.length < 64) {
          seen.set(ch, order.length);
          order.push(ch);
        }
      }
      if (!order.length) {
        order.push('X');
        seen.set('X', 0);
      }
      uniqueChars = order.join('');
      msgIndices.fill(0);
      for (let i = 0; i < textStr.length && i < 64; i++) {
        msgIndices[i] = seen.get(textStr[i]) ?? 0;
      }

      const ox = atlasCanvas.getContext('2d');
      ox.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
      const font = props.fontFamily || DEFAULTS.fontFamily;
      const weight = props.fontWeight ?? DEFAULTS.fontWeight;
      ox.font = `${weight} 34px ${font}`;
      ox.textAlign = 'center';
      ox.textBaseline = 'middle';
      ox.fillStyle = '#ffffff';

      for (let i = 0; i < order.length; i++) {
        const col = i % 16;
        const row = Math.floor(i / 16);
        ox.fillText(order[i], col * CELL + CELL * 0.5, row * CELL + CELL * 0.52);
      }

      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
      gl.generateMipmap(gl.TEXTURE_2D);
    }

    rebuildAtlas();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (alive) rebuildAtlas(); });
    }

    let fboScene = null;
    let fboBlurA = null;
    let fboBlurB = null;
    let viewW = 1;
    let viewH = 1;
    let curDpr = 1;
    let autoQuality = clamp(Number(props.quality) || 1, 0.25, 1);

    function allocFbos() {
      [fboScene, fboBlurA, fboBlurB].forEach(f => {
        if (!f) return;
        gl.deleteFramebuffer(f.fbo);
        gl.deleteTexture(f.tex);
      });
      const bw = Math.max(64, Math.floor(canvas.width * 0.28));
      const bh = Math.max(64, Math.floor(canvas.height * 0.28));
      fboScene = makeFbo(gl, canvas.width, canvas.height);
      fboBlurA = makeFbo(gl, bw, bh);
      fboBlurB = makeFbo(gl, bw, bh);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      viewW = Math.max(1, Math.round(rect.width || window.innerWidth));
      viewH = Math.max(1, Math.round(rect.height || window.innerHeight));
      const baseDpr = Math.min(window.devicePixelRatio || 1, 1.25);
      curDpr = baseDpr * autoQuality;
      const cw = Math.max(2, Math.floor(viewW * curDpr));
      const ch = Math.max(2, Math.floor(viewH * curDpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
        allocFbos();
      }
    }

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alive = true;
    let rafId = 0;
    let startMs = performance.now();
    let lastMs = startMs;
    let elapsed = 0;
    let slowFrames = 0;
    let burstLevel = 0;
    let igniteAmp = 0;
    let igniteAge = 10;
    let ignitePt = [0, 0];

    function toFlowSpace(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const pxX = clientX - rect.left;
      const pxY = rect.height - (clientY - rect.top);
      const origX = (props.originX * 0.5 + 0.5) * viewW;
      const origY = (1 - (props.originY * 0.5 + 0.5)) * viewH;
      const dx = pxX - origX;
      const dy = pxY - origY;
      const rad = effectiveAngleRad();
      const c = Math.cos(rad);
      const s = Math.sin(rad);
      return [dx * c - dy * s, dx * s + dy * c];
    }

    function effectiveAngleRad() {
      let deg = Number(props.angle) || 0;
      // Tall containers turn the stream toward vertical flow naturally
      const aspect = viewW / Math.max(1, viewH);
      if (aspect < 0.85) {
        const tallMix = clamp((0.85 - aspect) / 0.35, 0, 1);
        deg = deg + (90 - deg) * tallMix * 0.72;
      }
      return (deg * Math.PI) / 180;
    }

    function fireBurst(strength) {
      if (props.burst <= 0) return;
      const s = strength === undefined ? 1 : Number(strength);
      burstLevel = clamp(burstLevel + s * props.burst, 0, 2.2);
    }

    function onPointerMove(e) {
      if (!props.interactive || props.ignite <= 0 || reduceMotion) return;
      ignitePt = toFlowSpace(e.clientX, e.clientY);
      igniteAmp = Math.max(igniteAmp, props.ignite);
      igniteAge = 0;
    }

    function onPointerDown() {
      if (!props.interactive || reduceMotion) return;
      fireBurst(1);
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('resize', resize);

    function render(now) {
      if (!alive) return;
      const tNow = now || performance.now();
      const rawDt = Math.max(0, (tNow - lastMs) / 1000);
      const dt = Math.min(rawDt, 0.05);
      lastMs = tNow;

      // Adaptive resolution downgrade if frames run sluggishly
      if (!reduceMotion && !props.paused && dt > 0.024) {
        slowFrames++;
        if (slowFrames > 8 && autoQuality > 0.5) {
          autoQuality = Math.max(0.5, autoQuality - 0.15);
          slowFrames = 0;
          resize();
        }
      } else {
        slowFrames = Math.max(0, slowFrames - 1);
      }

      const freeze = props.paused || reduceMotion;
      if (!freeze) {
        // Track wall-clock delta (capped at 0.25s so intro finishes cleanly even on software WebGL)
        elapsed += Math.min(rawDt, 0.25);
      } else if (elapsed === 0) {
        elapsed = 2.4; // Pleasant settled frame
      }

      const fxDt = Math.min(dt, 0.1);
      burstLevel = Math.max(0, burstLevel - fxDt * 1.35);
      igniteAge += fxDt;
      igniteAmp = Math.max(0, igniteAmp - fxDt * 0.85);

      const c1 = parseHexOrCss(props.colors[0], [1, 0.11, 0]);
      const c2 = parseHexOrCss(props.colors[1], [1, 0.03, 0]);
      const bgTransparent = props.backgroundColor === 'transparent';
      const bgCol = bgTransparent ? [0, 0, 0] : (parseHexOrCss(props.backgroundColor, [0.039, 0.039, 0.039]) || [0.039, 0.039, 0.039]);
      const isLight = !bgTransparent && luminance(bgCol) > 0.48 ? 1.0 : 0.0;
      const introProg = (!props.intro || freeze) ? 1.0 : clamp(elapsed / 1.15, 0, 1);

      gl.bindVertexArray(vao);

      // PASS 1: Render streams & ASCII glyphs into fboScene
      gl.bindFramebuffer(gl.FRAMEBUFFER, fboScene.fbo);
      gl.viewport(0, 0, fboScene.w, fboScene.h);
      gl.useProgram(progStream);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);

      gl.uniform2f(uS.u_res, canvas.width, canvas.height);
      gl.uniform1f(uS.u_dpr, curDpr);
      gl.uniform1f(uS.u_time, elapsed);
      gl.uniform3fv(uS.u_color1, c1);
      gl.uniform3fv(uS.u_color2, c2);
      gl.uniform1f(uS.u_shape, props.shape === 'fan' ? 0.0 : 1.0);
      gl.uniform1f(uS.u_charCount, Math.max(1, uniqueChars.length));
      gl.uniform1f(uS.u_msgLen, (props.text || '').length);
      gl.uniform1iv(uS.u_msg, msgIndices);
      gl.uniform1f(uS.u_scramble, clamp(props.scramble, 0, 1));
      gl.uniform1f(uS.u_shuffle, Math.max(0, props.shuffle));
      gl.uniform1f(uS.u_size, Math.max(8, props.size));
      gl.uniform1f(uS.u_spacing, Math.max(0.6, props.spacing));
      gl.uniform1f(uS.u_angle, effectiveAngleRad());
      gl.uniform2f(uS.u_origin, clamp(props.originX, -1, 1), clamp(props.originY, -1, 1));
      gl.uniform1f(uS.u_spread, Math.max(0, props.spread));
      gl.uniform1f(uS.u_curve, Math.max(0, props.curve));
      gl.uniform1f(uS.u_skew, clamp(props.skew, -1, 1));
      gl.uniform1i(uS.u_streams, clamp(Math.round(props.streams), 0, 8));
      gl.uniform1f(uS.u_rows, clamp(props.rows, 0, 6));
      gl.uniform1f(uS.u_lines, clamp(props.lines, 0, 1));
      gl.uniform1f(uS.u_speed, props.speed);
      gl.uniform1f(uS.u_variance, clamp(props.variance, 0, 1));
      gl.uniform1f(uS.u_glyphs, Math.max(0, props.glyphs));
      gl.uniform1f(uS.u_pulse, Math.max(0, props.pulse));
      gl.uniform1f(uS.u_pulseSpeed, props.pulseSpeed);
      gl.uniform1f(uS.u_sheen, Math.max(0, props.sheen));
      gl.uniform1f(uS.u_beam, Math.max(0, props.beam));
      gl.uniform1f(uS.u_flare, Math.max(0, props.flare));
      gl.uniform1f(uS.u_intensity, Math.max(0, props.intensity));
      gl.uniform1f(uS.u_fade, clamp(props.fade, 0, 1));
      gl.uniform1f(uS.u_burstEvery, Math.max(0, props.burstEvery));
      gl.uniform1f(uS.u_intro, introProg);
      gl.uniform1f(uS.u_igniteAmp, igniteAmp);
      gl.uniform2f(uS.u_ignitePt, ignitePt[0], ignitePt[1]);
      gl.uniform1f(uS.u_igniteAge, igniteAge);
      gl.uniform1f(uS.u_burstLevel, burstLevel);
      gl.uniform1f(uS.u_seed, Number(props.seed) || 0);
      gl.uniform1i(uS.u_atlas, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // PASS 2: Horizontal bloom blur into fboBlurA
      if (props.glow > 0.01) {
        gl.useProgram(progBlur);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fboBlurA.fbo);
        gl.viewport(0, 0, fboBlurA.w, fboBlurA.h);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fboScene.tex);
        gl.uniform1i(uB.u_tex, 0);
        gl.uniform2f(uB.u_dir, 1.35 / fboBlurA.w, 0.0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        // PASS 3: Vertical bloom blur into fboBlurB
        gl.bindFramebuffer(gl.FRAMEBUFFER, fboBlurB.fbo);
        gl.viewport(0, 0, fboBlurB.w, fboBlurB.h);
        gl.bindTexture(gl.TEXTURE_2D, fboBlurA.tex);
        gl.uniform2f(uB.u_dir, 0.0, 1.35 / fboBlurB.h);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      // PASS 4: Composite to screen with ACES rolloff & grain
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(progComp);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboScene.tex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, props.glow > 0.01 ? fboBlurB.tex : fboScene.tex);
      gl.uniform1i(uC.u_scene, 0);
      gl.uniform1i(uC.u_bloom, 1);
      gl.uniform1f(uC.u_glow, Math.max(0, props.glow));
      gl.uniform1f(uC.u_grain, clamp(props.grain, 0, 1));
      gl.uniform1f(uC.u_time, elapsed);
      gl.uniform3fv(uC.u_bg, bgCol);
      gl.uniform1f(uC.u_isLight, isLight);
      gl.uniform1f(uC.u_bgTransparent, bgTransparent ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.bindVertexArray(null);

      if (!freeze && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    }

    function onVisibility() {
      if (!document.hidden && alive && !props.paused && !reduceMotion) {
        lastMs = performance.now();
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(render);
      }
    }
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    rafId = requestAnimationFrame(render);

    return {
      burst: fireBurst,
      update(next) {
        if (!next) return;
        const needsAtlas = next.characters !== undefined || next.text !== undefined || next.fontFamily !== undefined || next.fontWeight !== undefined;
        if (next.resetIntro) elapsed = 0;
        Object.assign(props, next);
        if (next.quality !== undefined) {
          autoQuality = clamp(Number(props.quality) || 1, 0.25, 1);
          resize();
        }
        if (needsAtlas) rebuildAtlas();
        cancelAnimationFrame(rafId);
        if (props.paused || reduceMotion) {
          render(performance.now());
        } else if (alive && !document.hidden) {
          lastMs = performance.now();
          rafId = requestAnimationFrame(render);
        }
      },
      destroy() {
        alive = false;
        cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVisibility);
        [fboScene, fboBlurA, fboBlurB].forEach(f => {
          if (!f) return;
          gl.deleteFramebuffer(f.fbo);
          gl.deleteTexture(f.tex);
        });
        gl.deleteTexture(atlasTex);
        gl.deleteBuffer(quadBuf);
        gl.deleteVertexArray(vao);
        gl.deleteProgram(progStream);
        gl.deleteProgram(progBlur);
        gl.deleteProgram(progComp);
      }
    };
  };
})();
