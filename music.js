// 兩首背景音樂（自編旋律，由瀏覽器即時合成，不用音檔）
// 每小節 8 格（八分音符），「.」是延續或休息；chords 每小節一個和弦
window.MUSIC={
// 主畫面：熱鬧的夜市，G 大調五聲音階
home:{bpm:108,swing:.12,chords:'G Em C D G Em Am D C D Bm Em Am D G G',mel:`
G5 . E5 D5 . B4 D5 .
E5 . G5 E5 D5 . B4 .
E5 . E5 G5 A5 . G5 E5
D5 . . A4 B4 . D5 .
G5 . E5 D5 . B4 D5 .
E5 . G5 A5 B5 . A5 G5
A5 . G5 E5 . D5 E5 .
D5 . . . . . A4 B4
E5 . G5 . A5 G5 E5 .
D5 E5 . D5 B4 . A4 .
B4 . D5 . E5 D5 B4 .
G4 A4 . B4 D5 . E5 .
A5 . A5 G5 E5 . G5 .
A5 . B5 A5 G5 E5 D5 .
G5 . E5 D5 . B4 D5 G5
G5 . . . . . D5 E5`},
// 練習中：慢、安靜，不搶注意力
study:{bpm:70,swing:.16,chords:'Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 G6 Em7 Am7 Fmaj7 Em7 Dm7 Cmaj7 Dm7 G6 Cmaj7 Cmaj7',mel:`
. . . . C5 . A4 .
G4 . . . . . . .
. . . . A4 . F4 .
E4 . . . . . G4 .
. . . . C5 . D5 .
B4 . . . . . . .
. . . . G4 . B4 .
A4 . . . . . . .
. . E5 . C5 . A4 .
G4 . . . . . . .
. . D5 . A4 . F4 .
G4 . . . . . . .
. . . . A4 . C5 .
B4 . . . D5 . . .
C5 . . . . . . .
. . . . . . . .`}};
