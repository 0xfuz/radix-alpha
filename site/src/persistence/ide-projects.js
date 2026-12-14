export const fileLanguage = (name)=>name.endsWith(".py") ? "python" : name.endsWith(".c") || name.endsWith(".h") ? "c" : /\.s$/i.test(name) ? "assembly" : undefined;
export const validFile = (name)=>/^[a-zA-Z_][\w.-]{0,58}\.(py|c|h|s|S)$/.test(name);
const validId = (id)=>id === "scratch" || /^[a-f\d-]{36}$/.test(id);
const prefix = "radix-alpha.studio.v1.";
export class Projects {
  storage;
  constructor(storage){
    this.storage = storage;
  }
  list() {
    const projects = [];
    for(let i = 0; i < this.storage.length; i++){
      const k = this.storage.key(i);
      if (!k?.startsWith(prefix + "project.")) continue;
      const id = k.slice((prefix + "project.").length), name = this.storage.getItem(k);
      if (validId(id) && name && name.length <= 60) {
        projects.push({
          id,
          name,
          files: this.files(id)
        });
      }
    }
    return [
      {
        id: "scratch",
        name: "",
        files: this.files("scratch")
      },
      ...projects.sort((a, b)=>a.name.localeCompare(b.name))
    ];
  }
  files(id) {
    const files = [
      "main.py"
    ], start = prefix + "file." + id + ".";
    for(let i = 0; i < this.storage.length; i++){
      const k = this.storage.key(i);
      if (k?.startsWith(start)) {
        const name = k.slice(start.length);
        if (validFile(name) && name !== "main.py") files.push(name);
      }
    }
    return files.sort();
  }
  create(name) {
    name = name.trim();
    if (!name || name.length > 60) throw Error("name");
    const id = crypto.randomUUID();
    this.storage.setItem(prefix + "project." + id, name);
    return id;
  }
  add(id, name) {
    const project = this.list().find((p)=>p.id === id);
    if (!project || !validFile(name) || project.files.includes(name)) {
      throw Error("file");
    }
    this.storage.setItem(prefix + "file." + id + "." + name, "1");
  }
}
export const projectDraftKey = (id, file)=>prefix + "draft." + id + "." + file;
