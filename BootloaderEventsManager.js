__d("BootloaderEventsManager", ["CallbackDependencyManager", "performanceAbsoluteNow"], (function(t, n, r, o, a, i) {
    var e, l = (function() {
        "use strict";

        function t() {
            this.$1 = new(n("CallbackDependencyManager")), this.$2 = new Map
        }
        var r = t.prototype;
        return r.rsrcDone = function(t) {
            return t
        }, r.bootload = function(t) {
            return "bl:" + t.join(",")
        }, r.tierOne = function(t) {
            return "t1:" + t
        }, r.tierTwoStart = function(t) {
            return "t2s:" + t
        }, r.tierTwo = function(t) {
            return "t2:" + t
        }, r.tierThreeStart = function(t) {
            return "t3s:" + t
        }, r.tierThree = function(t) {
            return "t3:" + t
        }, r.tierOneLog = function(t) {
            return "t1l:" + t
        }, r.tierTwoLog = function(t) {
            return "t2l:" + t
        }, r.tierThreeLog = function(t) {
            return "t3l:" + t
        }, r.beDone = function(t) {
            return "beDone:" + t
        }, r.notify = function(r) {
            this.$2.set(r, (e || (e = n("performanceAbsoluteNow")))()), this.$1.satisfyPersistentDependency(r)
        }, r.getEventTime = function(t) {
            return this.$2.get(t)
        }, r.registerCallback = function(t, n) {
            this.$1.registerCallback(t, n)
        }, t
    })();
    a.exports = l
}), null)