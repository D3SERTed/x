__d("PolarisGranularCookieControlModal.react", ["fbt", "CometCookieConsentModalStringsUpdated", "CometRelay", "CookieConsentInteractionLoggedOutLogger", "IGDSBox.react", "IGDSChevronIcon.react", "IGDSTextVariants.react", "PolarisBrowserGranularCookieContentRoot.entrypoint", "PolarisIGCoreButton.react", "react", "react-compiler-runtime", "useCometRelayEntrypointContextualEnvironmentProvider"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useState;

    function d(e) {
        var t = o("react-compiler-runtime").c(22),
            n = e.allEnabled,
            a = e.categoriesSelected,
            i = e.controlsSelected,
            l = e.handleControlUpdate,
            d = e.handleItemUpdate,
            m = e.onToggleAllControlsForCategory,
            p = e.sessionId,
            _ = e.setInitialData,
            f = c(!1),
            g = f[0],
            h = f[1],
            y = r("useCometRelayEntrypointContextualEnvironmentProvider")(),
            C = o("CometRelay").useEntryPointLoader(y, r("PolarisBrowserGranularCookieContentRoot.entrypoint")),
            b = C[0],
            v = C[1],
            S;
        t[0] !== g || t[1] !== v || t[2] !== p ? (S = function() {
            h(!g), v({}), o("CookieConsentInteractionLoggedOutLogger").CookieConsentInteractionLoggedOutLogger("click_choose_cookies_by_category_entry", "Instagram", p)
        }, t[0] = g, t[1] = v, t[2] = p, t[3] = S) : S = t[3];
        var R;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (R = u.jsx(r("IGDSBox.react"), {
            alignItems: "start",
            flex: "grow",
            justifyContent: "center",
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextSectionSmall, {
                children: o("CometCookieConsentModalStringsUpdated").CATEGORY_CONTROLS_ENTRY_TEXT
            })
        }), t[4] = R) : R = t[4];
        var L;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (L = u.jsxs(r("IGDSBox.react"), {
            direction: "row",
            display: "flex",
            marginTop: 4,
            position: "relative",
            children: [R, u.jsx(r("IGDSChevronIcon.react"), {
                alt: s._( /*BTDS*/ "Chevron icon"),
                color: "ig-primary-text",
                direction: "next",
                size: 24
            })]
        }), t[5] = L) : L = t[5];
        var E;
        t[6] !== S ? (E = u.jsx(r("PolarisIGCoreButton.react"), {
            borderless: !0,
            "data-testid": void 0,
            fullWidth: !0,
            onClick: S,
            children: L
        }), t[6] = S, t[7] = E) : E = t[7];
        var k;
        t[8] !== n || t[9] !== a || t[10] !== i || t[11] !== l || t[12] !== d || t[13] !== g || t[14] !== m || t[15] !== b || t[16] !== p || t[17] !== _ ? (k = b != null && u.jsx(o("CometRelay").EntryPointContainer, {
            entryPointReference: b,
            props: {
                allEnabled: n,
                categoriesSelected: a,
                controlsSelected: i,
                handleControlUpdate: l,
                handleItemUpdate: d,
                isOpen: g,
                onToggleAllControlsForCategory: m,
                sessionId: p,
                setInitialData: _,
                setIsOpen: h
            }
        }), t[8] = n, t[9] = a, t[10] = i, t[11] = l, t[12] = d, t[13] = g, t[14] = m, t[15] = b, t[16] = p, t[17] = _, t[18] = k) : k = t[18];
        var I;
        return t[19] !== E || t[20] !== k ? (I = u.jsxs(r("IGDSBox.react"), {
            position: "relative",
            children: [E, k]
        }), t[19] = E, t[20] = k, t[21] = I) : I = t[21], I
    }
    l.default = d
}), 226)