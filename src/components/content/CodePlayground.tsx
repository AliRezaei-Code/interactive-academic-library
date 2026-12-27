import { useEffect, useRef, useState } from 'react';
import { Check, Code2, Copy, Play, RotateCcw } from 'lucide-react';

interface Props {
  title?: string;
  language?: 'javascript' | 'python';
  initialCode: string;
  description?: string;
}

let pyodidePromise: Promise<any> | null = null;
const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';

async function loadPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      const mod = await import(/* @vite-ignore */ `${PYODIDE_BASE}pyodide.mjs`);
      return mod.loadPyodide({ indexURL: PYODIDE_BASE });
    })();
  }
  return pyodidePromise;
}

export function CodePlayground({ title = 'Computational notebook', language = 'javascript', initialCode, description }: Props) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isError, setIsError] = useState(false);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');
  const areaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { setCode(initialCode); setOutput(''); setStatus(''); setIsError(false); }, [initialCode]);

  const run = async () => {
    setRunning(true);
    setOutput('');
    setIsError(false);
    if (language === 'javascript') {
      const logs: string[] = [];
      const fmt = (v: unknown): string => {
        if (typeof v === 'number') return Number.isInteger(v) ? String(v) : String(Number(v.toPrecision(12)));
        if (typeof v === 'string') return v;
        if (typeof v === 'undefined') return 'undefined';
        if (typeof v === 'function') return `[Function ${v.name || 'anonymous'}]`;
        try { return JSON.stringify(v); } catch { return String(v); }
      };
      const fakeConsole = {
        log: (...a: unknown[]) => logs.push(a.map(fmt).join(' ')),
        info: (...a: unknown[]) => logs.push(a.map(fmt).join(' ')),
        warn: (...a: unknown[]) => logs.push('⚠ ' + a.map(fmt).join(' ')),
        error: (...a: unknown[]) => logs.push('✕ ' + a.map(fmt).join(' ')),
        table: (v: unknown) => logs.push(fmt(v)),
      };
      try {
        // eslint-disable-next-line no-new-func
        const fn = new Function('console', `"use strict";\n${code}`);
        const ret = fn(fakeConsole);
        if (ret !== undefined) logs.push(`→ ${fmt(ret)}`);
        setOutput(logs.length ? logs.join('\n') : '(no output — use console.log to print results)');
      } catch (e) {
        setIsError(true);
        setOutput(e instanceof Error ? `${e.name}: ${e.message}` : String(e));
      } finally {
        setRunning(false);
        setStatus(`Ran ${new Date().toLocaleTimeString()}`);
      }
      return;
    }
    // Python via lazy Pyodide
    try {
      setStatus('Loading Pyodide (first run only)…');
      const py = await loadPyodide();
      const logs: string[] = [];
      await py.loadPackagesFromImports(code).catch(() => undefined);
      py.setStdout({ batched: (s: string) => logs.push(s) });
      py.setStderr({ batched: (s: string) => logs.push(s) });
      const ret = await py.runPythonAsync(code);
      if (ret !== undefined && ret !== null) logs.push(String(ret));
      setOutput(logs.length ? logs.join('\n') : '(no output — use print() to print results)');
      setStatus('Ran with Pyodide in your browser');
    } catch (e) {
      setIsError(true);
      setOutput(`Python execution needs a network connection the first time so Pyodide (WebAssembly) can be downloaded and cached locally.\n\n${e instanceof Error ? e.message : String(e)}`);
      setStatus('Pyodide unavailable');
    } finally {
      setRunning(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setCode(initialCode);
    setOutput('');
    setIsError(false);
    setStatus('');
  };

  return (
    <div className="code-playground">
      <div className="code-head">
        <div className="code-title">
          <Code2 size={13} style={{ color: 'var(--accent)' }} />
          <span>{title}</span>
          <span className="chip" style={{ height: 19 }}>{language === 'python' ? 'Python · Pyodide' : 'JavaScript'}</span>
        </div>
        <button type="button" className="btn ghost icon sm" onClick={copy} title="Copy code" aria-label="Copy code">{copied ? <Check size={13} /> : <Copy size={13} />}</button>
      </div>
      {description ? <div className="note-line" style={{ padding: '9px 14px 0' }}>{description}</div> : null}
      <textarea
        ref={areaRef}
        className="code-editor"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={`${language} code editor`}
        rows={Math.min(22, Math.max(7, code.split('\n').length + 1))}
      />
      <div className="code-bar">
        <button type="button" className="btn sm primary" onClick={run} disabled={running}>
          <Play size={12} /> {running ? 'Running…' : language === 'python' ? 'Run Python' : 'Run code'}
        </button>
        <button type="button" className="btn sm ghost" onClick={reset}><RotateCcw size={12} /> Reset</button>
        <span className="code-status">{status}</span>
      </div>
      <pre className={`code-output${isError ? ' error' : ''}`} aria-live="polite">{output}</pre>
    </div>
  );
}
