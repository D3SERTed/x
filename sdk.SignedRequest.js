__d("sdk.SignedRequest", ["Base64"], function(e, t, n, r, o, a, i) {
    function e(e) {
        return e == null || e === "" ? null : (e = e.split(".", 2)[1].replace(/\-/g, "+").replace(/\_/g, "/"), n("Base64").decodeObject(e))
    }
    i.parse = e
}, 98)