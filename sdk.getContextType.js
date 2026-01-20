__d("sdk.getContextType", ["sdk.Runtime", "sdk.UA"], function(e, t, n, r, o, a, i) {
    function e() {
        return n("sdk.UA").nativeApp() ? 3 : n("sdk.UA").mobile() ? 2 : n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.CANVAS) ? 5 : 1
    }
    i.default = e
}, 98)