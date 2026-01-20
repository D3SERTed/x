__d("RawDGWClient", ["CurrentUser", "DGWAuth", "DGWLoggingContext", "DGWStream", "StreamGroup", "StreamGroupRegistry", "isFastRefreshEnabledForCurrentDomain"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e(e) {
            var t = e.appId,
                n = e.appVersion,
                r = e.authType,
                a = e.dgwVersion,
                i = e.endpoint,
                l = e.fbId,
                s = e.authToken,
                u = e.isUserLoggedIn;
            this.$1 = t, this.$2 = n, this.$3 = r, this.$5 = a, this.$6 = i, this.$7 = l, this.$8 = new(o("StreamGroupRegistry")).StreamGroupRegistry, this.$4 = s, this.$9 = u
        }
        var t = e.prototype;
        return t.createStreamGroup = function(t, n) {
            var e, r;
            this.handleUserChecks((e = n.authType) != null ? e : this.$3);
            var a = (r = n.authToken) != null ? r : this.$4;
            return a != null && this.$3 === o("DGWAuth").DGWAuth.GUEST && (n.authToken = a), new(o("StreamGroup")).StreamGroup(this.$1, this.$2, this.$3, this.$5, this.$6, this.$7, n, t, this.$8)
        }, t.handleUserChecks = function(t) {
            var e = this.$9 != null ? this.$9 : r("CurrentUser").isLoggedInNow();
            if (!e && o("DGWAuth").fromDGWAuthToString(t) !== "GUEST" && !r("isFastRefreshEnabledForCurrentDomain")()) throw o("DGWLoggingContext").DGWLoggingContext.bumpODSKey(o("DGWLoggingContext").DGWLoggingComponent.RAW_CLIENT, "unauthenticated"), o("DGWStream").StreamError.UNAUTHENTICATED
        }, e
    })();
    l.RawDGWClient = e
}), 98)