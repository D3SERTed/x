__d("PolarisPlatformBadge", ["PolarisConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, r, a = o("PolarisConfig").getPlatformInstallBadgeLinks();
        switch (e) {
            case "ios":
                return (t = a == null ? void 0 : a.ios) != null ? t : "";
            case "android":
                return (n = a == null ? void 0 : a.android) != null ? n : "";
            case "windows_nt_10":
                return (r = a == null ? void 0 : a.windows_nt_10) != null ? r : ""
        }
        return ""
    }
    l.default = e
}), 98)