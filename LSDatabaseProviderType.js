__d("LSDatabaseProviderType", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return l(e.persistenceTypes)
    }

    function l(e) {
        return e.includes("indexeddb")
    }
    i.isProviderPersisted = e, i.hasPersistentType = l
}), 66)