package com.sertalarm.app.data

import com.sertalarm.app.model.AlarmItem
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.rules.TemporaryFolder
import java.io.File

class DeviceProtectedStoreTest {

    @get:Rule
    val tempFolder = TemporaryFolder()

    @Test
    fun atomicWriteReplacesTargetAndLeavesNoStaleTempFile() {
        val dir = tempFolder.newFolder("dp_store")
        val store = DeviceProtectedStore(dir)

        store.writeTextAtomic("alarms.json", """[{"id":1}]""")
        assertEquals("""[{"id":1}]""", store.readText("alarms.json"))
        assertFalse("No stale .tmp file should remain", File(dir, "alarms.json.tmp").exists())

        store.writeTextAtomic("alarms.json", """[{"id":2}]""")
        assertEquals("""[{"id":2}]""", store.readText("alarms.json"))
        assertFalse("No stale .tmp file should remain after overwrite", File(dir, "alarms.json.tmp").exists())
    }

    @Test
    fun corruptedJsonFileDoesNotThrowAndRepositoryRecoversCleanly() {
        val dir = tempFolder.newFolder("corrupt_store")
        File(dir, "alarms.json").writeText("{corrupted truncated mid-write")
        File(dir, "active_session.json").writeText("<<<invalid")

        val store = DeviceProtectedStore(dir)
        val repo = AlarmRepository(store)
        assertTrue(repo.alarms.value.isEmpty())
        assertEquals(null, repo.activeSession.value)

        // Subsequent writes succeed and overwrite corrupted file cleanly
        val saved = AlarmItem(id = repo.nextId(), hour = 7, minute = 15, label = "Yeni")
        repo.upsertAlarm(saved)
        val reloaded = AlarmRepository(store)
        assertEquals(listOf(saved), reloaded.alarms.value)
    }
}
