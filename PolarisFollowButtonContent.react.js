__d("PolarisFollowButtonContent.react", ["IGDSBox.react", "IGDSUserFollowPrismOutline24Icon.react", "IGDSUserFollowingPrismFilled24Icon.react", "PolarisProfileStrings", "PolarisRelationshipTypes", "polarisRelationshipSelectors.react", "react", "react-compiler-runtime", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.relationship,
            a = e.useFollowBack,
            i = e.useFollowIcon,
            l = e.useIcon,
            u = l === void 0 ? !1 : l,
            c = o("polarisRelationshipSelectors.react").isBlockedByViewer(n),
            d = o("polarisRelationshipSelectors.react").followsViewer(n),
            m = o("polarisRelationshipSelectors.react").getFollowedByViewer(n);
        if (c) return o("PolarisProfileStrings").UNBLOCK_STRING;
        switch (m.state) {
            case o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING: {
                var p;
                return t[0] !== u ? (p = u === !0 ? s.jsx(r("IGDSBox.react"), {
                    alignItems: "center",
                    height: 18,
                    justifyContent: "center",
                    position: "relative",
                    children: s.jsx(r("IGDSUserFollowingPrismFilled24Icon.react"), {
                        alt: "",
                        color: "web-always-white",
                        size: 20
                    })
                }) : o("PolarisProfileStrings").FOLLOWING_STRING, t[0] = u, t[1] = p) : p = t[1], p
            }
            case o("PolarisRelationshipTypes").FOLLOW_STATUS_PRIVATE_REQUESTED:
                return o("PolarisProfileStrings").REQUESTED_STRING;
            case o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING: {
                var _ = d && a ? o("PolarisProfileStrings").FOLLOW_BACK_STRING : o("PolarisProfileStrings").FOLLOW_STRING;
                if (!i) return _;
                var f, g;
                t[2] === Symbol.for("react.memo_cache_sentinel") ? (f = {
                    className: "x6s0dn4 x78zum5"
                }, g = s.jsx("span", {
                    className: "x1db2dqx",
                    children: s.jsx(r("IGDSUserFollowPrismOutline24Icon.react"), {
                        alt: "",
                        color: "web-always-white",
                        size: 20
                    })
                }), t[2] = f, t[3] = g) : (f = t[2], g = t[3]);
                var h;
                return t[4] !== _ ? (h = s.jsxs("div", babelHelpers.extends({}, f, {
                    children: [g, _]
                })), t[4] = _, t[5] = h) : h = t[5], h
            }
            default:
                return r("vulture")("DWPW4TFIukSTLM3gumrX76zZ9d8="), null
        }
    }
    l.default = u
}), 98)