type LessonRuntime = { runPythonAsync(source: string): Promise<unknown> };

export async function runLessonSource(py: LessonRuntime, code: string) {
  const wrapped = [
    "import io, sys",
    "_forsure_out = io.StringIO()",
    "_forsure_err = io.StringIO()",
    "_forsure_old_out, _forsure_old_err = sys.stdout, sys.stderr",
    "sys.stdout, sys.stderr = _forsure_out, _forsure_err",
    "try:",
    "    exec(" + JSON.stringify(code) + ", {\"__name__\": \"__main__\"})",
    "finally:",
    "    sys.stdout, sys.stderr = _forsure_old_out, _forsure_old_err",
    "_forsure_text = _forsure_out.getvalue() + _forsure_err.getvalue()",
    "_forsure_text"
  ].join("\n");
  const result=await py.runPythonAsync(wrapped);
  return typeof result === "string" && result.length > 0 ? result : "Program finished successfully.";
}
