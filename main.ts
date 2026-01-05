basic.showLeds(`
    . . # . .
    # # # # #
    # # . # #
    . . # . .
    . . # . .
    `)
basic.showLeds(`
    . # . # .
    # # # # #
    # # # # #
    . # # # .
    . . # . .
    `)
ESP8266_IoT.connectWifi("your_ssid", "your_pwd")
radio.sendValue("name", 0)
RTC_DS1307.DateTime(
2026,
1,
5,
6,
40,
19
)
led.plotBarGraph(
0,
0
)
while (Environment.checkCard()) {
    Environment.writeData("")
}
OLED.writeNumNewLine(1)
OLED.writeString("hi!")
OLED.writeStringNewLine("你好，我是GAMNI有需要甚麼幫忙呢?")
music.setBuiltInSpeakerEnabled(true)
