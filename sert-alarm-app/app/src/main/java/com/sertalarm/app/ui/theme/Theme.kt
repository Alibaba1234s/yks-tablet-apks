package com.sertalarm.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color

data class SertExtraColors(
    val cardBorder: Color,
    val elevatedSurface: Color,
    val textSecondary: Color,
    val amberSoft: Color,
    val redSoft: Color,
    val greenSoft: Color,
    val cyanSoft: Color
)

val LocalSertColors = staticCompositionLocalOf {
    SertExtraColors(
        cardBorder = SubtleBorder,
        elevatedSurface = ElevatedSurface,
        textSecondary = DarkTextSecondary,
        amberSoft = AmberSoft,
        redSoft = SnoozeRedSoft,
        greenSoft = SolveGreenSoft,
        cyanSoft = CyanSoft
    )
}

private val DarkColors = darkColorScheme(
    primary = AmberAccent,
    onPrimary = Color(0xFF1A0F00),
    secondary = CyanAccent,
    onSecondary = Color(0xFF031926),
    tertiary = SolveGreen,
    onTertiary = Color.White,
    error = SnoozeRed,
    onError = Color.White,
    background = ObsidianBg,
    onBackground = DarkTextPrimary,
    surface = CardSurface,
    onSurface = DarkTextPrimary,
    surfaceVariant = ElevatedSurface,
    onSurfaceVariant = DarkTextSecondary,
    outline = SubtleBorder
)

private val LightColors = lightColorScheme(
    primary = Color(0xFFD97706),
    onPrimary = Color.White,
    secondary = Color(0xFF0284C7),
    onSecondary = Color.White,
    tertiary = SolveGreen,
    onTertiary = Color.White,
    error = SnoozeRed,
    onError = Color.White,
    background = LightBg,
    onBackground = LightTextPrimary,
    surface = LightCardSurface,
    onSurface = LightTextPrimary,
    surfaceVariant = LightElevatedSurface,
    onSurfaceVariant = LightTextSecondary,
    outline = LightSubtleBorder
)

@Composable
fun SertAlarmTheme(
    darkTheme: Boolean = true,
    content: @Composable () -> Unit
) {
    val extra = if (darkTheme) {
        SertExtraColors(
            cardBorder = SubtleBorder,
            elevatedSurface = ElevatedSurface,
            textSecondary = DarkTextSecondary,
            amberSoft = AmberSoft,
            redSoft = SnoozeRedSoft,
            greenSoft = SolveGreenSoft,
            cyanSoft = CyanSoft
        )
    } else {
        SertExtraColors(
            cardBorder = LightSubtleBorder,
            elevatedSurface = LightElevatedSurface,
            textSecondary = LightTextSecondary,
            amberSoft = Color(0x1FD97706),
            redSoft = Color(0x1ADC2626),
            greenSoft = Color(0x1A16A34A),
            cyanSoft = Color(0x1A0284C7)
        )
    }

    CompositionLocalProvider(LocalSertColors provides extra) {
        MaterialTheme(
            colorScheme = if (darkTheme) DarkColors else LightColors,
            typography = SertAlarmTypography,
            content = content
        )
    }
}
