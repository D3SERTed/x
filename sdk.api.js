__d("sdk.api", ["ApiClient", "sdk.PlatformVersioning", "sdk.Runtime", "sdk.URI", "sdk.warnInsecure"], function(e, t, n, r, o, a, i) {
    function e(e) {
        for (var t = arguments.length, o = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) o[a - 1] = arguments[a];
        if (n("sdk.warnInsecure")("api"), typeof e == "string")
            if (n("sdk.Runtime").getIsVersioned()) {
                r("sdk.PlatformVersioning").assertVersionIsSet();
                var i = e;
                !/https?/.test(i) && i.charAt(0) !== "/" && (i = "/" + i), i = new(n("sdk.URI"))(i).setDomain("").setProtocol("").toString(), r("sdk.PlatformVersioning").REGEX.test(i.substring(1, i.indexOf("/", 1))) || (i = "/" + n("sdk.Runtime").getVersion() + i);
                var l = [i].concat(Array.prototype.slice.call(arguments, 1));
                n("ApiClient").graph.apply(n("ApiClient"), l)
            } else n("ApiClient").graph.apply(n("ApiClient"), arguments);
        else n("ApiClient").rest.apply(n("ApiClient"), arguments)
    }
    i.default = e
}, 98)