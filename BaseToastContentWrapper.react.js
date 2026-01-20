__d("BaseToastContentWrapper.react", ["BaseTheme.react", "BaseView.react", "CometThemeInfraBaseThemeContext.react", "CometThemeInfraBaseThemeGated.react", "XPlatReactFocusRegion.react", "basePushToast", "focusScopeQueries", "react", "useCurrentDisplayMode"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext,
        c = {
            dark: "__fb-dark-mode ",
            light: "__fb-light-mode ",
            type: "CLASSNAMES"
        };

    function d(e) {
        var t = e.ariaLabelledBy,
            n = e.children,
            a = e.ref,
            i = e.role,
            l = e.testid,
            d = e.themeConfig,
            m = e.useInvertedDisplayMode,
            p = e.xstyle,
            _ = r("useCurrentDisplayMode")(),
            f = _ === "dark" ? "light" : "dark",
            g = u(r("CometThemeInfraBaseThemeContext.react")),
            h = m ? r("CometThemeInfraBaseThemeGated.react") ? s.jsx(r("CometThemeInfraBaseThemeGated.react"), {
                "aria-labelledby": t,
                displayMode: f,
                ref: a,
                role: i,
                testid: void 0,
                themes: g,
                xstyle: p,
                children: n
            }) : s.jsx(r("BaseTheme.react"), {
                "aria-labelledby": t,
                config: d != null ? d : c,
                displayMode: f,
                ref: a,
                role: i,
                testid: void 0,
                xstyle: p,
                children: n
            }) : s.jsx(r("BaseView.react"), {
                "aria-labelledby": t,
                ref: a,
                role: i,
                testid: void 0,
                xstyle: p,
                children: n
            });
        return o("basePushToast").passesNewToastAPIGK() ? s.jsx(r("XPlatReactFocusRegion.react"), {
            containFocusQuery: o("focusScopeQueries").tabbableScopeQuery,
            children: h
        }) : h
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)