package com.sertalarm.app.data

import java.io.File
import java.io.FileOutputStream

class DeviceProtectedStore(private val baseDir: File) {

    private val lock = Any()

    init {
        if (!baseDir.exists()) {
            baseDir.mkdirs()
        }
    }

    fun readText(name: String): String? = synchronized(lock) {
        val target = File(baseDir, name)
        if (!target.exists()) return null
        runCatching { target.readText(Charsets.UTF_8) }.getOrNull()
    }

    fun writeTextAtomic(name: String, content: String) = synchronized(lock) {
        if (!baseDir.exists()) baseDir.mkdirs()
        val tmp = File(baseDir, "$name.tmp")
        val target = File(baseDir, name)
        FileOutputStream(tmp).use { fos ->
            fos.write(content.toByteArray(Charsets.UTF_8))
            fos.flush()
            runCatching { fos.fd.sync() }
        }
        if (!tmp.renameTo(target)) {
            target.writeBytes(tmp.readBytes())
            tmp.delete()
        }
    }

    fun deleteFile(name: String) = synchronized(lock) {
        File(baseDir, name).delete()
        File(baseDir, "$name.tmp").delete()
    }
}
