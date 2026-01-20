__d("PolarisSearchResultsLoadingState.next.react", ["IGDSBox.react", "IGDSGlimmer.react", "IGDSListItemPlaceholder.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            results: {
                height: "x1qx5ct2",
                width: "xo5x3gg",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.includeHeaders,
            a = e.paddingX,
            i = n === void 0 ? !1 : n,
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
            className: "x5yr21d x1odjw0f"
        }, t[0] = l) : l = t[0];
        var c;
        t[1] !== i || t[2] !== a ? (c = i && s.jsx(r("IGDSBox.react"), {
            alignItems: "end",
            direction: "row",
            display: "flex",
            justifyContent: "between",
            paddingX: a,
            children: s.jsx("div", {
                className: "x1yztbdb x1anpbxc xgwh59n xes31u1",
                children: s.jsx(r("IGDSGlimmer.react"), {
                    index: 1,
                    xstyle: u.results
                })
            })
        }), t[1] = i, t[2] = a, t[3] = c) : c = t[3];
        var d;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (d = {
            className: "x9f619 x5yr21d x10wlt62"
        }, t[4] = d) : d = t[4];
        var m;
        t[5] !== a ? (m = Array(20).fill(0).map(function(e, t) {
            return s.jsx(r("IGDSListItemPlaceholder.react"), {
                fullWidth: !0,
                index: t,
                paddingX: a,
                size: "medium"
            }, "polaris_search_result_list_placeholder-" + t)
        }), t[5] = a, t[6] = m) : m = t[6];
        var p;
        t[7] !== m ? (p = s.jsx("div", babelHelpers.extends({}, d, {
            children: m
        })), t[7] = m, t[8] = p) : p = t[8];
        var _;
        return t[9] !== c || t[10] !== p ? (_ = s.jsxs("div", babelHelpers.extends({}, l, {
            children: [c, p]
        })), t[9] = c, t[10] = p, t[11] = _) : _ = t[11], _
    }
    l.default = c
}), 98)