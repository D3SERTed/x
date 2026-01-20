__d("LSIsExperimentCapabilityEnabled.nop", ["LSACSExperimentCapability", "LSIntEnum", "MetaConfig", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = r("MetaConfig")._("87"),
        c = r("MetaConfig")._("156"),
        d = function(a, i, l, d) {
            switch ((s || (s = o("LSIntEnum"))).toNumber(l)) {
                case r("LSACSExperimentCapability").BUMP_TOKEN_SYNC_TASK_AT_TASK_SERIALIZATION:
                    return (e || (e = n("Promise"))).resolve([c]);
                case r("LSACSExperimentCapability").INSERT_PENDING_TASK_PARENT_ROW_WHEN_NO_ACS_TOKENS_AT_TASK_INSERTION:
                    return (e || (e = n("Promise"))).resolve([!1]);
                case r("LSACSExperimentCapability").RETRY_AFTER_TASK_SERIALIZATION_FAILURE_EXPONENTIAL_BACKOFF:
                    return (e || (e = n("Promise"))).resolve([u])
            }
            return (e || (e = n("Promise"))).resolve([!1])
        };
    d.__nop_name__ = "LSIsExperimentCapabilityEnabled", l.default = d
}), 98)