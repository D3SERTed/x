__d("MWEncryptedBackupsInitializeRestoreDeferred", ["MWChatEncryptedBackupsQPLEvents", "QPLUserFlow", "WALogger", "promiseDone", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("requireDeferred")("MWEncryptedBackupsInitializeRestore").__setRef("MWEncryptedBackupsInitializeRestoreDeferred");

    function u(t) {
        var n = t.db,
            a = t.onFailure,
            i = t.onSuccess;
        s.onReady(function(t) {
            r("QPLUserFlow").addPoint(o("MWChatEncryptedBackupsQPLEvents").restoreDeviceAuthQplEvent, "add_device_init_restore_sproc"), r("promiseDone")(t.initializeRestore(n), i, function(t) {
                o("WALogger").ERROR(e || (e = babelHelpers.taggedTemplateLiteralLoose(["[labyrinth_web] Error initializing restore: ", ""])), t), a == null || a("failed_to_initialize_restore")
            })
        })
    }
    l.encryptedBackupsInitializeRestoreDeferred = u
}), 98)