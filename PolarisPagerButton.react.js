__d("PolarisPagerButton.react", ["cx", "Locale", "PolarisGenericStrings", "PolarisIGTheme.react", "PolarisUA", "keyMirror", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = r("keyMirror")({
            next: null,
            previous: null
        }),
        d = r("keyMirror")({
            creation: null,
            default: null,
            guides: null,
            notes: null,
            pdp: null,
            sidecar: null,
            stories: null,
            stories_v2: null,
            supershare: null
        });

    function m(e) {
        var t = o("react-compiler-runtime").c(21),
            n = e.direction,
            r = e.enabled,
            a = e.onClick,
            i = e.variant,
            l = i === void 0 ? d.default : i,
            s = o("PolarisIGTheme.react").useTheme(),
            m;
        t[0] !== s ? (m = s.getTheme(), t[0] = s, t[1] = m) : m = t[1];
        var _ = m === o("PolarisIGTheme.react").IGTheme.Dark,
            f = n === c.previous,
            g = n === c.next,
            h = l === d.creation,
            y = l === d.default,
            C = l === d.sidecar,
            b = l === d.stories || l === d.stories_v2,
            v = l === d.guides,
            S = l === d.pdp,
            R = l === d.stories_v2,
            L = l === d.notes,
            E = l === d.supershare,
            k = p,
            I = y || E,
            T = b || h || I && _ || L,
            D;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (D = o("Locale").isRTL(), t[2] = D) : D = t[2];
        var x = D,
            $ = f && !x || g && x,
            P = g && !x || f && x,
            N;
        return t[3] !== I || t[4] !== r || t[5] !== _ || t[6] !== y || t[7] !== v || t[8] !== g || t[9] !== L || t[10] !== S || t[11] !== f || t[12] !== C || t[13] !== b || t[14] !== R || t[15] !== E || t[16] !== T || t[17] !== a || t[18] !== $ || t[19] !== P ? (N = r ? u.jsx("button", {
            "aria-label": f ? o("PolarisGenericStrings").GO_BACK : o("PolarisGenericStrings").NEXT,
            className: (y ? "_a9_u" : "") + (f ? " _afxv" : "") + (g ? " _afxw" : "") + (f || g ? " _al46" : "") + (T && !R ? " _aahj" : "") + (v && o("PolarisUA").isMobile() ? " _aahk" : "") + (v && o("PolarisUA").isDesktop() ? " _aahl" : "") + (b && o("PolarisUA").isDesktop() ? " _aahm" : "") + (R && o("PolarisUA").isDesktop() ? " _akl_" : "") + (R && f ? " _aul2" : "") + (R && g ? " _aul3" : "") + (L ? " _aqh7" : "") + (E && !_ && o("PolarisUA").isDesktop() ? " _aqv9" : "") + (E && _ && o("PolarisUA").isDesktop() ? " _aqva" : "") + " _al47",
            "data-testid": void 0,
            onClick: a,
            onDoubleClick: k,
            tabIndex: -1,
            children: u.jsx("div", {
                className: (I && $ && !_ ? "_afxx" : "") + (I && P && !_ ? " _afxy" : "") + (I && !_ ? " _9zs0" : "") + ((C || v || S) && $ ? " _9zm0" : "") + ((C || v || S) && P ? " _9zm2" : "") + (T && $ ? " _9zs1" : "") + (T && P ? " _9zs2" : "")
            })
        }) : null, t[3] = I, t[4] = r, t[5] = _, t[6] = y, t[7] = v, t[8] = g, t[9] = L, t[10] = S, t[11] = f, t[12] = C, t[13] = b, t[14] = R, t[15] = E, t[16] = T, t[17] = a, t[18] = $, t[19] = P, t[20] = N) : N = t[20], N
    }

    function p(e) {
        return e.stopPropagation()
    }
    l.PAGER_BUTTON_DIRECTIONS = c, l.PAGER_BUTTON_VARIANTS = d, l.PagerButton = m
}), 98)