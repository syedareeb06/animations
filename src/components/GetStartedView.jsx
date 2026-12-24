const TOOLS = [
  {
    name: 'Background Studio',
    url: 'https://reactbits.dev/tools/background-studio',
    desc: 'Tune animated canvas & shader backgrounds live and export code, images, or looping video.'
  },
  {
    name: 'Center Stage',
    url: 'https://reactbits.dev/tools/center-stage',
    desc: 'Frame raw screenshots and recordings inside polished 3D phone, laptop, and browser mockups.'
  },
  {
    name: 'Shape Magic',
    url: 'https://reactbits.dev/tools/shape-magic',
    desc: 'Design custom SVG logo marks and shapes enhanced with 3D materials.'
  },
  {
    name: 'Texture Lab',
    url: 'https://reactbits.dev/tools/texture-lab',
    desc: 'Restyle photos, videos, and UI textures right in your browser.'
  },
  {
    name: 'Sound Lab',
    url: 'https://reactbits.dev/tools/sound-lab',
    desc: 'Shape, preview, and export synthesized UI and video sound effects.'
  }
];

const EXTRA_FREE_REGISTRIES = [
  { name: 'Animate UI', count: '789 items', url: 'https://animate-ui.com', reg: 'https://animate-ui.com/r/registry.json' },
  { name: 'SmoothUI', count: '476 items', url: 'https://smoothui.dev', reg: 'https://smoothui.dev/r/registry.json' },
  { name: 'Tailark', count: '476 items', url: 'https://tailark.com', reg: 'https://tailark.com/r/registry.json' },
  { name: 'Spectrum UI', count: '315 items', url: 'https://ui.spectrumhq.in', reg: 'https://ui.spectrumhq.in/r/registry.json' },
  { name: 'Cult UI', count: '307 items', url: 'https://www.cult-ui.com', reg: 'https://www.cult-ui.com/r/registry.json' },
  { name: 'Bundui', count: '217 items', url: 'https://bundui.io', reg: 'https://bundui.io/r/registry.json' }
];

const REGISTRY_SNIPPET = `{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}`;

const ANTIGRAVITY_MCP_SNIPPET = `{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}`;

const CODEX_MCP_SNIPPET = `[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@latest", "mcp"]`;

function CodeBlock({ label, code, onCopy }) {
  return (
    <div className="gs-code-block">
      <div className="gs-code-head">
        <span>{label}</span>
        <button type="button" className="btn-ghost btn-sm" onClick={() => onCopy(code, `Copied ${label}!`)}>
          Copy
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}

export default function GetStartedView({ totalComponents, totalSounds, onCopy }) {
  return (
    <div className="gs-wrap">
      <section className="gs-card">
        <div className="gs-card-head">
          <div>
            <h3>Introduction &amp; Coverage</h3>
            <p className="muted">
              Synced against the live <strong>reactbits.dev</strong> registry &amp; sitemap. Every free component, shader, micro-interaction, and UI sound is included here with live previews and customizable props.
            </p>
          </div>
          <div className="gs-badges">
            <span className="cat-badge">{totalComponents} Components</span>
            <span className="cat-badge">{totalSounds} UI Sounds</span>
            <span className="cat-badge">4 Variants (JS/TS · CSS/TW)</span>
          </div>
        </div>
        <div className="gs-link-row">
          <a className="btn-primary" href="https://reactbits.dev/get-started/index" target="_blank" rel="noreferrer">
            Open Official Docs ↗
          </a>
          <a className="btn-ghost" href="https://reactbits.dev/get-started/introduction" target="_blank" rel="noreferrer">
            Introduction ↗
          </a>
          <a className="btn-ghost" href="https://reactbits.dev/get-started/changelog" target="_blank" rel="noreferrer">
            Changelog ↗
          </a>
          <a className="btn-ghost" href="https://reactbits.dev/sponsors" target="_blank" rel="noreferrer">
            Sponsors ↗
          </a>
        </div>
      </section>

      <section className="gs-card">
        <h3>Installation (CLI &amp; Manual)</h3>
        <p className="muted">
          Choose either <strong>shadcn</strong>, <strong>jsrepo</strong>, or manual copy. Replace <code>SplitText</code> with any component name and swap the suffix (<code>-JS-CSS</code>, <code>-JS-TW</code>, <code>-TS-CSS</code>, <code>-TS-TW</code>).
        </p>
        <div className="gs-grid-2">
          <CodeBlock
            label="shadcn CLI"
            code="npx shadcn@latest add @react-bits/SplitText-JS-CSS"
            onCopy={onCopy}
          />
          <CodeBlock
            label="jsrepo CLI"
            code="npx jsrepo@latest add https://reactbits.dev/r/SplitText-JS-CSS"
            onCopy={onCopy}
          />
        </div>
        <CodeBlock
          label="components.json (Registry Config)"
          code={REGISTRY_SNIPPET}
          onCopy={onCopy}
        />
        <div className="gs-manual">
          <strong>Manual Copy Steps:</strong>
          <ol>
            <li>Pick your component from any tab above (or select multiple items into your basket).</li>
            <li>Open <strong>Customize ⤢</strong> to preview live props, dependencies, and exact source filenames.</li>
            <li>Copy the files from your local archive (<code>C:\Users\Syed Areeb Affan\animation\components\</code>) or use the CLI command above.</li>
            <li>Install any listed peer dependencies (e.g. <code>gsap</code>, <code>framer-motion</code>, <code>three</code>, <code>ogl</code>).</li>
          </ol>
        </div>
      </section>

      <section className="gs-card">
        <h3>AI Agents — MCP Server &amp; Skill</h3>
        <p className="muted">
          Connect coding agents directly to the official React Bits registry so they can search, inspect, and install components straight from prompts.
        </p>
        <div className="gs-grid-2">
          <CodeBlock
            label="Agent Skill (Claude Code / Cursor / Codex)"
            code="npx skills add DavidHDev/react-bits --skill react-bits"
            onCopy={onCopy}
          />
          <CodeBlock
            label="MCP Init — Claude / Cursor / VS Code"
            code={`npx shadcn@latest mcp init --client claude\nnpx shadcn@latest mcp init --client cursor\nnpx shadcn@latest mcp init --client vscode`}
            onCopy={onCopy}
          />
        </div>
        <div className="gs-grid-2">
          <CodeBlock
            label="Antigravity (~/.gemini/config/mcp_config.json)"
            code={ANTIGRAVITY_MCP_SNIPPET}
            onCopy={onCopy}
          />
          <CodeBlock
            label="Codex (~/.codex/config.toml)"
            code={CODEX_MCP_SNIPPET}
            onCopy={onCopy}
          />
        </div>
        <div className="gs-link-row">
          <a className="btn-ghost" href="https://reactbits.dev/get-started/mcp" target="_blank" rel="noreferrer">
            Official MCP Guide ↗
          </a>
          <a className="btn-ghost" href="https://reactbits.dev/get-started/skill" target="_blank" rel="noreferrer">
            Official Skill Guide ↗
          </a>
          <a className="btn-ghost" href="https://reactbits.dev/get-started/installation" target="_blank" rel="noreferrer">
            Official Installation Docs ↗
          </a>
        </div>
      </section>

      <section className="gs-card">
        <div className="gs-card-head">
          <div>
            <h3>Official Free Creative Tools</h3>
            <p className="muted">
              Browser-based design utilities hosted directly on <strong>reactbits.dev/tools</strong>.
            </p>
          </div>
          <a className="btn-ghost" href="https://reactbits.dev/tools" target="_blank" rel="noreferrer">
            Browse All Tools ↗
          </a>
        </div>
        <div className="gs-tools-grid">
          {TOOLS.map(tool => (
            <a key={tool.name} className="gs-tool-card" href={tool.url} target="_blank" rel="noreferrer">
              <div className="gs-tool-title">
                <strong>{tool.name}</strong>
                <span>↗</span>
              </div>
              <p>{tool.desc}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="gs-card">
        <div className="gs-card-head">
          <div>
            <h3>All 6 Extra Free Open-Source Registries — Integrated ✓</h3>
            <p className="muted">
              Now searchable directly in the <strong>Open-Source Catalog</strong> tab (local files + one-click CLI install).
            </p>
          </div>
          <a className="btn-ghost" href="https://github.com/birobirobiro/awesome-shadcn-ui" target="_blank" rel="noreferrer">
            Awesome List ↗
          </a>
        </div>
        <div className="gs-tools-grid">
          {EXTRA_FREE_REGISTRIES.map(lib => (
            <a key={lib.name} className="gs-tool-card" href={lib.url} target="_blank" rel="noreferrer">
              <div className="gs-tool-title">
                <strong>{lib.name}</strong>
                <span>{lib.count}</span>
              </div>
              <p style={{ wordBreak: 'break-all' }}>{lib.reg}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
