// A deliberately small source index. Rows describe spelling and location, never runtime values.
export function sourceNames(source, language) {
  const rows = [];
  const patterns = {
    python: /^\s*([A-Za-z_]\w*)\s*=(?!=)/,
    c: /^\s*(?:const\s+)?(?:(?:unsigned|signed|long|short)\s+)*(?:int|char|float|double|short|long)\s+\**\s*([A-Za-z_]\w*)\s*(?:[;=\[])/,
    assembly: /^\s*([A-Za-z_]\w*):/
  };
  source.split("\n").forEach((line, i)=>{
    const m = patterns[language].exec(line);
    if (m) rows.push({
      name: m[1],
      line: i + 1
    });
  });
  return rows;
}
