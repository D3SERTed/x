__d("PolarisFaceSwarm.next.react", ["CometErrorBoundary.react", "CometPressable.react", "IGDSBox.react", "IGDSConstants", "PolarisUserAvatar.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            avatar: {
                boxSizing: "x1afcbsf",
                $$css: !0
            },
            avatarContainer: {
                alignItems: "x6s0dn4",
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                display: "x78zum5",
                justifyContent: "xl56j7k",
                position: "x10l6tqk",
                $$css: !0
            },
            clusterContainer: {
                minHeight: "xuxxueq",
                minWidth: "xznra1h",
                position: "x1n2onr6",
                $$css: !0
            },
            opaqueBorder: {
                borderTopColor: "x1yhmmig",
                borderInlineEndColor: "xpcrz0c",
                borderBottomColor: "xyb01ml",
                borderInlineStartColor: "x1vpptxl",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "xamhcws",
                borderInlineEndWidth: "x1alpsbp",
                borderBottomWidth: "xlxy82",
                borderInlineStartWidth: "xyumdvf",
                $$css: !0
            },
            transparentBorder: {
                backgroundColor: "xjbqb8w",
                borderTopColor: "x1v8p93f",
                borderInlineEndColor: "x1o3jo1z",
                borderBottomColor: "x16stqrj",
                borderInlineStartColor: "xv5lvn5",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "xamhcws",
                borderInlineEndWidth: "x1alpsbp",
                borderBottomWidth: "xlxy82",
                borderInlineStartWidth: "xyumdvf",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e.avatarSize,
            a = e.border,
            i = e.onClick,
            l = e.ref,
            c = e.userProfilePicUrls,
            m = a === void 0 ? "opaque" : a,
            p;
        t[0] !== n ? (p = function(t, o) {
            var e = Math.min(o, 4),
                a = n != null ? r("IGDSConstants").AVATAR_SIZES[n] : r("IGDSConstants").AVATAR_SIZES.XXL;
            if (e === 1) return {
                position: {
                    x: 3,
                    y: 5
                },
                size: a
            };
            if (e === 2) {
                var i = [{
                        x: 0,
                        y: 35
                    }, {
                        x: 60,
                        y: 25
                    }],
                    l = [r("IGDSConstants").AVATAR_SIZES.large, r("IGDSConstants").AVATAR_SIZES.medium];
                return {
                    position: i[t] || i[i.length - 1],
                    size: l[t]
                }
            }
            if (e === 3) {
                var s = [{
                        x: 5,
                        y: 5
                    }, {
                        x: 55,
                        y: 5
                    }, {
                        x: 20,
                        y: 50
                    }],
                    u = [r("IGDSConstants").AVATAR_SIZES.facepile, r("IGDSConstants").AVATAR_SIZES.medium, r("IGDSConstants").AVATAR_SIZES.large];
                return {
                    position: s[t] || s[s.length - 1],
                    size: u[t]
                }
            }
            var c = [{
                    x: 0,
                    y: 10
                }, {
                    x: 45,
                    y: 0
                }, {
                    x: 15,
                    y: 50
                }, {
                    x: 75,
                    y: 45
                }],
                d = [r("IGDSConstants").AVATAR_SIZES.facepile, r("IGDSConstants").AVATAR_SIZES.medium, r("IGDSConstants").AVATAR_SIZES.large, r("IGDSConstants").AVATAR_SIZES.small];
            return {
                position: c[t] || c[c.length - 1],
                size: d[t]
            }
        }, t[0] = n, t[1] = p) : p = t[1];
        var _ = p;
        if (c.length === 0) return null;
        var f;
        if (t[2] !== m || t[3] !== _ || t[4] !== i || t[5] !== c) {
            var g;
            t[7] !== m || t[8] !== _ || t[9] !== i || t[10] !== c.length ? (g = function(t, n) {
                var e = _(n, c.length),
                    o = e.position,
                    a = e.size,
                    l = {
                        left: o.x + "px",
                        top: o.y + "px",
                        zIndex: c.length - n
                    };
                return s.jsx(r("CometPressable.react"), {
                    onPress: i,
                    style: l,
                    xstyle: u.avatarContainer,
                    children: s.jsx(r("CometErrorBoundary.react"), {
                        fallback: d,
                        type: "warn",
                        children: s.jsx(r("PolarisUserAvatar.react"), {
                            isLink: !1,
                            profilePictureUrl: t,
                            size: a,
                            xstyle: [u.avatar, m === "opaque" && u.opaqueBorder, m === "transparent" && u.transparentBorder]
                        })
                    })
                }, n + t)
            }, t[7] = m, t[8] = _, t[9] = i, t[10] = c.length, t[11] = g) : g = t[11], f = c.slice(0, 4).map(g), t[2] = m, t[3] = _, t[4] = i, t[5] = c, t[6] = f
        } else f = t[6];
        var h;
        return t[12] !== l || t[13] !== f ? (h = s.jsx(r("IGDSBox.react"), {
            containerRef: l,
            xstyle: u.clusterContainer,
            children: f
        }), t[12] = l, t[13] = f, t[14] = h) : h = t[14], h
    }

    function d(e) {
        return s.jsx(s.Fragment, {})
    }
    l.default = c
}), 98)