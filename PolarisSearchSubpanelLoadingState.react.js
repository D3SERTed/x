__d("PolarisSearchSubpanelLoadingState.react", ["IGDSBox.react", "IGDSDivider.react", "IGDSGlimmer.react", "PolarisSearchResultsListWrapper.next.react", "PolarisSearchResultsLoadingState.next.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            searchBox: {
                borderStartStartRadius: "x1obq294",
                borderStartEndRadius: "x5a5i1n",
                borderEndEndRadius: "xde0f50",
                borderEndStartRadius: "x15x8krk",
                height: "x1vqgdyp",
                $$css: !0
            }
        };

    function c() {
        var e = o("react-compiler-runtime").c(3),
            t, n;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = s.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            marginEnd: 4,
            marginStart: 4,
            children: s.jsx(r("IGDSGlimmer.react"), {
                index: 0,
                xstyle: u.searchBox
            })
        }), n = s.jsx(r("IGDSDivider.react"), {}), e[0] = t, e[1] = n) : (t = e[0], n = e[1]);
        var a;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = s.jsxs(s.Fragment, {
            children: [t, n, s.jsx(r("PolarisSearchResultsListWrapper.next.react"), {
                children: s.jsx(r("PolarisSearchResultsLoadingState.next.react"), {
                    includeHeaders: !0,
                    paddingX: 6
                })
            })]
        }), e[2] = a) : a = e[2], a
    }
    l.default = c
}), 98)