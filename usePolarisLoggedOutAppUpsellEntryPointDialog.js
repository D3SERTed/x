__d("usePolarisLoggedOutAppUpsellEntryPointDialog", ["PolarisLoggedOutAppUpsellDialog.entrypoint", "PolarisLoggedOutAppUpsellDialogGlimmer.react", "react", "react-compiler-runtime", "useIGDSEntryPointDialog", "usePolarisLoggedOutAppUpsell"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e, t) {
        var n = o("react-compiler-runtime").c(4),
            a = r("usePolarisLoggedOutAppUpsell")(),
            i = r("useIGDSEntryPointDialog")(r("PolarisLoggedOutAppUpsellDialog.entrypoint"), e, t, c),
            l = i[0],
            s = i[4];
        if (!a) {
            var u;
            return n[0] === Symbol.for("react.memo_cache_sentinel") ? (u = [null, null], n[0] = u) : u = n[0], u
        }
        var d;
        return n[1] !== s || n[2] !== l ? (d = [l, s], n[1] = s, n[2] = l, n[3] = d) : d = n[3], d
    }

    function c(e) {
        return s.jsx(r("PolarisLoggedOutAppUpsellDialogGlimmer.react"), {
            onClose: e
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = u
}), 98)