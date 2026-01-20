__d("PolarisDesktopNavLoggedOutContainer.react", ["fbt", "CAAFetaStringsPhase3SafeWrapper", "CometRelay", "IGDSBox.react", "IGDSButton.react", "PolarisIsLoggedIn", "PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutCtaImpressionLogger", "PolarisLoggedOutUpsellExposureV2", "PolarisLoginLogger", "PolarisNavigationLayoutContext", "PolarisReactRedux.react", "PolarisRoutes", "PolarisUpsellActions", "cr:10676", "cr:7086", "cr:9804", "react", "react-compiler-runtime", "useCurrentRoute", "usePolarisLoggedOutIntentEntryPointDialog", "usePolarisPageID", "useSingleSimpleImpression"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useEffect;

    function p(e, t) {
        switch (e) {
            case "resetPassword":
                o("PolarisLoginLogger").logLoginEvent({
                    event_name: "account_recovery_page_login_clicked"
                });
                break;
            default:
                o("PolarisLoginLogger").logLoginEvent({
                    event_name: "desktop_nav_login_clicked"
                }), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("login", "top_nav", e, {}, t)
        }
    }

    function _() {
        var e = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            t = e.topNavPrimaryCTA,
            n = e.topNavSecondaryCTA;
        return t === "login" && n === "none"
    }

    function f(e) {
        var t, a = o("react-compiler-runtime").c(16),
            i = e.ctaTrigger,
            l = r("usePolarisLoggedOutIntentEntryPointDialog")(),
            c = l[0],
            d = l[1],
            m = r("usePolarisPageID")(),
            f = r("useCurrentRoute")(),
            g = _(),
            h;
        a[0] !== i || a[1] !== m ? (h = function() {
            p(m, i)
        }, a[0] = i, a[1] = m, a[2] = h) : h = a[2];
        var y = h,
            C;
        a[3] !== c || a[4] !== m ? (C = function() {
            n("cr:10676") && n("cr:7086") && n("cr:10676").logHeaderEvent(n("cr:7086").LOGIN_REDIRECT_BUTTON_CLICKED), p(m), c == null || c({
                source: "desktop_nav"
            })
        }, a[3] = c, a[4] = m, a[5] = C) : C = a[5];
        var b = C,
            v = (t = f == null ? void 0 : f.url) != null ? t : "/",
            S;
        a[6] !== v ? (S = n("cr:9804") ? v : o("PolarisLinkBuilder").buildLoginLink(v, {
            source: "desktop_nav"
        }), a[6] = v, a[7] = S) : S = a[7];
        var R;
        a[8] === Symbol.for("react.memo_cache_sentinel") ? (R = s._( /*BTDS*/ "Log In"), a[8] = R) : R = a[8];
        var L = n("cr:9804") ? b : y,
            E;
        a[9] !== d ? (E = n("cr:9804") ? function() {
            d == null || d()
        } : void 0, a[9] = d, a[10] = E) : E = a[10];
        var k = g ? "primary_link" : "primary",
            I;
        return a[11] !== S || a[12] !== L || a[13] !== E || a[14] !== k ? (I = u.jsx(r("IGDSButton.react"), {
            href: S,
            label: R,
            onClick: L,
            onHoverStart: E,
            shouldPreloadLink: r("PolarisLoggedOutUpsellExposureV2").xplatform.enable_faster_nav_for_cta,
            variant: k
        }), a[11] = S, a[12] = L, a[13] = E, a[14] = k, a[15] = I) : I = a[15], I
    }

    function g(e) {
        var t, a = e.ctaTrigger,
            i = r("usePolarisPageID")(),
            l = r("CAAFetaStringsPhase3SafeWrapper")(1, "PolarisDesktopNavLoggedOutContainer"),
            c = d(function() {
                switch (n("cr:10676") && n("cr:7086") && n("cr:10676").logHeaderEvent(n("cr:7086").SIGN_UP_BUTTON_CLICKED), i) {
                    case "resetPassword":
                        o("PolarisLoginLogger").logLoginEvent({
                            event_name: "account_recovery_page_signup_clicked"
                        });
                        break;
                    default:
                        o("PolarisLoginLogger").logLoginEvent({
                            event_name: "desktop_nav_signup_clicked"
                        }), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("signup", "top_nav", i, {}, a)
                }
            }, [a, i]);
        return _() ? null : u.jsx(r("IGDSBox.react"), {
            marginStart: 4,
            children: u.jsx(r("IGDSButton.react"), {
                href: o("PolarisRoutes").EMAIL_SIGNUP_PATH,
                label: (t = l == null ? void 0 : l.createNewAccount) != null ? t : s._( /*BTDS*/ "Sign Up"),
                onClick: c,
                shouldPreloadLink: r("PolarisLoggedOutUpsellExposureV2").xplatform.enable_faster_nav_for_cta,
                variant: n("cr:9804") ? "secondary_link" : "primary_link"
            })
        })
    }
    g.displayName = g.name + " [from " + i.id + "]";

    function h(e) {
        var t = o("react-compiler-runtime").c(13),
            a = e.ctaTrigger,
            i = e.hideSignUpAndLogInText,
            l = o("PolarisReactRedux.react").useDispatch(),
            s = o("CometRelay").useRelayEnvironment(),
            c = r("usePolarisPageID")(),
            d, p;
        t[0] !== l || t[1] !== s ? (d = function() {
            o("PolarisIsLoggedIn").isLoggedIn() || l(o("PolarisUpsellActions").displayLoggedOutHalfSheet(s))
        }, p = [l, s], t[0] = l, t[1] = s, t[2] = d, t[3] = p) : (d = t[2], p = t[3]), m(d, p);
        var _;
        t[4] !== i || t[5] !== c ? (_ = function() {
            o("PolarisLoginLogger").logLoginEvent({
                event_category: "logged_out_header_init",
                event_flow: "login_manual",
                event_name: "login_step_view_loaded",
                event_step: "logged_out_header"
            }), n("cr:10676") == null || n("cr:10676").logHeaderImpression(), i !== !0 && o("PolarisLoggedOutCtaImpressionLogger").logLoggedOutCtaImpressionEvent("top_nav", c)
        }, t[4] = i, t[5] = c, t[6] = _) : _ = t[6];
        var h = r("useSingleSimpleImpression")(_),
            y;
        t[7] !== a || t[8] !== i ? (y = i !== !0 && u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            children: [u.jsx(r("IGDSBox.react"), {
                marginStart: 4,
                children: u.jsx(f, {
                    ctaTrigger: a
                })
            }), u.jsx(g, {
                ctaTrigger: a
            })]
        }), t[7] = a, t[8] = i, t[9] = y) : y = t[9];
        var C;
        return t[10] !== h || t[11] !== y ? (C = u.jsx("div", {
            "data-testid": void 0,
            ref: h,
            children: y
        }), t[10] = h, t[11] = y, t[12] = C) : C = t[12], C
    }
    l.default = h
}), 226)