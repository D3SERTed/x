__d("PolarisActivityFeedMainViewHeader.react", ["IGDSButton.react", "IGDSLazyPopoverTrigger.react", "IGDSText.react", "JSResourceForInteraction", "PolarisNavigationStrings", "PolarisUA", "gkx", "react", "react-compiler-runtime", "usePolarisActivityFeedFilterEventImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState,
        c = r("JSResourceForInteraction")("PolarisActivityFeedFilter.react").__setRef("PolarisActivityFeedMainViewHeader.react"),
        d = {
            filterButton: {
                borderStartStartRadius: "x1rl75mt",
                borderStartEndRadius: "x19t5iym",
                borderEndEndRadius: "xz7t8uv",
                borderEndStartRadius: "x13xmedi",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                paddingTop: "x889kno",
                paddingInlineEnd: "x2vl965",
                paddingBottom: "x1a8lsjc",
                paddingInlineStart: "xe2zdcy",
                ":hover_backgroundColor": "x16sv5yx",
                ":hover_color": "x1k1bblp",
                $$css: !0
            }
        };

    function m(e) {
        var t = o("react-compiler-runtime").c(14),
            n = e.hasNotificationsActivity,
            a = e.shouldLogFilterButtonImpression,
            i;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = !o("PolarisUA").isMobile() && r("gkx")("1551"), t[0] = i) : i = t[0];
        var l = i,
            d = r("usePolarisActivityFeedFilterEventImpression")("entrypoint_impression"),
            m = l && (n != null ? n : !1),
            f;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (f = {
            comments: !1,
            follows: !1,
            people_you_follow: !1,
            tags: !1,
            verified: !1
        }, t[1] = f) : f = t[1];
        var g = u(f),
            h = g[0],
            y = g[1],
            C;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (C = [], t[2] = C) : C = t[2];
        var b = u(C),
            v = b[0],
            S = b[1],
            R;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (R = {
            className: "x6s0dn4 x78zum5 x1qughib xyamay9 x64bnmy xwxc41k x13jy36j"
        }, t[3] = R) : R = t[3];
        var L;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (L = {
            className: "x2lah0s x14ju556"
        }, t[4] = L) : L = t[4];
        var E;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (E = s.jsx("div", babelHelpers.extends({
            "aria-level": "1"
        }, L, {
            role: "heading",
            children: s.jsx(r("IGDSText.react"), {
                size: "headline2",
                weight: "bold",
                children: o("PolarisNavigationStrings").NOTIFICATIONS_TEXT
            })
        })), t[5] = E) : E = t[5];
        var k;
        t[6] !== v || t[7] !== d || t[8] !== h || t[9] !== a || t[10] !== m ? (k = m && s.jsx("div", {
            className: "x2lah0s x14ju556",
            ref: a === !0 ? d : null,
            children: s.jsx(r("IGDSLazyPopoverTrigger.react"), {
                align: "start",
                popoverProps: {
                    filters: {
                        checkedFilters: h,
                        currentFilters: [v, S],
                        setFilters: y
                    },
                    onClose: _
                },
                popoverResource: c,
                position: "below",
                preloadTrigger: "button",
                children: p
            })
        }), t[6] = v, t[7] = d, t[8] = h, t[9] = a, t[10] = m, t[11] = k) : k = t[11];
        var I;
        return t[12] !== k ? (I = s.jsxs("div", babelHelpers.extends({}, R, {
            width: "50%",
            children: [E, k]
        })), t[12] = k, t[13] = I) : I = t[13], I
    }

    function p(e, t) {
        return s.jsx(r("IGDSButton.react"), {
            "data-testid": void 0,
            label: o("PolarisNavigationStrings").FILTER_TEXT,
            onClick: function(n) {
                n.stopPropagation(), n.preventDefault(), t()
            },
            ref: e,
            variant: "primary_link",
            xstyle: d.filterButton
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _() {}
    l.default = m
}), 98)