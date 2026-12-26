package com.sertalarm.app.ui.ringing

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Backspace
import androidx.compose.material.icons.rounded.Alarm
import androidx.compose.material.icons.rounded.Calculate
import androidx.compose.material.icons.rounded.Check
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material.icons.rounded.Snooze
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sertalarm.app.audio.AlarmSoundCatalog
import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.RingingStage
import kotlinx.coroutines.delay
import java.time.LocalTime
import java.time.format.DateTimeFormatter

private val RingBgTop = Color(0xFF07090F)
private val RingBgBottom = Color(0xFF140A12)
private val CardBg = Color(0xFF111622)
private val KeyBg = Color(0xFF1A2233)
private val KeyBorder = Color(0xFF2B3852)
private val AmberGlow = Color(0xFFFF9F1C)
private val SnoozeRed = Color(0xFFDC2626)
private val SolveGreen = Color(0xFF16A34A)
private val TextPrimary = Color(0xFFF8FAFC)
private val TextSecondary = Color(0xFF94A3B8)

@Composable
fun AlarmRingingScreen(
    alarm: AlarmItem,
    session: ActiveRingingSession,
    solvedBannerVisible: Boolean,
    errorMessage: String?,
    userInput: String,
    onSnoozeClick: () -> Unit,
    onStartSolvingClick: () -> Unit,
    onDigitClick: (String) -> Unit,
    onBackspaceClick: () -> Unit,
    onSubmitClick: () -> Unit,
    onAbortTestClick: () -> Unit
) {
    val haptic = LocalHapticFeedback.current
    var liveTime by remember { mutableStateOf(LocalTime.now().format(DateTimeFormatter.ofPattern("HH:mm"))) }
    LaunchedEffect(Unit) {
        while (true) {
            liveTime = LocalTime.now().format(DateTimeFormatter.ofPattern("HH:mm"))
            delay(1_000L)
        }
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(RingBgTop, RingBgBottom, RingBgTop)
                )
            )
            .systemBarsPadding()
            .padding(horizontal = 20.dp, vertical = 16.dp),
        contentAlignment = Alignment.Center
    ) {
        if (session.isTestMode) {
            Surface(
                onClick = onAbortTestClick,
                shape = RoundedCornerShape(999.dp),
                color = Color(0x33FFFFFF),
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .padding(top = 4.dp)
            ) {
                Text(
                    text = "Testi Bitir",
                    color = Color(0xFFE2E8F0),
                    fontSize = 12.sp,
                    fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                )
            }
        }

        if (solvedBannerVisible) {
            SolvedCelebrationView()
        } else {
            AnimatedContent(
                targetState = session.stage,
                label = "ringing_stage",
                modifier = Modifier.widthIn(max = 520.dp)
            ) { stage ->
                when (stage) {
                    RingingStage.RINGING -> Stage1RingingView(
                        liveTime = liveTime,
                        alarm = alarm,
                        resolvedSoundId = session.resolvedSoundId,
                        onSnoozeClick = {
                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                            onSnoozeClick()
                        },
                        onStartSolvingClick = {
                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                            onStartSolvingClick()
                        }
                    )
                    RingingStage.SOLVING -> Stage2MathLockView(
                        alarm = alarm,
                        session = session,
                        userInput = userInput,
                        errorMessage = errorMessage,
                        onDigitClick = { digit ->
                            haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                            onDigitClick(digit)
                        },
                        onBackspaceClick = {
                            haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                            onBackspaceClick()
                        },
                        onSubmitClick = {
                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                            onSubmitClick()
                        }
                    )
                }
            }
        }
    }
}

@Composable
private fun Stage1RingingView(
    liveTime: String,
    alarm: AlarmItem,
    resolvedSoundId: String,
    onSnoozeClick: () -> Unit,
    onStartSolvingClick: () -> Unit
) {
    val infinite = rememberInfiniteTransition(label = "alarm_pulse")
    val pulseScale by infinite.animateFloat(
        initialValue = 0.92f,
        targetValue = 1.16f,
        animationSpec = infiniteRepeatable(
            animation = tween(750, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "pulse_scale"
    )
    val glowAlpha by infinite.animateFloat(
        initialValue = 0.18f,
        targetValue = 0.48f,
        animationSpec = infiniteRepeatable(
            animation = tween(750, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "glow_alpha"
    )

    Column(
        modifier = Modifier.fillMaxSize(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.SpaceBetween
    ) {
        Spacer(modifier = Modifier.height(16.dp))

        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Box(contentAlignment = Alignment.Center, modifier = Modifier.size(168.dp)) {
                Box(
                    modifier = Modifier
                        .size(164.dp)
                        .scale(pulseScale)
                        .clip(CircleShape)
                        .background(SnoozeRed.copy(alpha = glowAlpha * 0.65f))
                )
                Box(
                    modifier = Modifier
                        .size(124.dp)
                        .scale(1.04f / pulseScale)
                        .clip(CircleShape)
                        .background(AmberGlow.copy(alpha = glowAlpha))
                )
                Box(
                    modifier = Modifier
                        .size(86.dp)
                        .clip(CircleShape)
                        .background(CardBg)
                        .border(2.dp, AmberGlow, CircleShape),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Alarm,
                        contentDescription = null,
                        tint = AmberGlow,
                        modifier = Modifier.size(44.dp)
                    )
                }
            }

            Spacer(modifier = Modifier.height(20.dp))

            Text(
                text = liveTime,
                style = TextStyle(
                    fontSize = 76.sp,
                    fontWeight = FontWeight.Black,
                    color = TextPrimary,
                    fontFeatureSettings = "tnum",
                    letterSpacing = (-2).sp
                )
            )

            Spacer(modifier = Modifier.height(8.dp))

            Text(
                text = alarm.label.ifBlank { "Sert Alarm Çalıyor!" },
                fontSize = 22.sp,
                fontWeight = FontWeight.Bold,
                color = AmberGlow,
                textAlign = TextAlign.Center
            )

            Spacer(modifier = Modifier.height(14.dp))

            Surface(
                shape = RoundedCornerShape(999.dp),
                color = CardBg,
                modifier = Modifier.border(1.dp, KeyBorder, RoundedCornerShape(999.dp))
            ) {
                Text(
                    text = "🔊 ${AlarmSoundCatalog.displayTitle(resolvedSoundId)}",
                    color = TextSecondary,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)
                )
            }
        }

        // Exact 2-button Stage 1 layout requested: Left RED "5 Dakika Ertele", Right GREEN "İşlemi Çöz"
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(bottom = 16.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(
                text = "Kapatmak için ${alarm.mathQuestionCount} matematik sorusu çözmelisin",
                color = TextSecondary,
                fontSize = 13.sp,
                textAlign = TextAlign.Center,
                modifier = Modifier.padding(bottom = 16.dp)
            )

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                Button(
                    onClick = onSnoozeClick,
                    colors = ButtonDefaults.buttonColors(
                        containerColor = SnoozeRed,
                        contentColor = Color.White
                    ),
                    shape = RoundedCornerShape(22.dp),
                    modifier = Modifier
                        .weight(1f)
                        .height(88.dp)
                ) {
                    Column(
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Snooze,
                            contentDescription = null,
                            modifier = Modifier.size(26.dp)
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "${alarm.snoozeMinutes} Dakika\nErtele",
                            fontSize = 16.sp,
                            fontWeight = FontWeight.ExtraBold,
                            textAlign = TextAlign.Center,
                            lineHeight = 19.sp
                        )
                    }
                }

                Button(
                    onClick = onStartSolvingClick,
                    colors = ButtonDefaults.buttonColors(
                        containerColor = SolveGreen,
                        contentColor = Color.White
                    ),
                    shape = RoundedCornerShape(22.dp),
                    modifier = Modifier
                        .weight(1f)
                        .height(88.dp)
                ) {
                    Column(
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Calculate,
                            contentDescription = null,
                            modifier = Modifier.size(26.dp)
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "İşlemi\nÇöz",
                            fontSize = 17.sp,
                            fontWeight = FontWeight.ExtraBold,
                            textAlign = TextAlign.Center,
                            lineHeight = 20.sp
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun Stage2MathLockView(
    alarm: AlarmItem,
    session: ActiveRingingSession,
    userInput: String,
    errorMessage: String?,
    onDigitClick: (String) -> Unit,
    onBackspaceClick: () -> Unit,
    onSubmitClick: () -> Unit
) {
    val problem = session.currentProblem

    Column(
        modifier = Modifier.fillMaxSize(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.SpaceBetween
    ) {
        // Header: locked badge + progress indicator (NO snooze button anywhere!)
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            modifier = Modifier.padding(top = 8.dp)
        ) {
            Surface(
                shape = RoundedCornerShape(999.dp),
                color = SnoozeRed.copy(alpha = 0.16f),
                modifier = Modifier.border(1.dp, SnoozeRed.copy(alpha = 0.45f), RoundedCornerShape(999.dp))
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 6.dp)
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Lock,
                        contentDescription = null,
                        tint = Color(0xFFFCA5A5),
                        modifier = Modifier.size(15.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = "KİLİTLİ · SORU ${session.solvedQuestions + 1} / ${session.totalQuestions}",
                        color = Color(0xFFFCA5A5),
                        fontSize = 12.sp,
                        fontWeight = FontWeight.ExtraBold,
                        letterSpacing = 0.8.sp
                    )
                }
            }

            Spacer(modifier = Modifier.height(10.dp))

            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                repeat(session.totalQuestions) { idx ->
                    val dotColor = when {
                        idx < session.solvedQuestions -> SolveGreen
                        idx == session.solvedQuestions -> AmberGlow
                        else -> KeyBorder
                    }
                    Box(
                        modifier = Modifier
                            .height(6.dp)
                            .width(if (idx == session.solvedQuestions) 32.dp else 16.dp)
                            .clip(RoundedCornerShape(999.dp))
                            .background(dotColor)
                    )
                }
            }
        }

        // Equation + answer display card
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(24.dp))
                .background(CardBg)
                .border(
                    width = 1.5.dp,
                    color = if (errorMessage != null) SnoozeRed else KeyBorder,
                    shape = RoundedCornerShape(24.dp)
                )
                .padding(horizontal = 20.dp, vertical = 22.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            if (alarm.label.isNotBlank()) {
                Text(
                    text = alarm.label,
                    color = TextSecondary,
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Medium
                )
                Spacer(modifier = Modifier.height(4.dp))
            }

            Text(
                text = "${problem?.expression ?: "..."} = ?",
                style = TextStyle(
                    fontSize = 44.sp,
                    fontWeight = FontWeight.Black,
                    color = TextPrimary,
                    fontFeatureSettings = "tnum"
                ),
                textAlign = TextAlign.Center
            )

            Spacer(modifier = Modifier.height(14.dp))

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(64.dp)
                    .clip(RoundedCornerShape(16.dp))
                    .background(RingBgTop)
                    .border(
                        width = 1.5.dp,
                        color = if (errorMessage != null) SnoozeRed else AmberGlow.copy(alpha = 0.7f),
                        shape = RoundedCornerShape(16.dp)
                    ),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = userInput.ifEmpty { "Cevabı yaz" },
                    style = TextStyle(
                        fontSize = if (userInput.isEmpty()) 18.sp else 34.sp,
                        fontWeight = if (userInput.isEmpty()) FontWeight.Medium else FontWeight.ExtraBold,
                        color = if (userInput.isEmpty()) TextSecondary else AmberGlow,
                        fontFeatureSettings = "tnum"
                    )
                )
            }

            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = errorMessage ?: "Sadece doğru cevap alarmı susturur",
                color = if (errorMessage != null) Color(0xFFF87171) else TextSecondary,
                fontSize = 13.sp,
                fontWeight = if (errorMessage != null) FontWeight.Bold else FontWeight.Normal
            )
        }

        // Tactile 3x4 numeric keypad (only active controls on screen)
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(bottom = 8.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            val rows = listOf(
                listOf("1", "2", "3"),
                listOf("4", "5", "6"),
                listOf("7", "8", "9")
            )
            for (row in rows) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    for (digit in row) {
                        KeypadButton(
                            label = digit,
                            background = KeyBg,
                            contentColor = TextPrimary,
                            modifier = Modifier.weight(1f),
                            onClick = { onDigitClick(digit) }
                        )
                    }
                }
            }
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .height(64.dp)
                        .clip(RoundedCornerShape(18.dp))
                        .background(Color(0xFF281A22))
                        .border(1.dp, SnoozeRed.copy(alpha = 0.45f), RoundedCornerShape(18.dp))
                        .clickable(onClick = onBackspaceClick),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Rounded.Backspace,
                        contentDescription = "Sil",
                        tint = Color(0xFFFCA5A5),
                        modifier = Modifier.size(26.dp)
                    )
                }

                KeypadButton(
                    label = "0",
                    background = KeyBg,
                    contentColor = TextPrimary,
                    modifier = Modifier.weight(1f),
                    onClick = { onDigitClick("0") }
                )

                Box(
                    modifier = Modifier
                        .weight(1f)
                        .height(64.dp)
                        .clip(RoundedCornerShape(18.dp))
                        .background(SolveGreen)
                        .clickable(onClick = onSubmitClick),
                    contentAlignment = Alignment.Center
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            imageVector = Icons.Rounded.Check,
                            contentDescription = "Onayla",
                            tint = Color.White,
                            modifier = Modifier.size(24.dp)
                        )
                        Spacer(modifier = Modifier.width(4.dp))
                        Text(
                            text = "Onayla",
                            color = Color.White,
                            fontSize = 16.sp,
                            fontWeight = FontWeight.ExtraBold
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun KeypadButton(
    label: String,
    background: Color,
    contentColor: Color,
    modifier: Modifier = Modifier,
    onClick: () -> Unit
) {
    Box(
        modifier = modifier
            .height(64.dp)
            .clip(RoundedCornerShape(18.dp))
            .background(background)
            .border(1.dp, KeyBorder, RoundedCornerShape(18.dp))
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            style = TextStyle(
                fontSize = 28.sp,
                fontWeight = FontWeight.Bold,
                color = contentColor,
                fontFeatureSettings = "tnum"
            )
        )
    }
}

@Composable
private fun SolvedCelebrationView() {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center,
        modifier = Modifier.fillMaxSize()
    ) {
        Icon(
            imageVector = Icons.Rounded.CheckCircle,
            contentDescription = null,
            tint = SolveGreen,
            modifier = Modifier.size(96.dp)
        )
        Spacer(modifier = Modifier.height(18.dp))
        Text(
            text = "Günaydın!",
            fontSize = 36.sp,
            fontWeight = FontWeight.Black,
            color = TextPrimary
        )
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = "Alarm başarıyla kapatıldı.",
            fontSize = 18.sp,
            color = Color(0xFF86EFAC),
            fontWeight = FontWeight.SemiBold
        )
    }
}
