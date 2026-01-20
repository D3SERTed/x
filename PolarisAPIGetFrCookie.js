__d("PolarisAPIGetFrCookie", ["CometRelay", "PolarisAPIGetFrCookieQuery.graphql", "PolarisInstapi", "err", "justknobx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, a) {
        return r("justknobx")._("999") ? o("CometRelay").fetchQuery(a, e !== void 0 ? e : e = n("PolarisAPIGetFrCookieQuery.graphql"), {
            _request_data: {},
            payload: t
        }).toPromise().then(function(e) {
            if (e == null) throw r("err")("Failed to get Fr cookie.");
            return {
                fr: e.xdt_api__v1__web__accounts__get_encrypted_credentials.fr
            }
        }) : o("PolarisInstapi").apiPost("/api/v1/web/accounts/get_encrypted_credentials/", {
            body: {
                payload: t
            }
        }).then(function(e) {
            return e.data
        })
    }
    l.getFrCookie = s
}), 98)