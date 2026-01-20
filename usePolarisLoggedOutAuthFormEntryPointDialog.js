__d("usePolarisLoggedOutAuthFormEntryPointDialog", ["PolarisLoggedOutAuthFormDialog.entrypoint", "PolarisLoggedOutAuthFormDialogGlimmer.react", "PolarisLoggedOutDesktopLandingDialogGlimmer.react", "react", "react-compiler-runtime", "useIGDSEntryPointDialog", "usePolarisLoggedOutDialogOnOpenCloseHandlers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        return p(e, c)
    }

    function c(e) {
        return s.jsx(r("PolarisLoggedOutAuthFormDialogGlimmer.react"), {
            onClose: e
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        return p(e, m)
    }

    function m(e) {
        return s.jsx(r("PolarisLoggedOutDesktopLandingDialogGlimmer.react"), {
            onClose: e
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e, t) {
        var n = o("react-compiler-runtime").c(8),
            a;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {}, n[0] = a) : a = n[0];
        var i = r("useIGDSEntryPointDialog")(r("PolarisLoggedOutAuthFormDialog.entrypoint"), a, e, t),
            l = i[0],
            s = i[4],
            u = r("usePolarisLoggedOutDialogOnOpenCloseHandlers")(!0),
            c = u[0],
            d = u[1],
            m;
        n[1] !== d || n[2] !== c || n[3] !== l ? (m = function(t, n) {
            var e = t.contentReportingLink,
                r = t.nextUrl,
                o = t.source;
            c({
                contentReportingLink: e,
                nextUrl: r,
                source: o
            }), l(t, function() {
                n == null || n(), d()
            })
        }, n[1] = d, n[2] = c, n[3] = l, n[4] = m) : m = n[4];
        var p;
        return n[5] !== s || n[6] !== m ? (p = [m, s], n[5] = s, n[6] = m, n[7] = p) : p = n[7], p
    }
    l.usePolarisLoggedOutAuthFormEntryPointDialog = u, l.usePolarisLoggedOutAuthFormLandingEntryPointDialog = d
}), 98)