__d("PolarisLoginRoot.react", ["CometRouteParams", "InstagramODS", "PolarisAuthActionConstants", "PolarisAuthActions", "PolarisAuthConstants", "PolarisCAAmWebExperimentAction", "PolarisFBConnectHelpers", "PolarisLoginAndSignupPage.react", "PolarisLoginForceAuthentication.react", "PolarisNavigationReferrerUrlSession", "PolarisOneTapLogin", "PolarisQueryParams", "PolarisReactRedux.react", "gkx", "polarisIsInternalURIString", "react", "react-compiler-runtime", "usePolarisGetQuery", "usePolarisGetQueryResponse", "withPolarisShell.react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useRef,
        m = new Set([o("PolarisAuthActionConstants").AUTH.fbAccountPicker, o("PolarisAuthActionConstants").AUTH.fbLogin, o("PolarisAuthActionConstants").AUTH.login, o("PolarisAuthActionConstants").AUTH.fbConnectV2]);

    function p(e) {
        return typeof e.next == "string" && r("polarisIsInternalURIString")(e.next) ? String(e.next) : null
    }

    function _() {
        var e = o("react-compiler-runtime").c(9),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /.com\/oauth\/oidc\/?/, e[0] = t) : t = e[0];
        var n = t,
            a = o("CometRouteParams").useRouteParams(),
            i, l, s, u, c;
        if (e[1] !== a) {
            c = Symbol.for("react.early_return_sentinel");
            e: {
                s = p(a);
                var d;
                if (e[7] === Symbol.for("react.memo_cache_sentinel") ? (i = o("PolarisQueryParams").parseQueryParams(), d = p(i), e[7] = i, e[8] = d) : (i = e[7], d = e[8]), l = d, s == null && l == null) {
                    c = i;
                    break e
                }
                u = s != null && n.test(s)
            }
            e[1] = a, e[2] = i, e[3] = l, e[4] = s, e[5] = u, e[6] = c
        } else i = e[2], l = e[3], s = e[4], u = e[5], c = e[6];
        if (c !== Symbol.for("react.early_return_sentinel")) return c;
        var m = u;
        return m && s !== l && (r("InstagramODS").incr("web.login.next_oidc.mismatch"), r("gkx")("13534")) ? (s != null && l == null && r("InstagramODS").incr("web.login.next_oidc.use_route_params"), a) : i
    }

    function f(e) {
        var t, n = o("react-compiler-runtime").c(20),
            a = e.props,
            i = a.routeProps,
            l = i.caa_qe_debug_group,
            u = i.disable_ar_entry,
            f = i.force_login_user,
            h = i.target_username,
            y = i.username_hint,
            C = r("usePolarisGetQuery")("/api/v1/web/login_page/"),
            b = r("usePolarisGetQueryResponse")(C),
            v = d(!1),
            S = o("PolarisReactRedux.react").useSelector(g),
            R = o("PolarisReactRedux.react").useSelector(o("PolarisFBConnectHelpers").isFBConnected),
            L = o("PolarisReactRedux.react").useDispatch(),
            E = _(),
            k, I;
        n[0] !== S || n[1] !== l || n[2] !== L || n[3] !== R || n[4] !== E || n[5] !== b ? (k = function() {
            !v.current && (S == null || !m.has(S)) && (L(o("PolarisAuthActions").loadLoginOrSignupPage(o("PolarisAuthActionConstants").AUTH.login, E, R, o("PolarisOneTapLogin").isOneTapLoginEligible(), b.gdpr_required, b.tos_version)), L(o("PolarisCAAmWebExperimentAction").experimentInfoReceived(l != null ? l : -1))), v.current = !0
        }, I = [S, l, L, R, v, E, b], n[0] = S, n[1] = l, n[2] = L, n[3] = R, n[4] = E, n[5] = b, n[6] = k, n[7] = I) : (k = n[6], I = n[7]), c(k, I);
        var T, D;
        n[8] !== L || n[9] !== h ? (T = function() {
            h != null && L({
                targetUsername: h,
                type: "ACCOUNT_RECOVERY_SET_TARGET_USERNAME"
            })
        }, D = [L, h], n[8] = L, n[9] = h, n[10] = T, n[11] = D) : (T = n[10], D = n[11]), c(T, D);
        var x;
        if (n[12] !== E ? (x = p(E), n[12] = E, n[13] = x) : x = n[13], o("PolarisNavigationReferrerUrlSession").useSetReferrerUrlInformation(x), !m.has(S)) return null;
        var $ = f == null ? void 0 : f.user_id,
            P = (t = f == null ? void 0 : f.profile_pic_url) != null ? t : void 0,
            N = f == null ? void 0 : f.username,
            M;
        return n[14] !== u || n[15] !== $ || n[16] !== P || n[17] !== N || n[18] !== y ? (M = s.jsx(r("PolarisLoginAndSignupPage.react"), {
            forceLoginIgId: $,
            forceLoginProfilePicUrl: P,
            forceLoginUsername: N,
            hideForgotPassword: u,
            pageType: o("PolarisAuthConstants").AuthPageType.Login,
            usernameHint: y
        }), n[14] = u, n[15] = $, n[16] = P, n[17] = N, n[18] = y, n[19] = M) : M = n[19], M
    }

    function g(e) {
        return e.auth.authType
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.props,
            a = n.routeProps,
            i = a.force_authentication;
        if (i === !0) {
            var l;
            return t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = s.jsx(r("PolarisLoginForceAuthentication.react"), {}), t[0] = l) : l = t[0], l
        } else {
            var u;
            return t[1] !== e ? (u = s.jsx(f, babelHelpers.extends({}, e)), t[1] = e, t[2] = u) : u = t[2], u
        }
    }
    var y = r("withPolarisShell.react")(h);
    l.default = y
}), 98)