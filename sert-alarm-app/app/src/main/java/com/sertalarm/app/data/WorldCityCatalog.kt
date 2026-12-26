package com.sertalarm.app.data

import com.sertalarm.app.model.WorldClockCity

object WorldCityCatalog {
    val cities: List<WorldClockCity> = listOf(
        WorldClockCity("Europe/Istanbul", "İstanbul", "Türkiye"),
        WorldClockCity("Asia/Baku", "Bakü", "Azerbaycan"),
        WorldClockCity("Asia/Nicosia", "Lefkoşa", "Kıbrıs"),
        WorldClockCity("Europe/London", "Londra", "Birleşik Krallık"),
        WorldClockCity("Europe/Berlin", "Berlin", "Almanya"),
        WorldClockCity("Europe/Paris", "Paris", "Fransa"),
        WorldClockCity("Europe/Rome", "Roma", "İtalya"),
        WorldClockCity("Europe/Madrid", "Madrid", "İspanya"),
        WorldClockCity("Europe/Amsterdam", "Amsterdam", "Hollanda"),
        WorldClockCity("Europe/Zurich", "Zürih", "İsviçre"),
        WorldClockCity("Europe/Vienna", "Viyana", "Avusturya"),
        WorldClockCity("Europe/Athens", "Atina", "Yunanistan"),
        WorldClockCity("Europe/Moscow", "Moskova", "Rusya"),
        WorldClockCity("Europe/Stockholm", "Stokholm", "İsveç"),
        WorldClockCity("Europe/Warsaw", "Varşova", "Polonya"),
        WorldClockCity("Europe/Lisbon", "Lizbon", "Portekiz"),
        WorldClockCity("Europe/Dublin", "Dublin", "İrlanda"),
        WorldClockCity("Asia/Riyadh", "Mekke / Riyad", "Suudi Arabistan"),
        WorldClockCity("Asia/Dubai", "Dubai", "BAE"),
        WorldClockCity("Asia/Qatar", "Doha", "Katar"),
        WorldClockCity("Africa/Cairo", "Kahire", "Mısır"),
        WorldClockCity("Asia/Tehran", "Tahran", "İran"),
        WorldClockCity("Asia/Tashkent", "Taşkent", "Özbekistan"),
        WorldClockCity("Asia/Almaty", "Almatı", "Kazakistan"),
        WorldClockCity("Asia/Karachi", "Karaçi", "Pakistan"),
        WorldClockCity("Asia/Kolkata", "Yeni Delhi", "Hindistan"),
        WorldClockCity("Asia/Bangkok", "Bangkok", "Tayland"),
        WorldClockCity("Asia/Singapore", "Singapur", "Singapur"),
        WorldClockCity("Asia/Hong_Kong", "Hong Kong", "Çin"),
        WorldClockCity("Asia/Shanghai", "Şanghay", "Çin"),
        WorldClockCity("Asia/Seoul", "Seul", "Güney Kore"),
        WorldClockCity("Asia/Tokyo", "Tokyo", "Japonya"),
        WorldClockCity("Australia/Sydney", "Sidney", "Avustralya"),
        WorldClockCity("Australia/Melbourne", "Melbourne", "Avustralya"),
        WorldClockCity("Pacific/Auckland", "Auckland", "Yeni Zelanda"),
        WorldClockCity("America/New_York", "New York", "ABD"),
        WorldClockCity("America/Chicago", "Chicago", "ABD"),
        WorldClockCity("America/Denver", "Denver", "ABD"),
        WorldClockCity("America/Los_Angeles", "Los Angeles", "ABD"),
        WorldClockCity("America/Toronto", "Toronto", "Kanada"),
        WorldClockCity("America/Vancouver", "Vancouver", "Kanada"),
        WorldClockCity("America/Mexico_City", "Meksiko", "Meksika"),
        WorldClockCity("America/Sao_Paulo", "São Paulo", "Brezilya"),
        WorldClockCity("America/Argentina/Buenos_Aires", "Buenos Aires", "Arjantin"),
        WorldClockCity("Africa/Johannesburg", "Johannesburg", "Güney Afrika"),
        WorldClockCity("Africa/Casablanca", "Kazablanka", "Fas"),
        WorldClockCity("Atlantic/Reykjavik", "Reykjavik", "İzlanda"),
        WorldClockCity("Pacific/Honolulu", "Honolulu", "ABD (Hawaii)")
    )

    fun findByZoneId(zoneId: String): WorldClockCity? =
        cities.firstOrNull { it.zoneId == zoneId }
}
