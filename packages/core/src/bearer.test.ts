import { describe, expect, it } from "vitest";
import { bearerChallenge, bearerPrincipals } from "./bearer.js";
import { SyrinxError } from "./errors.js";

const request = (authorization?: string) =>
  new Request("http://localhost/api", authorization ? { headers: { authorization } } : {});

describe("bearerPrincipals", () => {
  const authenticate = bearerPrincipals({ ok: { id: "u1", scopes: ["a"] } });

  it("maps a known token to its principal and no header to anonymous", () => {
    expect(authenticate(request("Bearer ok"))).toEqual({ id: "u1", scopes: ["a"] });
    expect(authenticate(request())).toBeUndefined();
  });

  it("refuses unknown tokens, inherited names included", () => {
    for (const token of ["nope", "toString", "__proto__", "constructor", "hasOwnProperty"]) {
      expect(() => authenticate(request(`Bearer ${token}`)), token).toThrow(SyrinxError);
    }
  });
});

describe("bearerChallenge", () => {
  it("points at protected resource metadata when given", () => {
    expect(bearerChallenge()).toBe("Bearer");
    expect(bearerChallenge(new URL("https://api.test/.well-known/oauth-protected-resource"))).toBe(
      'Bearer resource_metadata="https://api.test/.well-known/oauth-protected-resource"',
    );
  });
});
