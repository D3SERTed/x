__d("polarisAppendDeeplinkQueryParams", ["InstagramQueryParamsHelper", "PolarisConfigConstants", "PolarisDeviceOrMachineId", "URI", "justknobx", "polarisGetAppPlatform"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        var n, a = o("InstagramQueryParamsHelper").getQueryParams(t),
            i = r("justknobx")._("3146") ? new(e || (e = r("URI")))(window.location.href).getQueryData().utm_source : null,
            l = (n = i != null ? i : a.utm_source) != null ? n : o("polarisGetAppPlatform").getAppPlatform() === o("PolarisConfigConstants").appPlatformTypes.IOS ? "igweb" : "instagramweb",
            s = r("justknobx")._("3146") ? new(e || (e = r("URI")))(window.location.href).getQueryData().utm_campaign : null,
            u = s != null ? s : a.utm_campaign;
        return o("InstagramQueryParamsHelper").appendQueryParams(t, {
            ig_mid: o("PolarisDeviceOrMachineId").getDeviceOrMachineId(),
            utm_campaign: u,
            utm_source: l
        })
    }
    l.default = s
}), 98)