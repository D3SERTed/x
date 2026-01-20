__d("usePolarisOzGetMediaSourceForDevice", ["PolarisVideoUA", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return r("useStable")(s)
    }

    function s() {
        var e = !!window.MediaSource,
            t = !!window.ManagedMediaSource;
        return t && o("PolarisVideoUA").isIOSDeviceWithDASH() ? "mmse" : e ? "mse" : null
    }
    l.default = e
}), 98)