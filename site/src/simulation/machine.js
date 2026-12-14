import { initialRegister, registerStep } from "./register.js";
import { initialStack, stackStep } from "./stack.js";
import { heapStep, initialHeap } from "./heap.js";
export function initial(lab) {
  return lab === "register" ? initialRegister() : lab === "stack" ? initialStack() : initialHeap();
}
export function transition(s, c) {
  if (s.kind === "register" && c.lab === s.kind) return registerStep(s, c.action);
  if (s.kind === "stack" && c.lab === s.kind) return stackStep(s, c.action);
  if (s.kind === "heap" && c.lab === s.kind) return heapStep(s, c.action);
  throw Error("model");
}
export class Timeline {
  frames;
  index = 0;
  commands = [];
  get lastCommand() {
    return this.commands[this.index - 1];
  }
  get previousState() {
    return this.frames[this.index - 1];
  }
  constructor(lab){
    this.frames = [
      initial(lab)
    ];
  }
  get state() {
    return this.frames[this.index];
  }
  get position() {
    return this.index;
  }
  get canRedo() {
    return this.index < this.frames.length - 1;
  }
  apply(command) {
    if (this.index >= 256) throw Error("historyFull");
    const next = transition(this.state, command);
    this.frames.splice(this.index + 1, Infinity, next);
    this.commands.splice(this.index, Infinity, command);
    this.index++;
  }
  back() {
    if (this.index) this.index--;
  }
  forward() {
    if (this.canRedo) this.index++;
  }
}
