__d("LSTaskSerializerEncryptedBackupsUploadSenderBackup", ["LSLogMebClientEvent.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(e) {
            return t.sequence([function(e) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][taskSerializerEncryptedBackupsUploadSenderBackup] Beginning execution."), r[1] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).mustfix(e)
                })("[EncryptedBackups][LSEncryptedBackupsTaskSerializerEncryptedBackupsUploadSenderBackupStoredProcedure] LSEncryptedBackupsMinosEncrypt native op not supported"), r[3] = "LSEncryptedBackupsMinosEncrypt native op not supported", (function(e) {
                    t.logger(e).mustfix(e)
                })(["[EncryptedBackups][LSEncryptedBackupsTaskSerializerEncryptedBackupsUploadSenderBackupStoredProcedure] ", "", r[3]].join("")), r[2] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "LSEncryptedBackupsTaskSerializerEncryptedBackupsUploadSenderBackupStoredProcedure", r[3], r[2], t.i64.cast([0, 3]))
            }, function(e) {
                return r[4] = new t.Map, r[4].set("error_code", t.i64.cast([0, 3])), r[4].set("stored_procedure", "taskSerializerEncryptedBackupsUploadSenderBackup"), r[4].set("error_message", ""), r[12] = new t.Map, r[13] = r[12].set("success", void 0), r[14] = r[12].set("failure", r[4]), r[15] = r[12].set("context", void 0), r[16] = t.toJSON(r[12]), r[5] = r[16], r[6] = t.i64.of_float(Date.now()), r[7] = t.i64.random(), r[9] = "Finishing execution. Execution time: ", r[10] = t.i64.to_string(t.i64.sub(r[6], r[0])), r[11] = " ms", r[8] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][taskSerializerEncryptedBackupsUploadSenderBackup] ", r[8], r[9], r[8], r[10], r[8], r[11]].join("")), t.i64.eq(t.i64.mod_(r[7], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[12] = ",", r[13] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "taskSerializerEncryptedBackupsUploadSenderBackup", [r[9], r[12], r[10], r[12], r[11]].join(""), r[13], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var n;
                return n = [r[5], t.i64.cast([0, 50057]), void 0], o[0] = n[0], o[1] = n[1], o[2] = n[2], n
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsTaskSerializerEncryptedBackupsUploadSenderBackupStoredProcedure", e.__tables__ = [], a.exports = e
}), null)