__d("PolarisSignupTypesHelpers", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        var t = {
            fullName: "",
            username: ""
        };
        return (e == null ? void 0 : e.fields) != null && Object.keys(e.fields).forEach(function(n) {
            var r;
            if (((r = e.fields[n]) == null ? void 0 : r.value) != null) switch (n) {
                case "optIntoOneTap":
                    t[n] = !!e.fields[n].value;
                    break;
                default:
                    t[n] = e.fields[n].value
            }
        }), t
    }
    i.convertSignupResultToSignupFields = e
}), 66)