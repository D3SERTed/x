__d("PolarisScrapingWarningPage.react", ["IGDSBox.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeBloksWebHelpers.react", "PolarisChallengeShell.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisScrapingWarningChallengeConstants", "PolarisUA", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "scrapingWarningPage";

    function c(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.step,
            a = e.bloksData,
            i;
        t[0] !== a ? (i = a != null ? s.jsx(o("PolarisChallengeBloksWebHelpers.react").ChallengeBloksRenderer, {
            bloksData: a
        }) : s.jsx(r("IGDSBox.react"), {
            direction: "column",
            flex: "grow",
            marginBottom: 4,
            position: "relative",
            children: s.jsxs(r("IGDSBox.react"), {
                marginTop: o("PolarisUA").isMobile() ? 8 : 6,
                paddingX: 4,
                position: "relative",
                children: [s.jsx(r("IGDSBox.react"), {
                    paddingY: 3,
                    position: "relative",
                    children: s.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
                        textAlign: "center",
                        children: o("PolarisScrapingWarningChallengeConstants").SCRAPING_WARNING_INITIAL_DETECTED_BEHAVIOUR
                    })
                }), s.jsx(r("IGDSBox.react"), {
                    paddingY: 3,
                    position: "relative",
                    children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                        textAlign: "center",
                        children: o("PolarisScrapingWarningChallengeConstants").SCRAPING_WARNING_MID_CONF_REMEDIATION_STEPS
                    })
                })]
            })
        }), t[0] = a, t[1] = i) : i = t[1];
        var l = i,
            c;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = s.jsx(r("PolarisPageMetadata.react"), {
            id: u,
            title: "Scraping Warning Challenge Page"
        }), t[2] = c) : c = t[2];
        var d;
        return t[3] !== l || t[4] !== n ? (d = s.jsxs(r("PolarisChallengeShell.react"), {
            customizedButton: null,
            hideLanguageSwitcher: !0,
            hideSwitchAccountsButton: !0,
            showDesktopNavLogoutLink: !1,
            showMobileLogoutButton: !1,
            step: n,
            children: [c, l]
        }), t[3] = l, t[4] = n, t[5] = d) : d = t[5], d
    }

    function d(e) {
        var t, n, o = e.challenge.challenge;
        return {
            bloksData: o == null ? void 0 : o.bloksData,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            step: r("nullthrows")(o == null ? void 0 : o.challengeType)
        }
    }
    var m = o("PolarisReactRedux.react").connect(d, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(c);
    l.default = m
}), 98)