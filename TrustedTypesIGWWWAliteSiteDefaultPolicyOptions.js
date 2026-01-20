__d("TrustedTypesIGWWWAliteSiteDefaultPolicyOptions", ["URI", "err", "isCdnURI", "isFacebookDotNetURI", "isFacebookURI", "isInstagramBlobURI", "isInstagramCDNURI", "isInstagramURI"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
            name: "igwww-alite-site",
            policy: {
                createScriptURL: function(n, o) {
                    var t = (e || (e = r("URI"))).tryParseURI(n);
                    if (t != null && (r("isFacebookURI")(t) || r("isCdnURI")(t) || r("isInstagramCDNURI")(t) || r("isFacebookDotNetURI")(t) || r("isInstagramURI")(t) || r("isInstagramBlobURI")(n))) return n;
                    throw r("err")("Violating Trusted Type policies, non-fb URI:" + n)
                }
            }
        },
        u = s;
    l.default = u
}), 98)