__d("PolarisBrowserGranularCookieContent.react", ["fbt", "CometCookieConsentModalStringsUpdated", "CookieConsentInteractionLoggedOutLogger", "IGDSBox.react", "IGDSSwitch.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisExternalRoutes", "PolarisGranularCookieControlModal.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(23),
            n = e.categories,
            a = e.controls,
            i = e.handleControlUpdate,
            l = e.handleItemUpdate,
            c = e.onToggleAllControlsForCategory,
            d = e.onValueChange,
            m = e.selectAllCompanyCookies,
            p = e.sessionId,
            _ = e.setInitialData,
            f;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (f = u.jsx(r("IGDSText.react"), {
            size: "label",
            weight: "bold",
            children: o("CometCookieConsentModalStringsUpdated").OPTIONAL_COOKIES
        }), t[0] = f) : f = t[0];
        var g, h;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (g = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            marginTop: 2,
            children: u.jsx(r("IGDSText.react"), {
                size: "label",
                children: o("CometCookieConsentModalStringsUpdated").COOKIES_FROM_OTHER_COMPANIES_SECTION_HEADER
            })
        }), h = {
            className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf x1vvkbs"
        }, t[1] = g, t[2] = h) : (g = t[1], h = t[2]);
        var y;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (y = u.jsxs("div", {
            "data-testid": void 0,
            children: [g, u.jsx("div", babelHelpers.extends({}, h, {
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    children: o("CometCookieConsentModalStringsUpdated").getCookiesFromOtherCompaniesSubHeader(o("PolarisExternalRoutes").INSTAGRAM_COOKIE_POLICY_OTHER_COMPANIES_PATH)
                })
            }))]
        }), t[3] = y) : y = t[3];
        var C;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (C = s._( /*BTDS*/ "Switch"), t[4] = C) : C = t[4];
        var b;
        t[5] !== d || t[6] !== p ? (b = function(t) {
            o("CookieConsentInteractionLoggedOutLogger").CookieConsentInteractionLoggedOutLogger("click_third_party_master_toggle", "Facebook", p, "", "consented", !0, null, null, null, null, "consented"), d(t)
        }, t[5] = d, t[6] = p, t[7] = b) : b = t[7];
        var v;
        t[8] !== m || t[9] !== b ? (v = u.jsxs(r("IGDSBox.react"), {
            direction: "row",
            display: "flex",
            justifyContent: "between",
            marginTop: 2,
            children: [y, u.jsx(r("IGDSBox.react"), {
                marginTop: 2,
                children: u.jsx(r("IGDSSwitch.react"), {
                    "aria-label": C,
                    onValueChange: b,
                    size: "medium",
                    testid: void 0,
                    value: m
                })
            })]
        }), t[8] = m, t[9] = b, t[10] = v) : v = t[10];
        var S;
        t[11] !== n || t[12] !== a || t[13] !== i || t[14] !== l || t[15] !== c || t[16] !== m || t[17] !== p || t[18] !== _ ? (S = u.jsx(r("PolarisGranularCookieControlModal.react"), {
            allEnabled: m,
            categoriesSelected: n,
            controlsSelected: a,
            handleControlUpdate: i,
            handleItemUpdate: l,
            onToggleAllControlsForCategory: c,
            sessionId: p,
            setInitialData: _
        }), t[11] = n, t[12] = a, t[13] = i, t[14] = l, t[15] = c, t[16] = m, t[17] = p, t[18] = _, t[19] = S) : S = t[19];
        var R;
        return t[20] !== v || t[21] !== S ? (R = u.jsxs(u.Fragment, {
            children: [f, v, S]
        }), t[20] = v, t[21] = S, t[22] = R) : R = t[22], R
    }
    l.default = c
}), 226)