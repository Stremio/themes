package com.stremio.themes

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import com.stremio.themes.themes.Night

val DEFAULT: Theme = Night()

class ThemeManager {
    private val cache = mutableMapOf<String, Theme>()
    
    var selected: Theme by mutableStateOf(DEFAULT)
        private set

    val list: List<Pair<String, String>> =
        THEMES.map { (key, value) -> key to value.first }

    fun switch(id: String) {
        if (id !in THEMES) return
        selected = resolve(id)
    }

    private fun resolve(id: String): Theme =
        cache.getOrPut(id) { THEMES.getValue(id).second.invoke() }
}

val LocalThemeManager = staticCompositionLocalOf { ThemeManager() }
val LocalTheme: Theme
    @Composable get() = LocalThemeManager.current.selected
