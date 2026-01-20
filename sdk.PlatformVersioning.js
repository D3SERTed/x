__d("sdk.PlatformVersioning", ["ManagedError", "sdk.Runtime"], function(t, l, n, r, o, a, i) {
    var e = /^v\d+\.\d\d?$/;

    function t() {
        if (!n("sdk.Runtime").getVersion()) throw new(n("ManagedError"))("init not called with valid version")
    }

    function l(t) {
        if (!e.test(t)) throw new(n("ManagedError"))("invalid version specified")
    }
    i.REGEX = e, i.assertVersionIsSet = t, i.assertValidVersion = l
}, 98)