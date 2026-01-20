__d("PolarisPBDBlockingPage.react", ["IGWebBloksApp", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisPBDBlockingChallengeConstants", "PolarisPageMetadata.react", "PolarisReactRedux.react", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "PBDBlockingPage";

    function c(e) {
        var t = o("react-compiler-runtime").c(4),
            n, a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = s.jsx(r("PolarisPageMetadata.react"), {
            id: u,
            title: o("PolarisPBDBlockingChallengeConstants").PBD_CHALLENGE_HEADER
        }), a = s.jsx(r("IGWebBloksApp"), {
            appId: "com.instagram.challenge.screens.private_by_default.pbd_blocking_screen"
        }), t[0] = n, t[1] = a) : (n = t[0], a = t[1]);
        var i;
        return t[2] !== e.step ? (i = s.jsxs(r("PolarisChallengeShell.react"), {
            hideLanguageSwitcher: !0,
            hideSwitchAccountsButton: !0,
            step: e.step,
            children: [n, a]
        }), t[2] = e.step, t[3] = i) : i = t[3], i
    }

    function d(e) {
        var t = e.challenge.challenge;
        return {
            step: r("nullthrows")(t == null ? void 0 : t.challengeType)
        }
    }
    var m = o("PolarisReactRedux.react").connect(d, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(c);
    l.default = m
}), 98)