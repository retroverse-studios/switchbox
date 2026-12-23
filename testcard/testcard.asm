; Switchbox test card, for the Atari 2600 (NTSC, 4K). MIT licence.
; Everything the picture chip has is on it:
;   background  eight colour bars and the eight greys, changed as the beam crosses
;   playfield   the grid and the blocks along the top and bottom
;   missiles    the two sides of the circle
;   ball        the centre line
;   players     the station's name and the fine stripes
; Fire turns a tone of about 1 kHz on and off.
; tables.inc is written by tools/testcard.mjs.
        processor 6502
        include "vcs.h"

WHITE   = $0E
GRID    = $0A
PAPER   = $04

        seg.u vars
        org $80
bar     ds 8            ; colours, left to right
grey    ds 8
row     ds 1
tmp     ds 1
fire    ds 1            ; last frame's button
tone    ds 1            ; 0 or the volume

        seg code
        org $F000

; Each line starts with HMOVE, which blanks the first 8 dots. The last 8 are made
; black to match, so the card has even sides. The numbers on the right are the
; cycle each store ends on. A line is 76 cycles, and dot x is drawn at (68 + x) / 3.

; Six bytes across, one line a row, with a line before and a line after.
; {1} picture, {2} {3} how the circle moves, {4} 1 to clear the grid, {5} {6} {7} the next playfield
        MAC STRIP
        lda #0
        sta COLUBK
        sta ENAM0
        sta ENAM1
        IF {4}
        sta PF0
        sta PF2
        ENDIF
        lda #%00001000          ; the circle, while the missiles are away
        sta PF1
        lda #WHITE
        sta COLUPF              ; 32
        lda #0
        sta ENABL
        lda #{2}
        sta HMM0
        lda #{3}
        sta HMM1
        lda #%00010011
        sta NUSIZ0
        sta NUSIZ1
        lda #11
        sta row
.line   sta WSYNC
        ldy row
        lda {1}0,y
        sta GRP0
        lda {1}1,y
        sta GRP1
        lda {1}2,y
        sta GRP0
        lda {1}5,y
        sta tmp
        ldx {1}4,y
        lda {1}3,y
        ldy tmp
        sta GRP1                ; 45
        stx GRP0                ; 48
        sty GRP1                ; 51
        sta GRP0                ; 54
        dec row
        bpl .line
        sta WSYNC
        sta HMOVE
        lda #0
        sta COLUPF
        sta GRP0
        sta GRP1
        sta GRP0                ; 17
        lda #{5}
        sta PF0
        lda #{6}
        sta PF1
        lda #{7}
        sta PF2                 ; 32
        lda #%00010000
        sta NUSIZ0
        sta NUSIZ1
        sta HMCLR               ; 43
        ldx #3
.rest   dex
        bne .rest               ; 59
        ldy #0
        lda #2
        sta ENAM0
        sta ENAM1               ; 69
        ENDM

; 48 lines of grid, with the circle a step further on each line. Y is 0.
        MAC GRIDS
        sta WSYNC
        sta HMOVE
        bit tmp                 ; 6, the same as coming round the loop
.line   lda #GRID
        sta COLUPF
        lda {1}Paper,y
        sta COLUBK              ; 18
        lda #2
        sta ENABL
        lda {1}Wide,y
        sta NUSIZ0
        sta NUSIZ1              ; 33
        lda {1}Left,y
        sta HMM0
        lda {1}Right,y
        sta HMM1                ; 47
        iny
        cpy #48                 ; the answer stays in carry, which loads leave alone
        lda #0
        bit tmp
        nop
        nop
        nop
        nop
        nop
        nop
        nop
        sta COLUBK              ; 73
        sta WSYNC
        sta HMOVE
        bcc .line
        ENDM

; {2} lines of the eight colours at {1}, 6 cycles or 18 dots each
        MAC BARS
        sta WSYNC
        sta HMOVE
        lda {1}
        sta COLUBK
        ldy #{2}
        ldx bar+7               ; black. 14, the same as coming round the loop
.line   nop
        nop
        nop
        nop
        bit tmp                 ; 25
.n      SET 1
        REPEAT 7
        lda {1}+.n
        sta COLUBK              ; 31, 37, 43 ... 67
.n      SET .n+1
        REPEND
        bit tmp
        stx COLUBK              ; 73
        sta WSYNC
        sta HMOVE
        lda {1}
        sta COLUBK
        dey
        bne .line
        ENDM

        MAC BLOCKS
        lda #%11000000
        sta PF0
        lda #%00110011
        sta PF1
        lda #%11001100
        sta PF2
        ENDM

Start   sei
        cld
        ldx #0
        txa
        tay
.clear  dex
        txs
        pha
        bne .clear
        lda #4
        sta AUDC0
        lda #15
        sta AUDF0

Frame   lda #2
        sta VBLANK
        sta VSYNC
        sta WSYNC
        sta WSYNC
        sta WSYNC
        lda #0
        sta VSYNC
        lda #43
        sta TIM64T

        ldx #4                  ; players, missiles, ball
.place  lda Places,x
        jsr Place
        dex
        bpl .place
        sta WSYNC
        sta HMOVE
        lda #WHITE
        sta COLUP0
        sta COLUP1
        lda #1                  ; mirror the playfield; ball one dot wide
        sta CTRLPF
        sta VDELP0
        sta VDELP1
        ldx #7
.bars   lda Colours,x
        sta bar,x
        txa
        asl
        sta grey,x
        dex
        bpl .bars
        sta HMCLR
        lda #0
        sta COLUBK
        lda #WHITE
        sta COLUPF

        lda INPT4               ; fire, once for each press
        and #$80
        cmp fire
        beq .same
        sta fire
        cmp #0
        bne .same
        lda tone
        eor #4
        sta tone
.same   lda tone
        sta AUDV0

.wait   lda INTIM
        bne .wait
        sta WSYNC
        sta HMOVE
        sta VBLANK
        BLOCKS                  ; 8 lines, the last one black
        ldx #6
.top    sta WSYNC
        sta HMOVE
        dex
        bne .top
        sta WSYNC
        sta HMOVE
        lda #0
        sta COLUPF
        lda #%01000000
        sta PF0
        lda #%00010000
        sta PF1
        lda #%00100001
        sta PF2                 ; 23
        ldx #6
.rest   dex
        bne .rest
        ldy #0
        lda #2
        sta ENAM0
        sta ENAM1
        jmp Upper
        align 256
Upper   GRIDS U                 ; 48
        STRIP Stripe,$50,$B0,1,0,0,0 ; 14
        jmp Bars
        align 256
Bars    BARS bar,37
        lda #0                  ; one black line
        sta COLUBK
        BARS grey,14
        STRIP Name,$B0,$50,0,%01000000,%00010000,%00100001 ; 14
        jmp Lower
        align 256
Lower   GRIDS L                 ; 48
        BLOCKS                  ; 8, from cycle 5 of the first
        lda #WHITE
        sta COLUPF
        lda #0
        sta ENABL
        sta ENAM0
        sta ENAM1
        ldx #8
.foot   sta WSYNC
        sta HMOVE
        dex
        bne .foot
        lda #2
        sta VBLANK
        lda #0
        sta PF0
        sta PF1
        sta PF2
        ldx #SPARE
.over   sta WSYNC
        dex
        bne .over
        jmp Frame

        align 256
; Puts object x at dot a. The loop must stay inside a page.
Place   clc
        adc #4
        sec
        sta WSYNC
.div    sbc #15
        bcs .div
        eor #7
        asl
        asl
        asl
        asl
        sta HMP0,x
        sta RESP0,x
        rts

Colours .byte $0C,$1C,$AC,$C8,$58,$44,$84,$00   ; white yellow cyan green magenta red blue black
        include "tables.inc"

        org $FFFC
        .word Start,Start
