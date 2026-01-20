__d("PolarisLoggedOutUpsellUtils", ["PolarisAppInstallStrings", "PolarisUA", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r) {
        var a = o("react-compiler-runtime").c(9),
            i = t === void 0 ? !1 : t;
        if (i && n != null) {
            var l;
            return a[0] !== n || a[1] !== e ? (l = {
                buttonText: n,
                onClickFn: e
            }, a[0] = n, a[1] = e, a[2] = l) : l = a[2], l
        }
        if (o("PolarisUA").isDesktop()) {
            var s = r != null ? r : o("PolarisAppInstallStrings").GET_THE_APP_V3,
                u;
            return a[3] !== e || a[4] !== s ? (u = {
                buttonText: s,
                onClickFn: e
            }, a[3] = e, a[4] = s, a[5] = u) : u = a[5], u
        }
        var c = r != null ? r : o("PolarisAppInstallStrings").OPEN_INSTAGRAM,
            d;
        return a[6] !== e || a[7] !== c ? (d = {
            buttonText: c,
            onClickFn: e
        }, a[6] = e, a[7] = c, a[8] = d) : d = a[8], d
    }
    l.useGetUpsellTextAndAction = e
}), 98)