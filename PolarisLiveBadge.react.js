__d("PolarisLiveBadge.react", ["PolarisIGTheme.react", "PolarisLiveStrings", "PolarisMediaConstants", "polarisAvatarConstants", "react", "react-compiler-runtime", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = 3,
        d = 12,
        m = 18,
        p = 6,
        _ = 8;

    function f(e) {
        switch (e) {
            case o("polarisAvatarConstants").PROFILE_AVATAR_SIZE_LARGE:
                return {
                    borderRadius: 4, borderSize: 2, fontSize: 12, lineHeight: 17, paddingX: 0, paddingY: 4
                };
            case o("polarisAvatarConstants").PROFILE_AVATAR_SIZE_SMALL:
                return {
                    borderRadius: 4, borderSize: 2, fontSize: 8, lineHeight: 12, paddingX: 0, paddingY: 4
                };
            case o("polarisAvatarConstants").STORY_TRAY_AVATAR_SIZE:
                return {
                    borderRadius: 4, borderSize: 2, fontSize: 8, lineHeight: 12, paddingX: 0, paddingY: 4
                };
            case o("polarisAvatarConstants").SEARCH_AVATAR_SIZE:
                return {
                    borderRadius: 4, borderSize: 2, fontSize: 10, paddingX: 0, paddingY: 2
                };
            default:
                return {
                    borderRadius: void 0, borderSize: void 0, paddingX: void 0, paddingY: void 0
                }
        }
    }
    var g = {
        badge: {
            background: "xx8k5zg",
            borderTopWidth: "x972fbf",
            borderInlineEndWidth: "x10w94by",
            borderBottomWidth: "x1qhh985",
            borderInlineStartWidth: "x14e42zd",
            color: "x9bdzbf",
            font: "xln7xf2",
            fontSize: "xk390pu",
            fontWeight: "x1s688f",
            marginTop: "xdj266r",
            marginInlineEnd: "x14z9mp",
            marginBottom: "xat24cr",
            marginInlineStart: "x1lziwak",
            maxWidth: "x193iq5w",
            overflowX: "x6ikm8r",
            overflowY: "x10wlt62",
            paddingTop: "xexx8yu",
            paddingInlineEnd: "xyri2b",
            paddingBottom: "x18d9i69",
            paddingInlineStart: "x1c1uobl",
            textOverflow: "xlyipyv",
            userSelect: "x87ps6o",
            verticalAlign: "x11njtxf",
            whiteSpace: "xuxw1ft",
            $$css: !0
        },
        badgeRefresh: {
            background: "xe3efcm",
            $$css: !0
        },
        badgeRefreshGradient: {
            background: "xbgyjed",
            $$css: !0
        },
        closeFriends: {
            background: "x1fphayv",
            $$css: !0
        },
        internal: {
            background: "x1hz3vg4",
            $$css: !0
        },
        practice: {
            background: "x1cr7w2r",
            $$css: !0
        },
        subscribers: {
            background: "x1uykjbx",
            $$css: !0
        }
    };

    function h(t) {
        var n = o("react-compiler-runtime").c(14),
            a = t.borderRadius,
            i = t.borderSize,
            l = t.fontSize,
            s = t.internal,
            f = t.isViewer,
            h = t.lineHeight,
            y = t.paddingX,
            C = t.paddingY,
            b = t.visibility,
            v = a === void 0 ? c : a,
            S = i === void 0 ? 0 : i,
            R = l === void 0 ? d : l,
            L = s === void 0 ? !1 : s,
            E = f === void 0 ? !1 : f,
            k = h === void 0 ? m : h,
            I = y === void 0 ? p : y,
            T = C === void 0 ? _ : C,
            D = b === void 0 ? null : b,
            x;
        n[0] !== L || n[1] !== E || n[2] !== D ? (x = (e || (e = r("stylex")))(g.badge, !E && g.badgeRefresh, E && g.badgeRefreshGradient, L && g.internal, D === o("PolarisMediaConstants").MediaVisibility.FAN_CLUB && g.subscribers, D === o("PolarisMediaConstants").MediaVisibility.REHEARSAL && g.practice, D === o("PolarisMediaConstants").MediaVisibility.CLOSE_FRIENDS && g.closeFriends), n[0] = L, n[1] = E, n[2] = D, n[3] = x) : x = n[3];
        var $ = S + "px " + o("PolarisIGTheme.react").useThemeColor("ig-primary-background") + " solid",
            P = k + "px",
            N = I + "px " + T + "px",
            M;
        n[4] !== v || n[5] !== R || n[6] !== $ || n[7] !== P || n[8] !== N ? (M = {
            border: $,
            borderRadius: v,
            fontSize: R,
            lineHeight: P,
            padding: N
        }, n[4] = v, n[5] = R, n[6] = $, n[7] = P, n[8] = N, n[9] = M) : M = n[9];
        var w = L ? o("PolarisLiveStrings").WORK_STRING : D === o("PolarisMediaConstants").MediaVisibility.REHEARSAL ? o("PolarisLiveStrings").PRACTICE_STRING : o("PolarisLiveStrings").LIVE_STRING,
            A;
        return n[10] !== x || n[11] !== M || n[12] !== w ? (A = u.jsx("span", {
            className: x,
            "data-testid": void 0,
            style: M,
            children: w
        }), n[10] = x, n[11] = M, n[12] = w, n[13] = A) : A = n[13], A
    }
    l.getLiveBadgeSize = f, l.LiveBadge = h
}), 98)