__d("CometAppNavigationConstants", ["Env", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = null,
        u = 56,
        c = 44;
    switch (!0) {
        case (e || (e = r("Env"))).isCometOnMobile: {
            s = r("gkx")("22809") ? u : c;
            break
        }
        case (e || (e = r("Env"))).isMessengerDotComOnComet:
            s = 0;
            break;
        default:
            s = u
    }
    var d = s,
        m = 1099,
        p = "global_serp";
    l.HEADER_HEIGHT = d, l.MAX_VIEWPORT_WIDTH_GLOBAL_PANEL_EXPANDED = m, l.GLOBAL_SERP_PAGE = p
}), 98)