import fs from 'node:fs';
import path from 'node:path';

import type { Plugin } from 'vite';

const MODULE_ID = 'virtual:image-sizes';
const FOLDERS = ['graphics', 'case-studies'];

const readJpgSize = (file: string) => {
  const bytes = fs.readFileSync(file);
  let offset = 2;
  while (offset < bytes.length) {
    const marker = bytes.readUInt8(offset + 1);
    const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isFrame) {
      return [bytes.readUInt16BE(offset + 7), bytes.readUInt16BE(offset + 5)];
    }
    offset += 2 + bytes.readUInt16BE(offset + 2);
  }
  throw new Error(`No size found in ${file}`);
};

const findJpgs = (folder: string) =>
  fs
    .readdirSync(folder, { recursive: true, encoding: 'utf8' })
    .filter(file => file.endsWith('.jpg'))
    .map(file => path.join(folder, file));

const imageSizes = (imagesPath: string): Plugin => ({
  name: 'image-sizes',
  resolveId: id => (id === MODULE_ID ? `\0${id}` : undefined),
  load(id) {
    if (id !== `\0${MODULE_ID}`) {
      return undefined;
    }
    const files = FOLDERS.flatMap(folder => findJpgs(path.join(imagesPath, folder)));
    const imports = files.map((file, i) => `import i${i} from ${JSON.stringify(file)};`);
    const sizes = files.map((file, i) => `[i${i}]: [${readJpgSize(file)}],`);
    return `${imports.join('\n')}\nexport default {\n${sizes.join('\n')}\n};`;
  },
});

export default imageSizes;
