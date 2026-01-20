__d("PolarisActivityFeedGlimmersLoadingState.react", ["CometHeroHoldTrigger.react", "IGDSGlimmer.react", "PolarisActivityFeedContext.react", "PolarisActivityFeedMainViewHeader.react", "range", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext,
        c = {
            actorGlimmer: {
                borderStartStartRadius: "x1ua1ujl",
                borderStartEndRadius: "xksyday",
                borderEndEndRadius: "xshg46c",
                borderEndStartRadius: "xlej2ay",
                flexShrink: "x2lah0s",
                height: "xn3w4p2",
                width: "x187nhsf",
                $$css: !0
            },
            firstSectionLabelGlimmer: {
                borderStartStartRadius: "xjwep3j",
                borderStartEndRadius: "x1t39747",
                borderEndEndRadius: "x1wcsgtt",
                borderEndStartRadius: "x1pczhz8",
                height: "xlup9mm",
                marginBottom: "x1yztbdb",
                marginInlineStart: "xefazk8",
                width: "x1exxlbk",
                $$css: !0
            },
            mediaGlimmer: {
                borderStartStartRadius: "xjwep3j",
                borderStartEndRadius: "x1t39747",
                borderEndEndRadius: "x1wcsgtt",
                borderEndStartRadius: "x1pczhz8",
                flexShrink: "x2lah0s",
                height: "xn3w4p2",
                marginInlineStart: "xnzr9dm",
                width: "x187nhsf",
                $$css: !0
            },
            textGlimmer: {
                borderStartStartRadius: "xjwep3j",
                borderStartEndRadius: "x1t39747",
                borderEndEndRadius: "x1wcsgtt",
                borderEndStartRadius: "x1pczhz8",
                flexGrow: "x1iyjqo2",
                height: "x1v9usgg",
                marginInlineStart: "x1diwwjn",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function d() {
        var e = o("react-compiler-runtime").c(7),
            t = u(o("PolarisActivityFeedContext.react").PolarisActivityFeedContext),
            n = t == null ? void 0 : t.placement,
            a;
        e[0] !== n ? (a = n === o("PolarisActivityFeedContext.react").ActivityFeedPlacement.SidebarNotificationsPanel && s.jsx(r("PolarisActivityFeedMainViewHeader.react"), {
            shouldLogFilterButtonImpression: !1
        }), e[0] = n, e[1] = a) : a = e[1];
        var i, l, d;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = s.jsx(r("IGDSGlimmer.react"), {
            index: 0,
            xstyle: c.firstSectionLabelGlimmer
        }), l = r("range")(1, 25).map(m), d = s.jsx(p, {}), e[2] = i, e[3] = l, e[4] = d) : (i = e[2], l = e[3], d = e[4]);
        var _;
        return e[5] !== a ? (_ = s.jsxs("div", {
            "data-testid": void 0,
            children: [a, i, l, d]
        }), e[5] = a, e[6] = _) : _ = e[6], _
    }

    function m(e) {
        return s.jsxs("div", {
            className: "x6s0dn4 x78zum5 x1y1aw1k x64bnmy xwib8y2 x13jy36j",
            children: [s.jsx(r("IGDSGlimmer.react"), {
                index: e,
                xstyle: c.actorGlimmer
            }), s.jsx(r("IGDSGlimmer.react"), {
                index: e + 1,
                xstyle: c.textGlimmer
            }), s.jsx(r("IGDSGlimmer.react"), {
                index: e + 2,
                xstyle: c.mediaGlimmer
            })]
        }, e)
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p() {
        return s.jsx(r("CometHeroHoldTrigger.react"), {
            description: "PolarisActivityFeedGlimmersLoadingState",
            hold: !0
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = d
}), 98)