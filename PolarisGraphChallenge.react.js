__d("PolarisGraphChallenge.react", ["PolarisChallengeFooterLink.react", "PolarisChallengeNavigationalHeader.react", "PolarisChallengePageContent.react", "PolarisChallengeStrings", "goURI", "polarisChallengePageNode", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.onClick,
            a = e.requestInFlight,
            i = e.text,
            l = e.url;
        if (l == null) return null;
        var u;
        t[0] !== n || t[1] !== l ? (u = function() {
            return n(l)
        }, t[0] = n, t[1] = l, t[2] = u) : u = t[2];
        var c;
        return t[3] !== a || t[4] !== u || t[5] !== i ? (c = s.jsx(r("PolarisChallengeFooterLink.react"), {
            onClick: u,
            requestInFlight: a,
            text: i
        }), t[3] = a, t[4] = u, t[5] = i, t[6] = c) : c = t[6], c
    }

    function d(e) {
        var t = e.challenge,
            n = e.onLogout,
            a = e.onProceed,
            i = e.onReplay,
            l = e.onReset,
            d = e.requestInFlight,
            m = function(n) {
                return d ? null : a(t.navigation.forward, t.challengeType, n)
            },
            p = function() {
                return d ? null : i(t.navigation.replay, 0)
            };
        return u(function() {
            window._logout = n, window._proceed = m, window._replay = p
        }, []), u(function() {
            return function() {
                window._logout = null, window._proceed = null, window._replay = null
            }
        }, []), s.jsxs(r("PolarisChallengePageContent.react"), {
            children: [s.jsx(r("PolarisChallengeNavigationalHeader.react"), {
                backDisabled: d,
                navigation: t.navigation
            }), t.extraData && t.extraData.content.map(function(e, n) {
                return r("polarisChallengePageNode").makeChallengePageNode(t, String(n), e, m, d)
            }), s.jsx(c, {
                onClick: r("goURI"),
                requestInFlight: d,
                text: o("PolarisChallengeStrings").LOG_OUT_TEXT,
                url: t.navigation.dismiss
            }), s.jsx(c, {
                onClick: l,
                requestInFlight: d,
                text: o("PolarisChallengeStrings").GO_BACK_TEXT,
                url: t.navigation.back
            })]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)