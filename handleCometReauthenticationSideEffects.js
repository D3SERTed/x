__d("handleCometReauthenticationSideEffects", ["FBLogger", "FXUtils", "InteractionTracing", "ReauthenticationErrorCodes", "SecuredActionUtils", "cr:27369", "cr:3096", "cr:5888", "err", "json-bigint", "justknobx", "securedActionTriggerChallenge"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("json-bigint")({
            storeAsString: !0
        }),
        s = new Set,
        u = new Set;

    function c() {
        var e = r("err")(o("SecuredActionUtils").SECURED_ACTION_REAUTH_CANCELED_ERROR.toString());
        e.type = "info";
        for (var t of u) {
            var n = t.onError;
            n(e)
        }
    }

    function d() {
        for (var e of u) {
            var t = e.onSuccess;
            t()
        }
    }

    function m(t) {
        try {
            var n = e.parse(t);
            return n.account_type = o("FXUtils").getPlatformNameFromMAEntAccountType(n.account_type), n
        } catch (e) {
            e instanceof Error && r("FBLogger")("secured_action").catching(e)
        }
        return {
            account_id: "",
            challenge_type: "password",
            sensitive_action: null
        }
    }

    function p(e, t, a) {
        var i, l, p = e == null ? void 0 : e.source,
            _ = (i = (l = p == null ? void 0 : p.errorCode) != null ? l : p == null ? void 0 : p.code) != null ? i : p == null ? void 0 : p.error;
        if (r("justknobx")._("4146")) {
            if (!o("ReauthenticationErrorCodes").isReauthenticationErrorCode(_)) return !1
        } else if (typeof _ != "number" || !o("SecuredActionUtils").isChallengeRequired(_)) return !1;
        if (r("InteractionTracing").getPendingInteractions().forEach(function(e) {
                var t, n = (t = e.getTrace()) == null ? void 0 : t.tracePolicy;
                n === "bizweb.pageIGLinking.startLinking" && e.forceCompleteTrace()
            }), u.add({
                onError: a,
                onSuccess: t
            }), s.has(_)) return !0;
        s.add(_);
        var f = function() {
                s.delete(_), u.clear()
            },
            g = n("cr:5888") == null ? void 0 : n("cr:5888")({
                error: e,
                onCleanup: f,
                onError: c,
                onSuccess: d
            });
        if (g === !0) return !0;
        var h = n("cr:27369") == null ? void 0 : n("cr:27369")({
            error: e,
            onCleanup: f,
            onError: c,
            onSuccess: d
        });
        if (h === !0) return !0;
        var y = n("cr:3096") == null ? void 0 : n("cr:3096")({
            error: e,
            onCleanup: f,
            onError: c,
            onSuccess: d
        });
        if (y === !0) return !0;
        try {
            var C, b = m((C = p == null ? void 0 : p.description) != null ? C : "");
            r("securedActionTriggerChallenge")(b, {
                onExit: function() {
                    c(), f()
                },
                onSuccess: function() {
                    d(), f()
                }
            })
        } catch (e) {
            if (s.delete(_), e instanceof Error) throw r("FBLogger")("secured_action").mustfixThrow("Something when wrong while triggering the dialog: %s", e.message);
            return !1
        }
        return !0
    }
    l.default = p
}), 98)