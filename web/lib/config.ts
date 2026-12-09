// Public configuration. Values come from NEXT_PUBLIC_* env vars (safe to expose).
export const RPC_URL = process.env.NEXT_PUBLIC_GNO_RPC || "https://rpc.onyx.testnets.gno.land:443";
export const CHAIN_ID = process.env.NEXT_PUBLIC_GNO_CHAIN_ID || "onyx-1";
/** e.g. gno.land/r/g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd */
export const NS = process.env.NEXT_PUBLIC_QUESTLINE_NS || "gno.land/r/g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd";
export const EXPLORER = "https://onyx.testnets.gno.land";

export const QUESTLINE = `${NS}/questline`;
export const POLLREF = `${NS}/pollref`;

/** gnoweb URL for a realm path, e.g. gno.land/r/x/poll -> https://onyx.../r/x/poll */
export const webUrl = (path: string, suffix = "") => `${EXPLORER}/${path.replace(/^gno\.land\//, "")}${suffix}`;

export const isAddress = (s: string) => /^g1[02-9ac-hj-np-z]{38}$/.test(s);
