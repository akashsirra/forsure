/** Client-only subset of the pinned Pyodide CDN module used in the playground. */
declare module "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.mjs" {
  export function loadPyodide(options: { indexURL: string }): Promise<{
    runPythonAsync(source: string): Promise<unknown>;
  }>;
}
