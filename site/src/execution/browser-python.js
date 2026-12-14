const framePath = "/radix-alpha/python-frame.html";
let runtime;
export function supported() {
  return isSecureContext && typeof Worker !== "undefined" && typeof WebAssembly !== "undefined" && "credentialless" in HTMLIFrameElement.prototype;
}
async function hash(bytes) {
  const h = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(h), (n)=>n.toString(16).padStart(2, "0")).join("");
}
export async function loadRuntime(file) {
  if (!supported() || file.size !== 26267204) return false;
  const input = await file.arrayBuffer();
  if (await hash(input) !== "e5dc5a398b07b54ea8fdb503bf68fb583d533f10ec3f930963e02b9505f7a763") return false;
  // Byte positions for this SHA-256 only. The data section ends at 13343680.
  const out = new Uint8Array(13343682);
  out.set(new Uint8Array(input, 0, 14123));
  out.set([
    5,
    6,
    1,
    1,
    0xa0,
    1,
    0x80,
    4
  ], 14123);
  out.set(new Uint8Array(input, 14129, 13343680 - 14129), 14131);
  if (await hash(out.buffer) !== runtimeHash || !WebAssembly.validate(out)) return false;
  runtime = out.buffer;
  return true;
}
const runtimeHash = "2eb8882425b5914cbf39d210a6712fb55eecf5f63c605929992599d1e1837991";
const maxMs = 3000;
let running = false;
export function available() {
  return supported() && !!runtime;
}
export async function runPython(source, signal) {
  if (signal.aborted) return {
    kind: "cancelled"
  };
  if (running || source.length > 12000 || source.includes("\0") || !("credentialless" in HTMLIFrameElement.prototype)) return {
    kind: "unavailable"
  };
  running = true;
  const controller = new AbortController();
  const cancel = ()=>controller.abort();
  signal.addEventListener("abort", cancel, {
    once: true
  });
  let frame, port;
  const timer = setTimeout(cancel, maxMs);
  const stopped = ()=>({
      kind: signal.aborted ? "cancelled" : "timeout"
    });
  try {
    if (!runtime || !supported()) return {
      kind: "unavailable"
    };
    const bytes = runtime.slice(0);
    if (controller.signal.aborted) return stopped();
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    if (controller.signal.aborted) return stopped();
    if (Array.from(new Uint8Array(digest), (b)=>b.toString(16).padStart(2, "0")).join("") !== runtimeHash) {
      return {
        kind: "invalid",
        code: null,
        stdout: "",
        stderr: "",
        memory: 0
      };
    }
    const sandbox = frame = document.createElement("iframe");
    sandbox.hidden = true;
    sandbox.setAttribute("credentialless", "");
    sandbox.sandbox.add("allow-scripts");
    sandbox.referrerPolicy = "no-referrer";
    const { port1, port2 } = new MessageChannel();
    port = port1;
    return await new Promise((resolve)=>{
      let sent = false;
      controller.signal.addEventListener("abort", ()=>{
        if (!sent) {
          resolve(stopped());
          return;
        }
        // Keep the controller alive until it terminates its worker and acknowledges.
        port1.postMessage("stop");
        window.setTimeout(()=>resolve(stopped()), 300);
      }, {
        once: true
      });
      port1.onmessageerror = ()=>resolve({
          kind: "unavailable"
        });
      port1.onmessage = ({ data })=>{
        if (controller.signal.aborted) {
          resolve(stopped());
          return;
        }
        if (!data || ![
          "exit",
          "trap",
          "invalid",
          "overflow"
        ].includes(data.kind) || typeof data.stdout !== "string" || typeof data.stderr !== "string" || data.stdout.length + data.stderr.length > 8192 || !Number.isInteger(data.memory) || data.memory < 0 || data.memory > 33554432 || (data.kind === "exit" ? !Number.isInteger(data.code) : data.code !== null)) {
          resolve({
            kind: "unavailable"
          });
          return;
        }
        resolve(data);
      };
      sandbox.onload = ()=>{
        sandbox.onload = null;
        if (controller.signal.aborted) {
          return;
        }
        sandbox.contentWindow.postMessage({
          source,
          bytes
        }, "*", [
          port2,
          bytes
        ]);
        sent = true;
      };
      sandbox.src = framePath;
      document.body.append(sandbox);
    });
  } catch  {
    return controller.signal.aborted ? stopped() : {
      kind: "unavailable"
    };
  } finally{
    clearTimeout(timer);
    port?.close();
    frame?.remove();
    signal.removeEventListener("abort", cancel);
    running = false;
  }
}
