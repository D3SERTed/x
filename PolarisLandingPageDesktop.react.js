__d("PolarisLandingPageDesktop.react", ["IGDSToasterProvider.react", "PolarisAuthFormCard.react", "PolarisLandingPageModals.react", "PolarisLandingPageWrapper.react", "PolarisPhoneHero.react", "PolarisQPConstants", "PolarisQPManagerDeferred.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u() {
        var e = o("react-compiler-runtime").c(2),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = s.jsx(r("PolarisQPManagerDeferred.react"), {
            slot: o("PolarisQPConstants").SLOTS.landing
        }), e[0] = t) : t = e[0];
        var n;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = s.jsxs(s.Fragment, {
            children: [t, s.jsx(r("PolarisLandingPageWrapper.react"), {
                children: s.jsxs(r("IGDSToasterProvider.react"), {
                    children: [s.jsx(r("PolarisPhoneHero.react"), {}), s.jsx(r("PolarisAuthFormCard.react"), {
                        hideAppUpsells: !0,
                        hideBorder: !0,
                        showNetzDGReportLink: !0
                    })]
                })
            }), s.jsx(r("PolarisLandingPageModals.react"), {})]
        }), e[1] = n) : n = e[1], n
    }
    l.default = u
}), 98)