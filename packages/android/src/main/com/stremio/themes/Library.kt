package com.stremio.themes

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import com.stremio.themes.themes.Night
import java.util.Calendar
import java.util.GregorianCalendar

val DEFAULT: Theme = Night()

data class Availability(val from: Int, val until: Int, val easter: Boolean = false) {
    operator fun contains(date: GregorianCalendar): Boolean {
        if (!easter) {
            val day = (date.get(Calendar.MONTH) + 1) * 100 + date.get(Calendar.DAY_OF_MONTH)
            return if (from <= until) day in from..until else day >= from || day <= until
        }

        val year = date.get(Calendar.YEAR)
        val century = year / 100
        val correction = century - century / 4
        val cycle = year % 19
        val moon = (19 * cycle + 15 + correction - (8 * century + 13) / 25) % 30
        val western = if (moon == 29 || (moon == 28 && cycle > 10)) moon - 1 else moon
        val orthodox = (19 * cycle + 15) % 30 + correction - 2
        val marchDay = date.get(Calendar.DAY_OF_YEAR) - if (date.isLeapYear(year)) 60 else 59
        return listOf(western, orthodox).any { offset ->
            val sunday = 28 + offset - (year + year / 4 + offset + 2 - correction) % 7
            marchDay - sunday in from..until
        }
    }
}

data class Artwork(
    val logo: String? = null,
    val lights: String? = null,
    val texture: String? = null,
    val scene: String? = null,
)

class ThemeManager(@Suppress("UNUSED_PARAMETER") isTV: Boolean = false) {
    var selected: Theme by mutableStateOf(DEFAULT)
        private set

    private val options = THEMES.values
        .map { it.second }
        .sortedWith(compareBy({ it.availability == null }, { it.scheme }))

    val list: List<Theme>
        get() {
            val date = GregorianCalendar()
            return options.filter { it.id == selected.id || it.availability?.contains(date) != false }
        }

    fun switch(id: String) {
        selected = THEMES[id]?.second ?: return
    }
}

val LocalThemeManager = staticCompositionLocalOf { ThemeManager() }
val LocalTheme: Theme
    @Composable get() = LocalThemeManager.current.selected
