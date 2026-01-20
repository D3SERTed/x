__d("WebBloksIGNavbarButton", ["fbt", "IGDSCheckPanoOutlineIcon.react", "IGDSChevronIcon.react", "IGDSIconButton.react", "IGDSInfoPanoOutlineIcon.react", "IGDSMoreHorizontalPanoOutlineIcon.react", "IGDSSettingsPanoOutlineIcon.react", "IGDSXPanoOutlineIcon.react", "PolarisIGCoreButton.react", "PolarisIGCoreText", "WebBloksBooleanUtils", "WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.node,
            n = t.getExpression("action"),
            a = t.get("button_style"),
            i = t.get("button_title"),
            l = o("WebBloksComponentContext").useWebBloksContext(),
            c = !o("WebBloksBooleanUtils").isFalse(t.get("enabled")),
            d = c ? function() {
                n != null && l.executeCatch(t, n, [])
            } : function() {};
        if (i != null) {
            var m = a === "emphasized" ? u.jsx(r("PolarisIGCoreText").BodyEmphasized, {
                color: "ig-primary-button",
                children: i
            }) : u.jsx(r("PolarisIGCoreText").Body, {
                children: i
            });
            return u.jsx(r("PolarisIGCoreButton.react"), {
                borderless: !0,
                disabled: !c,
                onClick: d,
                children: m
            })
        }
        var p;
        switch (t.get("icon")) {
            case "back":
                p = u.jsx(r("IGDSChevronIcon.react"), {
                    alt: s._( /*BTDS*/ "Back"),
                    direction: "back"
                });
                break;
            case "check":
                p = u.jsx(r("IGDSCheckPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Check")
                });
                break;
            case "close":
                p = u.jsx(r("IGDSXPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Close")
                });
                break;
            case "info":
                p = u.jsx(r("IGDSInfoPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Info")
                });
                break;
            case "menu_horizontal":
            case "more":
                p = u.jsx(r("IGDSMoreHorizontalPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Menu")
                });
                break;
            case "settings":
                p = u.jsx(r("IGDSSettingsPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Settings icon")
                });
                break;
            case "none":
                p = null;
                break
        }
        return u.jsx(r("IGDSIconButton.react"), {
            isDisabled: !c,
            onClick: d,
            children: p
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)