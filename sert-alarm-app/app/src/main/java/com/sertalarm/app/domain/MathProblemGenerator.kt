package com.sertalarm.app.domain

import com.sertalarm.app.model.MathDigitMode
import com.sertalarm.app.model.MathOperationMode
import com.sertalarm.app.model.MathProblem
import kotlin.random.Random

object MathProblemGenerator {

    fun generateBatch(
        count: Int,
        opMode: MathOperationMode,
        digitMode: MathDigitMode,
        random: Random = Random.Default
    ): List<MathProblem> {
        require(count >= 1) { "count must be >= 1" }
        val result = ArrayList<MathProblem>(count)
        var previousExpression: String? = null
        repeat(count) {
            var candidate = generateOne(opMode, digitMode, random)
            var retries = 0
            while (candidate.expression == previousExpression && retries < 20) {
                candidate = generateOne(opMode, digitMode, random)
                retries++
            }
            result.add(candidate)
            previousExpression = candidate.expression
        }
        return result
    }

    fun generateOne(
        opMode: MathOperationMode,
        digitMode: MathDigitMode,
        random: Random = Random.Default
    ): MathProblem {
        val isAddition = when (opMode) {
            MathOperationMode.ADD_ONLY -> true
            MathOperationMode.SUB_ONLY -> false
            MathOperationMode.MIXED -> random.nextBoolean()
        }
        return if (isAddition) {
            generateAddition(digitMode, random)
        } else {
            generateSubtraction(digitMode, random)
        }
    }

    private fun generateAddition(digitMode: MathDigitMode, random: Random): MathProblem {
        val left = pickOperand(digitMode, random)
        val right = pickOperand(digitMode, random)
        return MathProblem(
            left = left,
            right = right,
            isAddition = true,
            answer = left + right,
            expression = "$left + $right"
        )
    }

    private fun generateSubtraction(digitMode: MathDigitMode, random: Random): MathProblem {
        return when (digitMode) {
            MathDigitMode.TWO_DIGIT -> {
                val right = random.nextInt(10, 90)
                val left = random.nextInt(right + 10, 100)
                MathProblem(left, right, false, left - right, "$left - $right")
            }
            MathDigitMode.THREE_DIGIT -> {
                val right = random.nextInt(100, 990)
                val left = random.nextInt(right + 10, 1000)
                MathProblem(left, right, false, left - right, "$left - $right")
            }
            MathDigitMode.MIXED_2_3 -> {
                var left: Int
                var right: Int
                var attempts = 0
                do {
                    val a = pickOperand(MathDigitMode.MIXED_2_3, random)
                    val b = pickOperand(MathDigitMode.MIXED_2_3, random)
                    left = maxOf(a, b)
                    right = minOf(a, b)
                    attempts++
                } while (left - right < 10 && attempts < 50)
                if (left - right < 10) {
                    right = 25
                    left = 148
                }
                MathProblem(left, right, false, left - right, "$left - $right")
            }
        }
    }

    private fun pickOperand(digitMode: MathDigitMode, random: Random): Int {
        return when (digitMode) {
            MathDigitMode.TWO_DIGIT -> random.nextInt(10, 100)
            MathDigitMode.THREE_DIGIT -> random.nextInt(100, 1000)
            MathDigitMode.MIXED_2_3 -> {
                if (random.nextBoolean()) random.nextInt(12, 100) else random.nextInt(100, 1000)
            }
        }
    }
}
