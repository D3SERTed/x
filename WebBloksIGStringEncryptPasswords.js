__d("WebBloksIGStringEncryptPasswords", ["PolarisEncryptionHelper", "Promise", "WebBloksScriptDebuggingUtils", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, a, i, l) {
        var s = {
            requestUUID: r("uuidv4")()
        };
        (e || (e = n("Promise"))).allSettled([o("PolarisEncryptionHelper").encrypt(i, s), o("PolarisEncryptionHelper").encrypt(l, s)]).then(function(e) {
            t.execute(a, [e[0].value, e[1].value])
        }).catch(function(e) {
            return o("WebBloksScriptDebuggingUtils").logScriptError(t.bloksContext.objectSet, e, a, t)
        })
    }
    l.default = s
}), 98)