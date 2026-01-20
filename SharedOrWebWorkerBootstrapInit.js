__d("SharedOrWebWorkerBootstrapInit", ["SharedWorkerBootstrap", "WorkerBootstrap"], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        "SharedWorkerGlobalScope" in self && self instanceof self.SharedWorkerGlobalScope ? n("SharedWorkerBootstrap").startServerJS(e) : n("WorkerBootstrap").startServerJS(e)
    }
    i.startServerJS = e
}), 66)