/// <reference types="vite/client" />
/// <reference types="vitest/globals" />

interface ImportMetaEnv {
  readonly VITE_MSW_ENABLED: string;
  readonly VITE_MSW_REQUEST_DELAY_MS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
