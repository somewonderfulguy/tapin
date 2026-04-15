export type Config<TReturnValue> = Omit<RequestInit, 'body'> & {
  body?: unknown;
  headers?: HeadersInit & { Authorization?: string };
  onSuccess?: (response: Response, data: TReturnValue) => void;
  onError?: (response: Response, data: unknown) => void;
};

/**
 * Lightweight wrapper around `fetch` that improves developer experience with typing support.
 * Remains application-agnostic and preserves the standard `fetch` API behavior.
 */
export const request = <TReturnValue>(
  endpoint: string,
  { body, onSuccess, onError, ...customConfig }: Config<TReturnValue> = {},
): Promise<TReturnValue> => {
  const isFormData = body instanceof FormData;
  const isFile = body instanceof File;

  const config: RequestInit = {
    ...customConfig,
    headers: {
      ...(!isFormData && { 'Content-Type': 'application/json' }),
      ...customConfig.headers,
    },
  };

  if (body) {
    config.body = isFormData || isFile ? body : JSON.stringify(body);
  }

  return fetch(endpoint, config).then(async (response) => {
    let data;
    const contentType = response.headers.get('Content-Type') ?? '';

    try {
      if (response.ok && !contentType) {
        return Promise.resolve() as Promise<TReturnValue>;
      }

      if (
        contentType.includes('application/octet-stream') ||
        contentType.includes('application/java-archive') ||
        contentType.includes('application/zip')
      ) {
        const blob = await response.blob();
        const contentDisposition =
          response.headers.get('Content-Disposition') ?? '';
        const fileNameMatch = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(
          contentDisposition,
        );
        const fileName = fileNameMatch
          ? (fileNameMatch[1]?.replace(/['"]/g, '') ?? 'download')
          : 'download';

        data = new File([blob], fileName, {
          type: contentType,
        });
      } else {
        const bodyText = await response.text();
        if (contentType.includes('application/json')) {
          data = JSON.parse(bodyText) as TReturnValue;
        } else if (
          contentType.includes('text/plain') ||
          contentType.includes('text/html') ||
          contentType.includes('application/yml') ||
          contentType.includes('application/yaml') ||
          contentType.includes('text/yaml') ||
          contentType.includes('text/markdown')
        ) {
          data = bodyText;
        } else if (
          contentType.includes('application/xml') ||
          contentType.includes('text/xml')
        ) {
          data = new window.DOMParser().parseFromString(
            bodyText,
            'application/xml',
          );
        } else {
          data = bodyText;
        }
      }
    } catch (e) {
      console.error('Error parsing response:', e);
      throw e;
    }

    if (response.ok) {
      onSuccess?.(response, data as TReturnValue);

      return data as TReturnValue;
    }

    onError?.(response, data);

    return Promise.reject(data as Error);
  });
};
