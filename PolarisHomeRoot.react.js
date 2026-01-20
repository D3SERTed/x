__d("PolarisHomeRoot.react", ["PolarisAuthActionConstants", "PolarisAuthActions", "PolarisCAAmWebExperimentAction", "PolarisHomeUtils", "PolarisLandingPage.react", "PolarisLoggedOutHomePageSSRQE", "PolarisOneTapLogin", "PolarisReactRedux.react", "PolarisRoutePropUtils", "react", "withPolarisShell.react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useRef;

    function m(e) {
        var t, n, a, i = e.props.routeProps,
            l = (t = i.caa_qe_debug_group) != null ? t : -1,
            u = (n = i.is_in_f2_experiment) != null ? n : !1,
            m = (a = i.scs) != null ? a : !1,
            p = o("PolarisHomeUtils").getTosVersionAndGdprRequiredForWeb(),
            _ = p.gdprRequired,
            f = p.tosVersion,
            g = d(!1),
            h = o("PolarisReactRedux.react").useSelector(function(e) {
                return e.auth.authType
            }),
            y = o("PolarisReactRedux.react").useDispatch();
        return c(function() {
            o("PolarisOneTapLogin").syncLoginNoncesToServer(u, m)
        }, []), c(function() {
            !g.current && (r("PolarisLoggedOutHomePageSSRQE").is_home_page_ssr ? h === o("PolarisAuthActionConstants").AUTH.none : h == null || !o("PolarisHomeUtils").HOME_AUTH_TYPES.has(h)) && (y(o("PolarisAuthActions").loadLandingPage(o("PolarisOneTapLogin").isOneTapLoginEligible(), _, f, "")), y(o("PolarisCAAmWebExperimentAction").experimentInfoReceived(l))), g.current = !0
        }, [h, y, g, _, f, l]), o("PolarisHomeUtils").HOME_AUTH_TYPES.has(h) ? s.jsx(o("PolarisRoutePropUtils").PolarisRoutePropContextProvider, {
            qeValues: {
                landing_page_value_prop_variant: i.landing_page_value_prop_variant,
                should_show_new_slideshow: i.should_show_new_slideshow
            },
            children: s.jsx(r("PolarisLandingPage.react"), {})
        }) : null
    }
    m.displayName = m.name + " [from " + i.id + "]";
    var p = r("withPolarisShell.react")(m);
    l.default = p
}), 98)