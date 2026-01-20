__d("ZenonE2eeMandatedStateManager", ["$InternalEnum", "E2eeStateTypes", "MultiwaySharedTypes", "ZenonActorHooks", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored(["NONE", "ONLY_INFRA_MANDATED_EXP_CONTROL", "ONLY_INFRA_MANDATED_EXP_TEST", "INFRA_AND_PRODUCT_MANDATED"]),
        s = null,
        u = (function() {
            function t() {
                this.$1 = e.NONE
            }
            var n = t.prototype;
            return n.processE2eeMandatedStateFromProductAndRing = function(t, n) {
                this.$1 = this.$2(t, n)
            }, n.areBothInfraAndProductE2eeMandated = function() {
                return this.$1 === e.INFRA_AND_PRODUCT_MANDATED
            }, n.isInfraE2eeMandated = function() {
                return this.areBothInfraAndProductE2eeMandated() || this.$3()
            }, n.$3 = function() {
                return this.$1 === e.ONLY_INFRA_MANDATED_EXP_TEST
            }, n.processE2eeMandatedStateFromE2eeServerUpdate = function(n) {
                this.areBothInfraAndProductE2eeMandated() || n === o("E2eeStateTypes").InfraMandatedExpStatus.TEST && this.$1 === e.ONLY_INFRA_MANDATED_EXP_TEST || n === o("E2eeStateTypes").InfraMandatedExpStatus.CONTROL && this.$1 === e.ONLY_INFRA_MANDATED_EXP_CONTROL || (this.$1 = e.NONE)
            }, n.isEligibleForE2eeInfraMandatedExperiment = function() {
                var e, t;
                return (e = (t = r("qex")._("138")) != null ? t : r("qex")._("192")) != null ? e : !1
            }, n.isP2pMediaPathPreferredForInfraMandatedExperiment = function() {
                var e, t;
                return this.$3() && ((e = (t = r("qex")._("531")) != null ? t : r("qex")._("532")) != null ? e : !1)
            }, n.getE2eeInfraMandatedExpStatus = function() {
                switch (this.$1) {
                    case e.INFRA_AND_PRODUCT_MANDATED:
                    case e.NONE:
                        return o("MultiwaySharedTypes").E2eeInfraMandatedExpStatus.NOT_SET;
                    case e.ONLY_INFRA_MANDATED_EXP_CONTROL:
                        return o("MultiwaySharedTypes").E2eeInfraMandatedExpStatus.CONTROL;
                    case e.ONLY_INFRA_MANDATED_EXP_TEST:
                        return o("MultiwaySharedTypes").E2eeInfraMandatedExpStatus.TEST
                }
            }, n.$2 = function(n, r) {
                if (n) return e.INFRA_AND_PRODUCT_MANDATED;
                if (o("ZenonActorHooks").ZenonActor.getAppID() === 436761779744620 .toString() || !this.isEligibleForE2eeInfraMandatedExperiment()) return e.NONE;
                var t = this.$4();
                if (r == null) return t;
                var a = this.$5(r);
                return a === e.NONE ? e.NONE : a === e.ONLY_INFRA_MANDATED_EXP_CONTROL ? t === e.ONLY_INFRA_MANDATED_EXP_TEST ? e.NONE : e.ONLY_INFRA_MANDATED_EXP_CONTROL : t === e.ONLY_INFRA_MANDATED_EXP_CONTROL ? e.NONE : e.ONLY_INFRA_MANDATED_EXP_TEST
            }, n.$4 = function() {
                var t = this.$6();
                return t === o("MultiwaySharedTypes").E2eeInfraMandatedExpStatus.TEST ? e.ONLY_INFRA_MANDATED_EXP_TEST : t === o("MultiwaySharedTypes").E2eeInfraMandatedExpStatus.CONTROL ? e.ONLY_INFRA_MANDATED_EXP_CONTROL : e.NONE
            }, n.$6 = function() {
                var e;
                return (e = r("qex")._("196")) != null ? e : r("qex")._("227")
            }, n.$5 = function(n) {
                return n === o("MultiwaySharedTypes").E2eeInfraMandatedExpStatus.TEST ? e.ONLY_INFRA_MANDATED_EXP_TEST : n === o("MultiwaySharedTypes").E2eeInfraMandatedExpStatus.CONTROL ? e.ONLY_INFRA_MANDATED_EXP_CONTROL : e.NONE
            }, t
        })();

    function c() {
        return s == null && (s = new u), s
    }
    var d = c();
    l.default = d
}), 98)