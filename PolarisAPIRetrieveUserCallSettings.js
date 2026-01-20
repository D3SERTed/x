__d("PolarisAPIRetrieveUserCallSettings", ["PolarisInstapi", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            var e = yield o("PolarisInstapi").apiGet("/api/v1/video_call/retrieve_user_call_settings/");
            return e.data
        }), s.apply(this, arguments)
    }
    l.retrieveUserCallSettings = e
}), 98)