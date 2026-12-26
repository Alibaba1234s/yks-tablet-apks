package com.sertalarm.app.domain

import com.sertalarm.app.model.MathDigitMode
import com.sertalarm.app.model.MathOperationMode
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import kotlin.random.Random

class MathProblemGeneratorTest {

    @Test
    fun neverGeneratesMultiplicationOrDivisionAcross1000Problems() {
        val random = Random(42)
        var totalChecked = 0
        for (opMode in MathOperationMode.entries) {
            for (digitMode in MathDigitMode.entries) {
                val batch = MathProblemGenerator.generateBatch(150, opMode, digitMode, random)
                assertEquals(150, batch.size)
                for (problem in batch) {
                    totalChecked++
                    assertFalse("Must not contain *", problem.expression.contains("*"))
                    assertFalse("Must not contain ×", problem.expression.contains("×"))
                    assertFalse("Must not contain /", problem.expression.contains("/"))
                    assertFalse("Must not contain ÷", problem.expression.contains("÷"))
                    assertTrue(
                        "Expression must contain + or -: ${problem.expression}",
                        problem.expression.contains(" + ") || problem.expression.contains(" - ")
                    )
                    if (opMode == MathOperationMode.ADD_ONLY) {
                        assertTrue(problem.isAddition)
                    } else if (opMode == MathOperationMode.SUB_ONLY) {
                        assertFalse(problem.isAddition)
                    }
                    val expected = if (problem.isAddition) {
                        problem.left + problem.right
                    } else {
                        problem.left - problem.right
                    }
                    assertEquals(expected, problem.answer)
                }
            }
        }
        assertTrue(totalChecked >= 1000)
    }

    @Test
    fun subtractionAlwaysPositiveAtLeast10() {
        val random = Random(99)
        for (digitMode in MathDigitMode.entries) {
            val batch = MathProblemGenerator.generateBatch(300, MathOperationMode.SUB_ONLY, digitMode, random)
            for (problem in batch) {
                assertFalse(problem.isAddition)
                assertTrue("left (${problem.left}) must be > right (${problem.right})", problem.left > problem.right)
                assertEquals(problem.left - problem.right, problem.answer)
                assertTrue("answer (${problem.answer}) must be >= 10", problem.answer >= 10)
            }
        }
    }

    @Test
    fun digitBoundsStrictlyRespected() {
        val random = Random(7)
        val twoDigit = MathProblemGenerator.generateBatch(200, MathOperationMode.MIXED, MathDigitMode.TWO_DIGIT, random)
        for (p in twoDigit) {
            assertTrue("2-digit left out of bounds: ${p.left}", p.left in 10..99)
            assertTrue("2-digit right out of bounds: ${p.right}", p.right in 10..99)
        }

        val threeDigit = MathProblemGenerator.generateBatch(200, MathOperationMode.MIXED, MathDigitMode.THREE_DIGIT, random)
        for (p in threeDigit) {
            assertTrue("3-digit left out of bounds: ${p.left}", p.left in 100..999)
            assertTrue("3-digit right out of bounds: ${p.right}", p.right in 100..999)
        }

        val mixed = MathProblemGenerator.generateBatch(200, MathOperationMode.MIXED, MathDigitMode.MIXED_2_3, random)
        var sawTwoDigit = false
        var sawThreeDigit = false
        for (p in mixed) {
            assertTrue("mixed left out of bounds: ${p.left}", p.left in 10..999)
            assertTrue("mixed right out of bounds: ${p.right}", p.right in 10..999)
            if (p.left in 10..99 || p.right in 10..99) sawTwoDigit = true
            if (p.left in 100..999 || p.right in 100..999) sawThreeDigit = true
        }
        assertTrue("Expected 2-digit numbers in MIXED_2_3", sawTwoDigit)
        assertTrue("Expected 3-digit numbers in MIXED_2_3", sawThreeDigit)
    }

    @Test
    fun consecutiveQuestionsInBatchAreDistinct() {
        val random = Random(1234)
        repeat(50) {
            val batch = MathProblemGenerator.generateBatch(
                count = 5,
                opMode = MathOperationMode.MIXED,
                digitMode = MathDigitMode.MIXED_2_3,
                random = random
            )
            for (i in 1 until batch.size) {
                assertNotEquals(batch[i - 1].expression, batch[i].expression)
            }
        }
    }
}
