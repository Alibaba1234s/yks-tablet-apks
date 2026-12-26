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
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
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
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.sertalarm.app.audio.AlarmSoundCatalog
import com.sertalarm.app.model.ActiveRingingSession
import com.sertalarm.app.model.AlarmItem
import com.sertalarm.app.model.RingingStage
import kotlinx.coroutines.delay
import java.time.LocalTime
import java.time.format.DateTimeFormatter

enum class RingingLayoutMode {
    PORTRAIT_STACK,
    LANDSCAPE_SPLIT;

    companion object {
        fun choose(widthDp: Float, heightDp: Float, isStage2: Boolean): RingingLayoutMode {
            val minPortraitHeight = if (isStage2) 640f else 560f
            return if (widthDp > heightDp || (heightDp < minPortraitHeight && widthDp >= 500f)) {
                LANDSCAPE_SPLIT
            } else {
                PORTRAIT_STACK
            }
        }
    }
}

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

    BoxWithConstraints(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(RingBgTop, RingBgBottom, RingBgTop)
                )
            )
            .systemBarsPadding()
            .padding(horizontal = 18.dp, vertical = 12.dp),
        contentAlignment = Alignment.Center
    ) {
        val layoutMode = RingingLayoutMode.choose(
            widthDp = maxWidth.value,
            heightDp = maxHeight.value,
            isStage2 = session.stage == RingingStage.SOLVING
        )

        if (session.isTestMode) {
            Surface(
                onClick = onAbortTestClick,
                shape = RoundedCornerShape(999.dp),
                color = Color(0x33FFFFFF),
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .padding(top = 2.dp)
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
                modifier = Modifier
                    .fillMaxSize()
                    .widthIn(max = if (layoutMode == RingingLayoutMode.LANDSCAPE_SPLIT) 920.dp else 520.dp)
            ) { stage ->
                when (stage) {
                    RingingStage.RINGING -> Stage1RingingView(
                        layoutMode = layoutMode,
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
                        layoutMode = layoutMode,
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
    layoutMode: RingingLayoutMode,
    liveTime: String,
    alarm: AlarmItem,
    resolvedSoundId: String,
    onSnoozeClick: () -> Unit,
    onStartSolvingClick: () -> Unit
) {
    val infinite = rememberInfiniteTransition(label = "alarm_pulse")
    val pulseScale by infinite.animateFloat(
        initialValue = 0.92f,
        targetValue = 1.14f,
        animationSpec = infiniteRepeatable(
            animation = tween(750, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "pulse_scale"
    )
    val glowAlpha by infinite.animateFloat(
        initialValue = 0.18f,
        targetValue = 0.46f,
        animationSpec = infiniteRepeatable(
            animation = tween(750, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "glow_alpha"
    )

    if (layoutMode == RingingLayoutMode.LANDSCAPE_SPLIT) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(20.dp)
        ) {
            Column(
                modifier = Modifier
                    .weight(1f)
                    .verticalScroll(rememberScrollState()),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                AlarmPulseEmblem(size = 96.dp, pulseScale = pulseScale, glowAlpha = glowAlpha)
                Spacer(modifier = Modifier.height(10.dp))
                Text(
                    text = liveTime,
                    style = TextStyle(
                        fontSize = 56.sp,
                        fontWeight = FontWeight.Black,
                        color = TextPrimary,
                        fontFeatureSettings = "tnum"
                    )
                )
                Text(
                    text = alarm.label.ifBlank { "Sert Alarm Çalıyor!" },
                    fontSize = 18.sp,
                    fontWeight = FontWeight.Bold,
                    color = AmberGlow,
                    textAlign = TextAlign.Center
                )
                Spacer(modifier = Modifier.height(8.dp))
                SoundBadge(resolvedSoundId)
            }

            Column(
                modifier = Modifier
                    .weight(1f)
                    .verticalScroll(rememberScrollState()),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Stage1ActionButtons(
                    alarm = alarm,
                    onSnoozeClick = onSnoozeClick,
                    onStartSolvingClick = onStartSolvingClick
                )
            }
        }
    } else {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState()),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            Spacer(modifier = Modifier.height(16.dp))

            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                AlarmPulseEmblem(size = 156.dp, pulseScale = pulseScale, glowAlpha = glowAlpha)
                Spacer(modifier = Modifier.height(18.dp))
                Text(
                    text = liveTime,
                    style = TextStyle(
                        fontSize = 72.sp,
                        fontWeight = FontWeight.Black,
                        color = TextPrimary,
                        fontFeatureSettings = "tnum",
                        letterSpacing = (-2).sp
                    )
                )
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = alarm.label.ifBlank { "Sert Alarm Çalıyor!" },
                    fontSize = 22.sp,
                    fontWeight = FontWeight.Bold,
                    color = AmberGlow,
                    textAlign = TextAlign.Center
                )
                Spacer(modifier = Modifier.height(12.dp))
                SoundBadge(resolvedSoundId)
            }

            Spacer(modifier = Modifier.height(24.dp))

            Stage1ActionButtons(
                alarm = alarm,
                onSnoozeClick = onSnoozeClick,
                onStartSolvingClick = onStartSolvingClick
            )
        }
    }
}

@Composable
private fun AlarmPulseEmblem(size: Dp, pulseScale: Float, glowAlpha: Float) {
    Box(contentAlignment = Alignment.Center, modifier = Modifier.size(size)) {
        Box(
            modifier = Modifier
                .size(size * 0.96f)
                .scale(pulseScale)
                .clip(CircleShape)
                .background(SnoozeRed.copy(alpha = glowAlpha * 0.65f))
        )
        Box(
            modifier = Modifier
                .size(size * 0.72f)
                .scale(1.04f / pulseScale)
                .clip(CircleShape)
                .background(AmberGlow.copy(alpha = glowAlpha))
        )
        Box(
            modifier = Modifier
                .size(size * 0.52f)
                .clip(CircleShape)
                .background(CardBg)
                .border(2.dp, AmberGlow, CircleShape),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                imageVector = Icons.Rounded.Alarm,
                contentDescription = null,
                tint = AmberGlow,
                modifier = Modifier.size(size * 0.27f)
            )
        }
    }
}

@Composable
private fun SoundBadge(resolvedSoundId: String) {
    Surface(
        shape = RoundedCornerShape(999.dp),
        color = CardBg,
        modifier = Modifier.border(1.dp, KeyBorder, RoundedCornerShape(999.dp))
    ) {
        Text(
            text = "🔊 ${AlarmSoundCatalog.displayTitle(resolvedSoundId)}",
            color = TextSecondary,
            fontSize = 13.5.sp,
            fontWeight = FontWeight.SemiBold,
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 7.dp)
        )
    }
}

@Composable
private fun Stage1ActionButtons(
    alarm: AlarmItem,
    onSnoozeClick: () -> Unit,
    onStartSolvingClick: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(bottom = 12.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(
            text = "Kapatmak için ${alarm.mathQuestionCount} matematik sorusu çözmelisin",
            color = TextSecondary,
            fontSize = 13.sp,
            textAlign = TextAlign.Center,
            modifier = Modifier.padding(bottom = 14.dp)
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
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
                    .height(86.dp)
            ) {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Snooze,
                        contentDescription = null,
                        modifier = Modifier.size(24.dp)
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "${alarm.snoozeMinutes} Dakika\nErtele",
                        fontSize = 15.5.sp,
                        fontWeight = FontWeight.ExtraBold,
                        textAlign = TextAlign.Center,
                        lineHeight = 18.sp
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
                    .height(86.dp)
            ) {
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Calculate,
                        contentDescription = null,
                        modifier = Modifier.size(24.dp)
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "İşlemi\nÇöz",
                        fontSize = 16.5.sp,
                        fontWeight = FontWeight.ExtraBold,
                        textAlign = TextAlign.Center,
                        lineHeight = 19.sp
                    )
                }
            }
        }
    }
}

@Composable
private fun Stage2MathLockView(
    layoutMode: RingingLayoutMode,
    alarm: AlarmItem,
    session: ActiveRingingSession,
    userInput: String,
    errorMessage: String?,
    onDigitClick: (String) -> Unit,
    onBackspaceClick: () -> Unit,
    onSubmitClick: () -> Unit
) {
    if (layoutMode == RingingLayoutMode.LANDSCAPE_SPLIT) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(top = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight()
                    .verticalScroll(rememberScrollState()),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center
            ) {
                MathHeaderBadge(session)
                Spacer(modifier = Modifier.height(12.dp))
                MathEquationCard(
                    alarm = alarm,
                    expression = session.currentProblem?.expression ?: "...",
                    userInput = userInput,
                    errorMessage = errorMessage,
                    compact = true
                )
            }
            Box(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight(),
                contentAlignment = Alignment.Center
            ) {
                Column(modifier = Modifier.verticalScroll(rememberScrollState())) {
                    MathKeypad(
                        keyHeight = 52.dp,
                        onDigitClick = onDigitClick,
                        onBackspaceClick = onBackspaceClick,
                        onSubmitClick = onSubmitClick
                    )
                }
            }
        }
    } else {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState()),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            MathHeaderBadge(session, modifier = Modifier.padding(top = 6.dp))
            Spacer(modifier = Modifier.height(12.dp))
            MathEquationCard(
                alarm = alarm,
                expression = session.currentProblem?.expression ?: "...",
                userInput = userInput,
                errorMessage = errorMessage,
                compact = false
            )
            Spacer(modifier = Modifier.height(14.dp))
            MathKeypad(
                keyHeight = 62.dp,
                onDigitClick = onDigitClick,
                onBackspaceClick = onBackspaceClick,
                onSubmitClick = onSubmitClick
            )
        }
    }
}

@Composable
private fun MathHeaderBadge(session: ActiveRingingSession, modifier: Modifier = Modifier) {
    Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = modifier) {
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
        Spacer(modifier = Modifier.height(8.dp))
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
}

@Composable
private fun MathEquationCard(
    alarm: AlarmItem,
    expression: String,
    userInput: String,
    errorMessage: String?,
    compact: Boolean
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(22.dp))
            .background(CardBg)
            .border(
                width = 1.5.dp,
                color = if (errorMessage != null) SnoozeRed else KeyBorder,
                shape = RoundedCornerShape(22.dp)
            )
            .padding(horizontal = 16.dp, vertical = if (compact) 14.dp else 20.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        if (alarm.label.isNotBlank()) {
            Text(
                text = alarm.label,
                color = TextSecondary,
                fontSize = 12.5.sp,
                fontWeight = FontWeight.Medium
            )
            Spacer(modifier = Modifier.height(4.dp))
        }

        Text(
            text = "$expression = ?",
            style = TextStyle(
                fontSize = if (compact) 34.sp else 42.sp,
                fontWeight = FontWeight.Black,
                color = TextPrimary,
                fontFeatureSettings = "tnum"
            ),
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(if (compact) 10.dp else 14.dp))

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(if (compact) 52.dp else 62.dp)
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
                    fontSize = if (userInput.isEmpty()) 17.sp else if (compact) 28.sp else 34.sp,
                    fontWeight = if (userInput.isEmpty()) FontWeight.Medium else FontWeight.ExtraBold,
                    color = if (userInput.isEmpty()) TextSecondary else AmberGlow,
                    fontFeatureSettings = "tnum"
                )
            )
        }

        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = errorMessage ?: "Sadece doğru cevap alarmı susturur",
            color = if (errorMessage != null) Color(0xFFF87171) else TextSecondary,
            fontSize = 12.5.sp,
            fontWeight = if (errorMessage != null) FontWeight.Bold else FontWeight.Normal
        )
    }
}

@Composable
private fun MathKeypad(
    keyHeight: Dp,
    onDigitClick: (String) -> Unit,
    onBackspaceClick: () -> Unit,
    onSubmitClick: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(bottom = 6.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        val rows = listOf(
            listOf("1", "2", "3"),
            listOf("4", "5", "6"),
            listOf("7", "8", "9")
        )
        for (row in rows) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                for (digit in row) {
                    KeypadButton(
                        label = digit,
                        keyHeight = keyHeight,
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
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Box(
                modifier = Modifier
                    .weight(1f)
                    .height(keyHeight)
                    .clip(RoundedCornerShape(16.dp))
                    .background(Color(0xFF281A22))
                    .border(1.dp, SnoozeRed.copy(alpha = 0.45f), RoundedCornerShape(16.dp))
                    .clickable(onClick = onBackspaceClick),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Rounded.Backspace,
                    contentDescription = "Sil",
                    tint = Color(0xFFFCA5A5),
                    modifier = Modifier.size(24.dp)
                )
            }

            KeypadButton(
                label = "0",
                keyHeight = keyHeight,
                background = KeyBg,
                contentColor = TextPrimary,
                modifier = Modifier.weight(1f),
                onClick = { onDigitClick("0") }
            )

            Box(
                modifier = Modifier
                    .weight(1f)
                    .height(keyHeight)
                    .clip(RoundedCornerShape(16.dp))
                    .background(SolveGreen)
                    .clickable(onClick = onSubmitClick),
                contentAlignment = Alignment.Center
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = Icons.Rounded.Check,
                        contentDescription = "Onayla",
                        tint = Color.White,
                        modifier = Modifier.size(22.dp)
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Text(
                        text = "Onayla",
                        color = Color.White,
                        fontSize = 15.sp,
                        fontWeight = FontWeight.ExtraBold
                    )
                }
            }
        }
    }
}

@Composable
private fun KeypadButton(
    label: String,
    keyHeight: Dp,
    background: Color,
    contentColor: Color,
    modifier: Modifier = Modifier,
    onClick: () -> Unit
) {
    Box(
        modifier = modifier
            .height(keyHeight)
            .clip(RoundedCornerShape(16.dp))
            .background(background)
            .border(1.dp, KeyBorder, RoundedCornerShape(16.dp))
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            style = TextStyle(
                fontSize = 26.sp,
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
