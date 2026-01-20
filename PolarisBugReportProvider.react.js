__d("PolarisBugReportProvider.react", ["CometPlaceholder.react", "JSResourceForInteraction", "PolarisBugReportContext.react", "PolarisBugReportSelectors", "PolarisLoadingModal.react", "PolarisReactRedux.react", "PolarisShakeListener", "PolarisUA", "cr:13733", "getPolarisKeyCommandConfig", "hasPolarisBugReporting", "lazyLoadComponent", "polarisCanRageShake", "react", "react-compiler-runtime", "useGlobalKeyCommands", "usePolarisIsOnDirectPage", "usePolarisViewer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useMemo,
        m = u.useState,
        p = r("lazyLoadComponent")(r("JSResourceForInteraction")("PolarisBugReportModal.react").__setRef("PolarisBugReportProvider.react"));

    function _(e) {
        var t = o("react-compiler-runtime").c(17),
            a = e.children,
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
            isOpen: !1,
            source: null
        }, t[0] = l) : l = t[0];
        var u = m(l),
            d = u[0],
            _ = u[1],
            g = r("usePolarisIsOnDirectPage")(),
            h = d.isOpen,
            y = d.source,
            C;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (C = r("hasPolarisBugReporting")(), t[1] = C) : C = t[1];
        var b = C,
            v;
        if (t[2] === Symbol.for("react.memo_cache_sentinel")) {
            var S = o("getPolarisKeyCommandConfig").getPolarisKeyCommandConfig("global", "toggleBugReport", function() {
                return _({
                    isOpen: !0,
                    source: "keyboard_shortcut"
                })
            });
            v = [S], t[2] = v
        } else v = t[2];
        var R = v;
        r("useGlobalKeyCommands")(b ? R : null);
        var L, E;
        t[3] !== h ? (L = function() {
            if (!(!b || !o("PolarisUA").isMobile() || !o("polarisCanRageShake").canRageShake())) {
                var e = function() {
                        if (!h) {
                            var e = confirm("Rage shake! Want to report a bug? Don't forget to take a screenshot.");
                            e && _({
                                isOpen: !0,
                                source: "rage_shake"
                            })
                        }
                    },
                    t = new(r("PolarisShakeListener"));
                return t.start(e), (function() {
                    t.stop()
                })
            }
        }, E = [b, h], t[3] = h, t[4] = L, t[5] = E) : (L = t[4], E = t[5]), c(L, E);
        var k = r("usePolarisViewer")(),
            I = o("PolarisReactRedux.react").useSelector(f),
            T;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (T = {
            canUseBugReport: r("hasPolarisBugReporting")(),
            openModal: function(t) {
                _({
                    isOpen: !0,
                    source: t
                })
            }
        }, t[6] = T) : T = t[6];
        var D = T,
            x;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (x = n("cr:13733") && s.jsx(n("cr:13733"), {}), t[7] = x) : x = t[7];
        var $;
        t[8] !== I || t[9] !== h || t[10] !== g || t[11] !== y || t[12] !== k ? ($ = h && s.jsx(r("CometPlaceholder.react"), {
            fallback: s.jsx(r("PolarisLoadingModal.react"), {}),
            name: i.id,
            children: p && s.jsx(p, {
                additionalData: I,
                onClose: function() {
                    _({
                        isOpen: !1,
                        source: null
                    })
                },
                source: y,
                variant: g ? "direct" : null,
                viewer: k
            })
        }), t[8] = I, t[9] = h, t[10] = g, t[11] = y, t[12] = k, t[13] = $) : $ = t[13];
        var P;
        return t[14] !== a || t[15] !== $ ? (P = s.jsxs(o("PolarisBugReportContext.react").PolarisBugReportContext.Provider, {
            value: D,
            children: [a, x, $]
        }), t[14] = a, t[15] = $, t[16] = P) : P = t[16], P
    }

    function f(e) {
        return o("PolarisBugReportSelectors").bugReportAdditionalDataSelector(e)
    }
    l.default = _
}), 98)