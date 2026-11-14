import type { Principal } from "./context.js";
import { errors } from "./errors.js";

/**
 * Authenticates `Authorization: Bearer <token>` against a fixed map of tokens, for demos and tests; a real host plugs in
 * its OAuth resource-server strategy instead. No header is anonymous; an unknown token is refused. Only the map's own
 * properties are tokens, so `toString` and friends are not.
 */
export function bearerPrincipals(
  principals: Readonly<Record<string, Principal>>,
): (request: Request) => Principal | undefined {
  return (request) => {
    const header = request.headers.get("authorization");
    if (!header) return undefined;
    const token = header.replace(/^Bearer /, "");
    const principal = Object.hasOwn(principals, token) ? principals[token] : undefined;
    if (!principal) throw errors.unauthenticated("Unknown token.");
    return principal;
  };
}

/**
 * The `WWW-Authenticate` value for a 401: `Bearer`, pointing OAuth clients at RFC 9728 Protected Resource Metadata
 * when its URL is given.
 */
export const bearerChallenge = (resourceMetadataUrl?: string | URL): string =>
  resourceMetadataUrl === undefined ? "Bearer" : `Bearer resource_metadata="${String(resourceMetadataUrl)}"`;
