"use client";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "../../utils/supabase/client";

// Resolves a Supabase Storage object to a URL.
// For a public bucket pass `signed: false`: the public URL is built locally,
// with no request, so anonymous visitors don't hit the sign endpoint (which
// answers 400 when they lack read access through RLS).
export function useStorageImage({
  bucket,
  path,
  expiresIn = 3600,
  signed = true,
} = {}) {
  const supabase = useMemo(() => createClient(), []);
  const [revision, setRevision] = useState(0);
  const key = `${bucket}/${path}/${expiresIn}/${revision}`;
  const [result, setResult] = useState(null);

  const publicUrl = useMemo(() => {
    if (signed || !bucket || !path) return null;
    return supabase.storage.from(bucket).getPublicUrl(path).data?.publicUrl || null;
  }, [signed, bucket, path, supabase]);

  useEffect(() => {
    if (!signed || !bucket || !path) return;
    let cancelled = false;
    async function fetchUrl() {
      try {
        const { data, error } = await supabase.storage
          .from(bucket)
          .createSignedUrl(path, expiresIn);
        const url =
          data?.signedUrl ||
          supabase.storage.from(bucket).getPublicUrl(path).data?.publicUrl ||
          null;
        if (!cancelled) setResult({ key, url, error });
      } catch (error) {
        if (!cancelled) setResult({ key, url: null, error });
      }
    }
    fetchUrl();
    return () => {
      cancelled = true;
    };
  }, [signed, bucket, path, expiresIn, revision, key, supabase]);

  if (!signed) {
    return { url: publicUrl, loading: false, error: null, refresh: () => {} };
  }
  const current = result?.key === key ? result : null;
  return {
    url: current?.url || null,
    loading: Boolean(bucket && path && !current),
    error: current?.error || null,
    refresh: () => setRevision((r) => r + 1),
  };
}
