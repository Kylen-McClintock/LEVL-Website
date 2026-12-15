"use client";

import { useCallback, useEffect, useRef } from "react";

const DEFAULT_ENDPOINT = "/api/newsletter/subscribe/";

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function fetchFormToken(endpoint: string): Promise<string> {
  try {
    const res = await fetch(endpoint, {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) return "";
    const data = (await res.json().catch(() => ({}))) as { token?: unknown };
    return typeof data.token === "string" ? data.token : "";
  } catch {
    return "";
  }
}

export function useNewsletterSubmit(endpoint = DEFAULT_ENDPOINT) {
  const tokenRef = useRef<string>("");
  const pendingRef = useRef<Promise<string> | null>(null);

  const ensureToken = useCallback(async (forceRefresh = false): Promise<string> => {
    if (!forceRefresh && tokenRef.current) {
      return tokenRef.current;
    }
    if (!forceRefresh && pendingRef.current) {
      return pendingRef.current;
    }
    const req = fetchFormToken(endpoint).then((tok) => {
      tokenRef.current = tok;
      pendingRef.current = null;
      return tok;
    });
    pendingRef.current = req;
    return req;
  }, [endpoint]);

  useEffect(() => {
    void ensureToken(false);
  }, [ensureToken]);

  const submit = useCallback(
    async (params: {
      email: string;
      source: string;
      issueSlug: string;
      company: string;
    }) => {
      const sendOnce = async (token: string) => {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-LEVL-Newsletter": "1",
          },
          body: JSON.stringify({
            email: params.email,
            source: params.source,
            issueSlug: params.issueSlug,
            company: params.company,
            token,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          code?: string;
          message?: string;
        };
        return { res, data };
      };

      const initialToken = await ensureToken(false);
      // Consume local token so every subsequent submit uses a fresh one
      tokenRef.current = "";
      let { res, data } = await sendOnce(initialToken);

      // Silently retry once if a very fast autofill beat the 600ms minimum or a tab token expired
      if (!res.ok && data.code === "too_fast" && initialToken) {
        await sleep(750);
        ({ res, data } = await sendOnce(initialToken));
      } else if (
        !res.ok &&
        (data.code === "invalid_token" || data.code === "token_expired")
      ) {
        const freshToken = await ensureToken(true);
        tokenRef.current = "";
        await sleep(700);
        ({ res, data } = await sendOnce(freshToken));
      }

      // Pre-warm a fresh token for "subscribe another email" without blocking
      void ensureToken(true);

      if (!res.ok || data.ok === false) {
        throw new Error(
          data.message || "Could not complete signup. Please try again."
        );
      }
      return data;
    },
    [endpoint, ensureToken]
  );

  return { submit };
}

export const HONEYPOT_CONTAINER_STYLE: React.CSSProperties = {
  position: "absolute",
  left: "-10000px",
  top: "auto",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  opacity: 0,
  pointerEvents: "none",
};
