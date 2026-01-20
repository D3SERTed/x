__d("usePolarisLoggedOutAppSheetEntryPointDialog", ["PolarisLoggedOutAppSheetDialog.entrypoint", "PolarisLoggedOutAppSheetDialogGlimmer.react", "react", "react-compiler-runtime", "useIGDSEntryPointDialog", "usePolarisMinimalContent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(5),
            n = o("usePolarisMinimalContent").usePolarisMinimalContent(),
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {}, t[0] = a) : a = t[0];
        var i = r("useIGDSEntryPointDialog")(r("PolarisLoggedOutAppSheetDialog.entrypoint"), a, e, c),
            l = i[0],
            s = i[4];
        if (!n) {
            var u;
            return t[1] === Symbol.for("react.memo_cache_sentinel") ? (u = [null, null], t[1] = u) : u = t[1], u
        }
        var d;
        return t[2] !== s || t[3] !== l ? (d = [l, s], t[2] = s, t[3] = l, t[4] = d) : d = t[4], d
    }

    function c(e) {
        return s.jsx(r("PolarisLoggedOutAppSheetDialogGlimmer.react"), {
            onClose: e
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = u
}), 98)