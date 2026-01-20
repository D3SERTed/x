__d("PolarisTooManyAccountsDialog.react", ["fbt", "PolarisConfirmDialog.react", "PolarisGenericStrings", "PolarisOneTapLogin", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.onClose,
            a = e.onConfirm,
            i = d,
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = i(), t[0] = l) : l = t[0];
        var c;
        t[1] !== a ? (c = a != null ? s._( /*BTDS*/ "Edit Accounts") : void 0, t[1] = a, t[2] = c) : c = t[2];
        var m = a != null ? a : void 0,
            p;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (p = s._( /*BTDS*/ "Can't Add Account"), t[3] = p) : p = t[3];
        var _;
        return t[4] !== n || t[5] !== c || t[6] !== m ? (_ = u.jsx(r("PolarisConfirmDialog.react"), {
            body: l,
            cancelLabel: o("PolarisGenericStrings").OK_TEXT,
            confirmLabel: c,
            onClose: n,
            onConfirm: m,
            title: p
        }), t[4] = n, t[5] = c, t[6] = m, t[7] = _) : _ = t[7], _
    }

    function d() {
        return o("PolarisOneTapLogin").TOO_MANY_ACCOUNTS_TEXT
    }
    l.default = c
}), 226)