__d("WebBloksCAAUsePasskey", ["CAAWebBloksPasskeyUtils", "asyncToGeneratorRuntime", "getPasskeyCredentials"], (function(t, n, r, o, a, i, l) {
    function e(e, t) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n, r = o("CAAWebBloksPasskeyUtils").getValidatedPasskeyAssertionParams(e, t);
            if (r != null) {
                var a = r.callbacks,
                    i = a.onSuccess,
                    l = a.onError;
                if (((n = window.navigator) == null ? void 0 : n.credentials) == null) {
                    o("CAAWebBloksPasskeyUtils").onError(e, l, o("CAAWebBloksPasskeyUtils").PasskeyErrorCodes.NOT_SUPPORTED_ERROR, "Browser does not support passkeys, window.navigator.credentials is null.");
                    return
                }
                var s = r.json;
                if (s.mediation === "conditional") {
                    var u, c = window.PublicKeyCredential,
                        d = (u = yield c == null || c.isConditionalMediationAvailable == null ? void 0 : c.isConditionalMediationAvailable()) != null ? u : !1;
                    if (!d) return
                }
                var m = o("getPasskeyCredentials").getPasskeyCredentials();
                m.get(s).then(function(t) {
                    var n = o("CAAWebBloksPasskeyUtils").buildBloksAssertionArguments(t);
                    e.executeCatch(i.getValue(), [n.passkey_id, n.payload, n.payload_version, n.extension_results])
                }).catch(function(t) {
                    o("CAAWebBloksPasskeyUtils").onError(e, l, t.code, "Passkey assertion exception: " + t.message)
                })
            }
        }), s.apply(this, arguments)
    }
    l.default = e
}), 98)