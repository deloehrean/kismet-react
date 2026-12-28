/// <reference types="vite/client" />

declare module 'virtual:image-sizes' {
  const sizes: Record<string, [width: number, height: number]>;
  export default sizes;
}

declare module '*.scss' {
  const content: Record<string, string>;
  export default content;
}
