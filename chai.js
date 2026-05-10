const ChaiCSS = (() => {
  const colors = {
    white: "#ffffff",
    black: "#000000",
    transparent: "transparent",
    gray: {
      50: "#f9fafb",
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      400: "#9ca3af",
      500: "#6b7280",
      600: "#4b5563",
      700: "#374151",
      800: "#1f2937",
      900: "#111827",
    },
    slate: {
      50: "#f8fafc",
      100: "#f1f5f9",
      200: "#e2e8f0",
      300: "#cbd5e1",
      400: "#94a3b8",
      500: "#64748b",
      600: "#475569",
      700: "#334155",
      800: "#1e293b",
      900: "#0f172a",
    },
    red: {
      50: "#fef2f2",
      100: "#fee2e2",
      200: "#fecaca",
      300: "#fca5a5",
      400: "#f87171",
      500: "#ef4444",
      600: "#dc2626",
      700: "#b91c1c",
      800: "#991b1b",
      900: "#7f1d1d",
    },
    orange: {
      50: "#fff7ed",
      100: "#ffedd5",
      200: "#fed7aa",
      300: "#fdba74",
      400: "#fb923c",
      500: "#f97316",
      600: "#ea580c",
      700: "#c2410c",
      800: "#9a3412",
      900: "#7c2d12",
    },
    amber: {
      50: "#fffbeb",
      100: "#fef3c7",
      200: "#fde68a",
      300: "#fcd34d",
      400: "#fbbf24",
      500: "#f59e0b",
      600: "#d97706",
      700: "#b45309",
      800: "#92400e",
      900: "#78350f",
    },
    yellow: {
      50: "#fefce8",
      100: "#fef9c3",
      200: "#fef08a",
      300: "#fde047",
      400: "#facc15",
      500: "#eab308",
      600: "#ca8a04",
      700: "#a16207",
      800: "#854d0e",
      900: "#713f12",
    },
    lime: {
      50: "#f7fee7",
      100: "#ecfccb",
      200: "#d9f99d",
      300: "#bef264",
      400: "#a3e635",
      500: "#84cc16",
      600: "#65a30d",
      700: "#4d7c0f",
      800: "#3f6212",
      900: "#365314",
    },
    green: {
      50: "#f0fdf4",
      100: "#dcfce7",
      200: "#bbf7d0",
      300: "#86efac",
      400: "#4ade80",
      500: "#22c55e",
      600: "#16a34a",
      700: "#15803d",
      800: "#166534",
      900: "#14532d",
    },
    emerald: {
      50: "#ecfdf5",
      100: "#d1fae5",
      200: "#a7f3d0",
      300: "#6ee7b7",
      400: "#34d399",
      500: "#10b981",
      600: "#059669",
      700: "#047857",
      800: "#065f46",
      900: "#064e3b",
    },
    teal: {
      50: "#f0fdfa",
      100: "#ccfbf1",
      200: "#99f6e4",
      300: "#5eead4",
      400: "#2dd4bf",
      500: "#14b8a6",
      600: "#0d9488",
      700: "#0f766e",
      800: "#115e59",
      900: "#134e4a",
    },
    cyan: {
      50: "#ecfeff",
      100: "#cffafe",
      200: "#a5f3fc",
      300: "#67e8f9",
      400: "#22d3ee",
      500: "#06b6d4",
      600: "#0891b2",
      700: "#0e7490",
      800: "#155e75",
      900: "#164e63",
    },
    blue: {
      50: "#eff6ff",
      100: "#dbeafe",
      200: "#bfdbfe",
      300: "#93c5fd",
      400: "#60a5fa",
      500: "#3b82f6",
      600: "#2563eb",
      700: "#1d4ed8",
      800: "#1e40af",
      900: "#1e3a8a",
    },
    indigo: {
      50: "#eef2ff",
      100: "#e0e7ff",
      200: "#c7d2fe",
      300: "#a5b4fc",
      400: "#818cf8",
      500: "#6366f1",
      600: "#4f46e5",
      700: "#4338ca",
      800: "#3730a3",
      900: "#312e81",
    },
    violet: {
      50: "#f5f3ff",
      100: "#ede9fe",
      200: "#ddd6fe",
      300: "#c4b5fd",
      400: "#a78bfa",
      500: "#8b5cf6",
      600: "#7c3aed",
      700: "#6d28d9",
      800: "#5b21b6",
      900: "#4c1d95",
    },
    purple: {
      50: "#faf5ff",
      100: "#f3e8ff",
      200: "#e9d5ff",
      300: "#d8b4fe",
      400: "#c084fc",
      500: "#a855f7",
      600: "#9333ea",
      700: "#7e22ce",
      800: "#6b21a8",
      900: "#581c87",
    },
    pink: {
      50: "#fdf2f8",
      100: "#fce7f3",
      200: "#fbcfe8",
      300: "#f9a8d4",
      400: "#f472b6",
      500: "#ec4899",
      600: "#db2777",
      700: "#be185d",
      800: "#9d174d",
      900: "#831843",
    },
    rose: {
      50: "#fff1f2",
      100: "#ffe4e6",
      200: "#fecdd3",
      300: "#fda4af",
      400: "#fb7185",
      500: "#f43f5e",
      600: "#e11d48",
      700: "#be123c",
      800: "#9f1239",
      900: "#881337",
    },
  };

  const hexToRgb = (hex) => {
    if (hex === "transparent") return "transparent";
    if (!hex.startsWith("#")) return null;
    let c = hex.substring(1).split("");
    if (c.length === 3) c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    c = "0x" + c.join("");
    return `${(c >> 16) & 255}, ${(c >> 8) & 255}, ${c & 255}`;
  };

  const getColor = (colorName, shade) => {
    if (
      colorName === "white" ||
      colorName === "black" ||
      colorName === "transparent"
    )
      return colors[colorName];
    if (colors[colorName])
      return colors[colorName][shade || 500] || colors[colorName][500];
    return null;
  };

  function parseClass(cls) {
    if (!cls.startsWith("chai-")) return null;
    const util = cls.replace("chai-", "");
    const styles = {};
    let match;

    // --- DISPLAY & LAYOUT ---
    const displays = [
      "block",
      "inline",
      "inline-block",
      "flex",
      "inline-flex",
      "grid",
      "hidden",
    ];
    if (displays.includes(util)) {
      styles.display = util === "hidden" ? "none" : util;
      return styles;
    }

    // --- POSITION ---
    const positions = ["static", "relative", "absolute", "fixed", "sticky"];
    if (positions.includes(util)) {
      styles.position = util;
      return styles;
    }
    if (util === "inset-0") return { inset: "0px" };

    // --- SPACING, SIZING, POSITIONING ---
    const getVal = (val, multi = 4, unit = "px") => {
      if (val === "auto") return "auto";
      if (val === "full") return "100%";
      if (val === "screen" && multi === "vw") return "100vw";
      if (val === "screen" && multi === "vh") return "100vh";
      if (!isNaN(val)) return `${parseFloat(val) * multi}${unit}`;
      return null;
    };

    match = util.match(
      /^(p|m|px|py|mx|my|pt|pr|pb|pl|mt|mr|mb|ml|gap|w|h|top|bottom|left|right)-(.+)$/,
    );
    if (match) {
      const prop = match[1];
      const valStr = match[2];

      let val;
      if (prop === "w") val = getVal(valStr, "vw");
      else if (prop === "h") val = getVal(valStr, "vh");
      else val = getVal(valStr);

      if (!val) {
        if (prop === "w" && valStr === "screen") val = "100vw";
        else if (prop === "h" && valStr === "screen") val = "100vh";
        else if (valStr === "full") val = "100%";
      }

      if (val) {
        switch (prop) {
          case "p":
            styles.padding = val;
            break;
          case "px":
            styles.paddingLeft = val;
            styles.paddingRight = val;
            break;
          case "py":
            styles.paddingTop = val;
            styles.paddingBottom = val;
            break;
          case "pt":
            styles.paddingTop = val;
            break;
          case "pr":
            styles.paddingRight = val;
            break;
          case "pb":
            styles.paddingBottom = val;
            break;
          case "pl":
            styles.paddingLeft = val;
            break;
          case "m":
            styles.margin = val;
            break;
          case "mx":
            styles.marginLeft = val;
            styles.marginRight = val;
            break;
          case "my":
            styles.marginTop = val;
            styles.marginBottom = val;
            break;
          case "mt":
            styles.marginTop = val;
            break;
          case "mr":
            styles.marginRight = val;
            break;
          case "mb":
            styles.marginBottom = val;
            break;
          case "ml":
            styles.marginLeft = val;
            break;
          case "gap":
            styles.gap = val;
            break;
          case "w":
            styles.width = val;
            break;
          case "h":
            styles.height = val;
            break;
          case "top":
            styles.top = val;
            break;
          case "bottom":
            styles.bottom = val;
            break;
          case "left":
            styles.left = val;
            break;
          case "right":
            styles.right = val;
            break;
        }
        return styles;
      }
    }

    match = util.match(/^(max-w|min-h)-(.+)$/);
    if (match) {
      const val = getVal(match[2]);
      if (val) {
        if (match[1] === "max-w") styles.maxWidth = val;
        if (match[1] === "min-h") styles.minHeight = val;
        return styles;
      }
    }

    // --- Z-INDEX ---
    match = util.match(/^z-(\d+)$/);
    if (match) {
      styles.zIndex = match[1];
      return styles;
    }

    // --- COLORS ---
    match = util.match(/^(bg|text|border)-([a-z]+)(?:-(\d+))?$/);
    if (match) {
      const type = match[1];
      const colorName = match[2];
      const shade = match[3];

      if (colorName !== "opacity") {
        const hex = getColor(colorName, shade);
        if (hex) {
          const rgb = hexToRgb(hex);
          if (rgb === "transparent") {
            if (type === "bg") styles.backgroundColor = "transparent";
            if (type === "text") styles.color = "transparent";
            if (type === "border") styles.borderColor = "transparent";
          } else {
            if (type === "bg")
              styles.backgroundColor = `rgba(${rgb}, var(--chai-bg-opacity, 1))`;
            if (type === "text")
              styles.color = `rgba(${rgb}, var(--chai-text-opacity, 1))`;
            if (type === "border")
              styles.borderColor = `rgba(${rgb}, var(--chai-border-opacity, 1))`;
          }
          return styles;
        }
      }
    }

    // --- OPACITY ---
    match = util.match(/^opacity-(\d+)$/);
    if (match) {
      styles.opacity = parseInt(match[1]) / 100;
      return styles;
    }
    match = util.match(/^bg-opacity-(\d+)$/);
    if (match) {
      styles["--chai-bg-opacity"] = parseInt(match[1]) / 100;
      return styles;
    }

    // --- TYPOGRAPHY ---
    const textSizes = {
      xs: { fontSize: "12px", lineHeight: "16px" },
      sm: { fontSize: "14px", lineHeight: "20px" },
      base: { fontSize: "16px", lineHeight: "24px" },
      lg: { fontSize: "18px", lineHeight: "28px" },
      xl: { fontSize: "20px", lineHeight: "28px" },
      "2xl": { fontSize: "24px", lineHeight: "32px" },
      "3xl": { fontSize: "30px", lineHeight: "36px" },
      "4xl": { fontSize: "36px", lineHeight: "40px" },
      "5xl": { fontSize: "48px", lineHeight: "1" },
      "6xl": { fontSize: "60px", lineHeight: "1" },
    };
    if (util.startsWith("text-")) {
      const size = util.replace("text-", "");
      if (textSizes[size]) return textSizes[size];

      const aligns = ["center", "left", "right", "justify"];
      if (aligns.includes(size)) {
        styles.textAlign = size;
        return styles;
      }
    }

    const fontWeights = {
      thin: 100,
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900,
    };
    if (util.startsWith("font-")) {
      const weight = util.replace("font-", "");
      if (fontWeights[weight]) return { fontWeight: fontWeights[weight] };
    }

    if (util === "italic") return { fontStyle: "italic" };
    if (util === "underline") return { textDecoration: "underline" };
    if (util === "line-through") return { textDecoration: "line-through" };
    if (util === "uppercase") return { textTransform: "uppercase" };
    if (util === "lowercase") return { textTransform: "lowercase" };
    if (util === "capitalize") return { textTransform: "capitalize" };

    const trackings = {
      tight: "-0.05em",
      normal: "0em",
      wide: "0.05em",
      wider: "0.1em",
    };
    if (util.startsWith("tracking-")) {
      const track = util.replace("tracking-", "");
      if (trackings[track]) return { letterSpacing: trackings[track] };
    }

    const leadings = { none: 1, tight: 1.25, normal: 1.5, loose: 2 };
    if (util.startsWith("leading-")) {
      const lead = util.replace("leading-", "");
      if (leadings[lead]) return { lineHeight: leadings[lead] };
    }

    if (util === "truncate")
      return {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
      };

    // --- BORDERS ---
    if (util === "border") return { borderWidth: "1px", borderStyle: "solid" };
    match = util.match(/^border-(t|b|l|r)$/);
    if (match) {
      const side = match[1];
      if (side === "t")
        return { borderTopWidth: "1px", borderTopStyle: "solid" };
      if (side === "b")
        return { borderBottomWidth: "1px", borderBottomStyle: "solid" };
      if (side === "l")
        return { borderLeftWidth: "1px", borderLeftStyle: "solid" };
      if (side === "r")
        return { borderRightWidth: "1px", borderRightStyle: "solid" };
    }
    match = util.match(/^border-(\d+)$/);
    if (match) return { borderWidth: `${match[1]}px`, borderStyle: "solid" };
    if (util === "border-none") return { border: "none" };
    if (util === "border-dashed") return { borderStyle: "dashed" };
    if (util === "border-dotted") return { borderStyle: "dotted" };

    // --- BORDER RADIUS ---
    const radiuses = {
      sm: "2px",
      md: "6px",
      lg: "8px",
      xl: "12px",
      "2xl": "16px",
      "3xl": "24px",
      full: "9999px",
      none: "0",
    };
    if (util === "rounded") return { borderRadius: "4px" };
    if (util.startsWith("rounded-")) {
      const rad = util.replace("rounded-", "");
      if (radiuses[rad]) return { borderRadius: radiuses[rad] };
    }

    // --- FLEXBOX ---
    if (util === "flex-row") return { flexDirection: "row" };
    if (util === "flex-col") return { flexDirection: "column" };
    if (util === "flex-wrap") return { flexWrap: "wrap" };
    if (util === "flex-nowrap") return { flexWrap: "nowrap" };

    const items = {
      start: "flex-start",
      center: "center",
      end: "flex-end",
      stretch: "stretch",
    };
    if (util.startsWith("items-")) {
      const item = util.replace("items-", "");
      if (items[item]) return { alignItems: items[item] };
    }

    const justifies = {
      start: "flex-start",
      center: "center",
      end: "flex-end",
      between: "space-between",
      around: "space-around",
      evenly: "space-evenly",
    };
    if (util.startsWith("justify-")) {
      const just = util.replace("justify-", "");
      if (justifies[just]) return { justifyContent: justifies[just] };
    }

    const flexes = { 1: "1 1 0%", auto: "1 1 auto", none: "none" };
    if (util.startsWith("flex-")) {
      const flex = util.replace("flex-", "");
      if (flexes[flex]) return { flex: flexes[flex] };
    }
    if (util === "grow") return { flexGrow: "1" };
    if (util === "shrink") return { flexShrink: "1" };

    const selfs = { center: "center", start: "flex-start", end: "flex-end" };
    if (util.startsWith("self-")) {
      const self = util.replace("self-", "");
      if (selfs[self]) return { alignSelf: selfs[self] };
    }

    // --- GRID ---
    match = util.match(/^grid-cols-(\d+)$/);
    if (match)
      return { gridTemplateColumns: `repeat(${match[1]}, minmax(0, 1fr))` };
    match = util.match(/^grid-rows-(\d+)$/);
    if (match)
      return { gridTemplateRows: `repeat(${match[1]}, minmax(0, 1fr))` };
    match = util.match(/^col-span-(\d+)$/);
    if (match) return { gridColumn: `span ${match[1]} / span ${match[1]}` };
    match = util.match(/^row-span-(\d+)$/);
    if (match) return { gridRow: `span ${match[1]} / span ${match[1]}` };

    // --- OVERFLOW ---
    const overflows = ["auto", "hidden", "scroll", "visible"];
    if (util.startsWith("overflow-")) {
      const over = util.replace("overflow-", "");
      if (overflows.includes(over)) return { overflow: over };
      if (over === "x-auto") return { overflowX: "auto" };
      if (over === "y-auto") return { overflowY: "auto" };
    }

    // --- SHADOWS ---
    const shadows = {
      sm: "0 1px 2px 0 rgba(0,0,0,0.05)",
      DEFAULT: "0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)",
      md: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)",
      lg: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
      xl: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)",
      "2xl": "0 25px 50px -12px rgba(0,0,0,0.25)",
      none: "none",
    };
    if (util === "shadow") return { boxShadow: shadows.DEFAULT };
    if (util.startsWith("shadow-")) {
      const sh = util.replace("shadow-", "");
      if (shadows[sh]) return { boxShadow: shadows[sh] };
    }

    // --- CURSOR ---
    const cursors = ["pointer", "default", "not-allowed", "grab", "text"];
    if (util.startsWith("cursor-")) {
      const cur = util.replace("cursor-", "");
      if (cursors.includes(cur)) return { cursor: cur };
    }

    // --- TRANSITIONS & ANIMATIONS ---
    if (util === "transition") return { transition: "all 150ms ease" };
    if (util === "transition-fast") return { transition: "all 75ms ease" };
    if (util === "transition-slow") return { transition: "all 300ms ease" };
    match = util.match(/^duration-(\d+)$/);
    if (match) return { transitionDuration: `${match[1]}ms` };

    // --- MISCELLANEOUS ---
    const selects = ["none", "text", "all"];
    if (util.startsWith("select-")) {
      const sel = util.replace("select-", "");
      if (selects.includes(sel)) return { userSelect: sel };
    }
    if (util === "pointer-events-none") return { pointerEvents: "none" };
    if (util === "visible") return { visibility: "visible" };
    if (util === "invisible") return { visibility: "hidden" };

    if (util === "aspect-square") return { aspectRatio: "1/1" };
    if (util === "aspect-video") return { aspectRatio: "16/9" };

    if (util === "object-cover") return { objectFit: "cover" };
    if (util === "object-contain") return { objectFit: "contain" };

    if (util === "list-none") return { listStyleType: "none" };
    if (util === "whitespace-nowrap") return { whiteSpace: "nowrap" };
    if (util === "break-words") return { wordBreak: "break-word" };

    return null;
  }

  function applyStyles(el, styles) {
    for (const prop in styles) {
      if (prop.startsWith("--")) {
        el.style.setProperty(prop, styles[prop]);
      } else {
        el.style[prop] = styles[prop];
      }
    }
    const currentStyles = el.getAttribute("data-chai-styles") || "";
    const newStylesMap = {};
    if (currentStyles) {
      currentStyles.split(";").forEach((s) => {
        if (!s.trim()) return;
        const [k, v] = s.split(":").map((str) => str.trim());
        if (k && v) newStylesMap[k] = v;
      });
    }
    for (const prop in styles) {
      newStylesMap[prop] = styles[prop];
    }
    const combinedStyles = Object.entries(newStylesMap)
      .map(([k, v]) => `${k}: ${v}`)
      .join("; ");
    if (combinedStyles) {
      el.setAttribute("data-chai-styles", combinedStyles);
    }
  }

  function scanElement(el) {
    const styles = {};
    el.classList.forEach((cls) => {
      if (cls.startsWith("chai-")) {
        const result = parseClass(cls);
        if (result) Object.assign(styles, result);
      }
    });
    if (Object.keys(styles).length > 0) {
      applyStyles(el, styles);
    }
  }

  function scan() {
    const all = document.querySelectorAll("[class]");
    all.forEach((el) => scanElement(el));
  }

  function observe() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        if (m.type === "attributes" && m.attributeName === "class") {
          scanElement(m.target);
        }
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            scanElement(node);
            const elements = node.querySelectorAll("[class]");
            elements.forEach((el) => scanElement(el));
          }
        });
      });
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
  }

  function injectReset() {
    const style = document.createElement("style");
    style.innerHTML = `
      *, ::before, ::after { box-sizing: border-box; border-width: 0; border-style: solid; border-color: #e5e7eb; }
      html { line-height: 1.5; -webkit-text-size-adjust: 100%; font-family: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif; }
      body { margin: 0; }
      hr { height: 0; color: inherit; border-top-width: 1px; }
      h1, h2, h3, h4, h5, h6 { font-size: inherit; font-weight: inherit; margin: 0; }
      a { color: inherit; text-decoration: inherit; }
      b, strong { font-weight: bolder; }
      code, kbd, samp, pre { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; font-size: 1em; }
      small { font-size: 80%; }
      sub, sup { font-size: 75%; line-height: 0; position: relative; vertical-align: baseline; }
      sub { bottom: -0.25em; }
      sup { top: -0.5em; }
      table { text-indent: 0; border-color: inherit; border-collapse: collapse; }
      button, input, optgroup, select, textarea { font-family: inherit; font-size: 100%; font-weight: inherit; line-height: inherit; color: inherit; margin: 0; padding: 0; }
      button, select { text-transform: none; }
      button, [type='button'], [type='reset'], [type='submit'] { -webkit-appearance: button; background-color: transparent; background-image: none; }
      :-moz-focusring { outline: auto; }
      :-moz-ui-invalid { box-shadow: none; }
      progress { vertical-align: baseline; }
      ::-webkit-inner-spin-button, ::-webkit-outer-spin-button { height: auto; }
      [type='search'] { -webkit-appearance: textfield; outline-offset: -2px; }
      ::-webkit-search-decoration { -webkit-appearance: none; }
      ::-webkit-file-upload-button { -webkit-appearance: button; font: inherit; }
      summary { display: list-item; }
      blockquote, dl, dd, h1, h2, h3, h4, h5, h6, hr, figure, p, pre { margin: 0; }
      fieldset { margin: 0; padding: 0; }
      legend { padding: 0; }
      ol, ul, menu { list-style: none; margin: 0; padding: 0; }
      textarea { resize: vertical; }
      input::placeholder, textarea::placeholder { opacity: 1; color: #9ca3af; }
      button, [role="button"] { cursor: pointer; }
      :disabled { cursor: default; }
      img, svg, video, canvas, audio, iframe, embed, object { display: block; vertical-align: middle; }
      img, video { max-width: 100%; height: auto; }
      [hidden] { display: none; }
    `;
    document.head.appendChild(style);
  }

  function init() {
    injectReset();
    scan();
    observe();
    console.log("[ChaiCSS] ✅ Initialized");
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }

  return { scan, parseClass, version: "1.0.0" };
})();
