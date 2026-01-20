__d("PolarisLogoutModal.react", ["fbt", "PolarisConfirmDialog.react", "polarisSendLogoutRequest", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.onCloseConfirm,
            a = e.onCloseConfirmLogging,
            i = e.onCloseModal,
            l = n === void 0 ? o("polarisSendLogoutRequest").sendLogoutRequest : n,
            c;
        t[0] !== l || t[1] !== a ? (c = function() {
            l != null && l(), a != null && a()
        }, t[0] = l, t[1] = a, t[2] = c) : c = t[2];
        var d = c,
            m, p;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (m = s._( /*BTDS*/ "Are you sure you want to log out of your account?"), p = s._( /*BTDS*/ "Log out"), t[3] = m, t[4] = p) : (m = t[3], p = t[4]);
        var _;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = s._( /*BTDS*/ "Log out?"), t[5] = _) : _ = t[5];
        var f;
        return t[6] !== d || t[7] !== i ? (f = u.jsx(r("PolarisConfirmDialog.react"), {
            body: m,
            confirmLabel: p,
            onClose: i,
            onConfirm: d,
            title: _
        }), t[6] = d, t[7] = i, t[8] = f) : f = t[8], f
    }
    l.default = c
}), 226)