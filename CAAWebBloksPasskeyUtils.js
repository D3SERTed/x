__d("CAAWebBloksPasskeyUtils", ["$InternalEnum", "WebAuthN"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "Meta",
        s = 6e4,
        u = n("$InternalEnum")({
            NOT_ALLOWED_ERROR: 0,
            CONSTRAINT_ERROR: 1,
            INVALID_STATE_ERROR: 2,
            NOT_SUPPORTED_ERROR: 3,
            SECURITY_ERROR: 4,
            ABORT_ERROR: 5,
            UNKNOWN_ERROR: 6
        });

    function c(t, n) {
        var r, a, i, l, u, c, d, p, _ = n.getExpression("on_success"),
            g = n.getExpression("on_error"),
            h = n.getExpression("on_cancel"),
            y = JSON.parse((r = n.get("additional_params")) != null ? r : "{}");
        if (g == null) return null;
        if (_ == null) return m(t, "on_success", g), null;
        if (h == null) return m(t, "on_cancel", g), null;
        var C = n.get("prf_input_first");
        if (C == null) {
            var b = (a = n.get("rp_id")) != null ? a : (i = y.rp) == null ? void 0 : i.id;
            if (b == null) return m(t, "rp_id", g), null;
            var v = (l = n.get("challenge")) != null ? l : y.challenge;
            if (v == null) return m(t, "challenge", g), null;
            var S = n.get("userid");
            if (S == null) return m(t, "userid", g), null;
            var R = n.get("username");
            if (R == null) return m(t, "username", g), null;
            var L = o("WebAuthN").encodeCredentials(y.excludeCredentials),
                E = (u = (c = n.get("enable_device_key_signature_ext")) == null ? void 0 : c.valueOf()) != null ? u : !1,
                k = (d = (p = n.get("prefer_immediately_available_credentials")) == null ? void 0 : p.valueOf()) != null ? d : !1,
                I = {
                    challenge: f(v)
                },
                T = o("WebAuthN").string2buffer(JSON.stringify(I)),
                D = {
                    publicKey: {
                        attestation: "none",
                        authenticatorSelection: {
                            residentKey: "preferred",
                            userVerification: "required"
                        },
                        challenge: T,
                        excludeCredentials: L,
                        pubKeyCredParams: [{
                            alg: -7,
                            type: "public-key"
                        }, {
                            alg: -257,
                            type: "public-key"
                        }],
                        rp: {
                            id: b,
                            name: e
                        },
                        timeout: s,
                        user: {
                            displayName: R,
                            id: o("WebAuthN").string2buffer(S.toString()),
                            name: R
                        }
                    }
                };
            return {
                callbacks: {
                    onCancel: h,
                    onError: g,
                    onSuccess: _
                },
                extensions: {
                    enable_device_key_signature_ext: E,
                    prefer_immediately_available_credentials: k
                },
                json: D
            }
        }
    }

    function d(e, t) {
        var n, r, a, i, l, u, c, d, p, _ = t.getExpression("on_success"),
            f = t.getExpression("on_error"),
            g = t.getExpression("on_cancel"),
            h = JSON.parse((n = t.get("additional_params")) != null ? n : "{}");
        if (f == null) return null;
        if (_ == null) return m(e, "on_success", f), null;
        if (g == null) return m(e, "on_cancel", f), null;
        var y = (r = t.get("rpid")) != null ? r : (a = h.rp) == null ? void 0 : a.id;
        if (y == null) return m(e, "rpid", f), null;
        var C = (i = t.get("challenge")) != null ? i : h.challenge;
        if (C == null) return m(e, "challenge", f), null;
        var b = (l = (u = t.get("enable_device_key_signature_ext")) == null ? void 0 : u.valueOf()) != null ? l : !1,
            v = (c = (d = t.get("prefer_immediately_available_credentials")) == null ? void 0 : d.valueOf()) != null ? c : !1,
            S = h.mediation,
            R = o("WebAuthN").string2buffer(C),
            L = (p = h.userVerification) != null ? p : "preferred",
            E = o("WebAuthN").encodeCredentials(h.allowCredentials),
            k = {
                publicKey: {
                    challenge: R,
                    timeout: s,
                    rpId: y,
                    userVerification: L,
                    allowCredentials: E
                },
                mediation: S
            };
        return {
            callbacks: {
                onSuccess: _,
                onError: f,
                onCancel: g
            },
            json: k,
            extensions: {
                prefer_immediately_available_credentials: v,
                enable_device_key_signature_ext: b
            }
        }
    }

    function m(e, t, n) {
        var r = "Missing required parameter " + t;
        e.executeCatch(n.getValue(), [1, r])
    }

    function p(e) {
        var t = {
                authenticatorAttachment: e.authenticatorAttachment,
                id: e.id,
                raw_id: o("WebAuthN").bufferEncode(e.rawId),
                response: {
                    attestationObject: o("WebAuthN").bufferEncode(e.response.attestationObject),
                    clientDataJSON: o("WebAuthN").bufferEncode(e.response.clientDataJSON)
                },
                type: e.type
            },
            n = f(JSON.stringify(t));
        return {
            extension_results: f(JSON.stringify(e.clientExtensionResults)),
            passkey_id: e.id,
            payload: n,
            payload_version: "web"
        }
    }

    function _(e) {
        var t = f(JSON.stringify(e.toJSON == null ? void 0 : e.toJSON())),
            n = f(JSON.stringify(e.getClientExtensionResults()));
        return {
            passkey_id: e.id,
            payload: t,
            payload_version: "web",
            extension_results: n
        }
    }

    function f(e) {
        var t = btoa(e);
        return t.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    }

    function g(e, t, n, r) {
        var o = u.isValid(n) ? n : u.UNKNOWN_ERROR;
        e.executeCatch(t.getValue(), [o, r])
    }
    l.PasskeyErrorCodes = u, l.getValidatedPasskeyRegistrationParams = c, l.getValidatedPasskeyAssertionParams = d, l.reportMissingParameter = m, l.buildBloksRegistrationArguments = p, l.buildBloksAssertionArguments = _, l.base64UrlEncode = f, l.onError = g
}), 98)