__d("sdk.Frictionless", ["sdk.Auth.LoginStatus", "sdk.Dialog", "sdk.Event", "sdk.api"], function(e, t, n, r, o, a, i) {
    var l = {
        _allowedRecipients: {},
        _useFrictionless: !1,
        _updateRecipients: function() {
            l._allowedRecipients = {}, n("sdk.api")("/me/apprequestformerrecipients", function(e) {
                !e || e != null && e.error || e.data.forEach(function(e) {
                    l._allowedRecipients[e.recipient_id] = !0
                })
            })
        },
        init: function() {
            l._useFrictionless = !0, n("sdk.Auth.LoginStatus").getLoginStatus(function(e) {
                (e == null ? void 0 : e.status) == "connected" && l._updateRecipients()
            }), r("sdk.Event").subscribe("auth.login", function(e) {
                e.authResponse && l._updateRecipients()
            })
        },
        _processRequestResponse: function(t, r) {
            return function(e) {
                var o = e && e.updated_frictionless;
                l._useFrictionless && o !== null && l._updateRecipients(), e && (!r && e.frictionless !== null && n("sdk.Dialog")._hideLoader(), delete e.frictionless, delete e.updated_frictionless), t && t(e)
            }
        },
        isAllowed: function(t) {
            if (t = t, !t) return !1;
            if (typeof t == "number") return t in l._allowedRecipients;
            typeof t == "string" && (t = t.split(",")), t = t.map(function(e) {
                return String(e).trim()
            });
            var e = !0,
                n = !1;
            return t.forEach(function(t) {
                e = e && t in l._allowedRecipients, n = !0
            }), e && n
        }
    };
    e = l, i.default = e
}, 98)