// Full-song chord charts for LOUD. Chords only. No lyrics.
// Each section has a name, bars (one array of chord names per bar), and an
// optional repeat count. A bar can hold 1 to 4 chords; the lane and auto-scroll
// split the bar evenly between them. Section bpm is optional and lets the
// auto-scroll slow down or speed up for that part.

import { COMING_SOON_CHARTS } from './song-coming-soon-charts.js';
import { EXPANSION_CHARTS } from './song-expansion-charts.js';
import { EXPANSION2_CHARTS } from './song-expansion2-charts.js';
import { EXPANSION3_CHARTS } from './song-expansion3-charts.js';
import { EXPANSION4_CHARTS } from './song-expansion4-charts.js';
import { EXPANSION5_CHARTS } from './song-expansion5-charts.js';
import { EXPANSION6_CHARTS } from './song-expansion6-charts.js';
import { EXPANSION7_CHARTS } from './song-expansion7-charts.js';
import { EXPANSION8_CHARTS } from './song-expansion8-charts.js';
import { EXPANSION9_CHARTS } from './song-expansion9-charts.js';
import { EXPANSION10_CHARTS } from './song-expansion10-charts.js';
import { EXPANSION11_CHARTS } from './song-expansion11-charts.js';
import { EXPANSION12_CHARTS } from './song-expansion12-charts.js';
import { EXPANSION13_CHARTS } from './song-expansion13-charts.js';
import { EXPANSION14_CHARTS } from './song-expansion14-charts.js';
import { EXPANSION15_CHARTS } from './song-expansion15-charts.js';
import { EXPANSION16_CHARTS } from './song-expansion16-charts.js';
import { EXPANSION17_CHARTS } from './song-expansion17-charts.js';
import { EXPANSION18_CHARTS } from './song-expansion18-charts.js';
import { EXPANSION19_CHARTS } from './song-expansion19-charts.js';
import { EXPANSION20_CHARTS } from './song-expansion20-charts.js';
import { EXPANSION21_CHARTS } from './song-expansion21-charts.js';
import { EXPANSION22_CHARTS } from './song-expansion22-charts.js';
import { EXPANSION23_CHARTS } from './song-expansion23-charts.js';
import { EXPANSION24_CHARTS } from './song-expansion24-charts.js';
import { EXPANSION25_CHARTS } from './song-expansion25-charts.js';
import { EXPANSION26_CHARTS } from './song-expansion26-charts.js';
import { EXPANSION27_CHARTS } from './song-expansion27-charts.js';
import { EXPANSION28_CHARTS } from './song-expansion28-charts.js';
import { EXPANSION29_CHARTS } from './song-expansion29-charts.js';
import { EXPANSION30_CHARTS } from './song-expansion30-charts.js';
import { EXPANSION31_CHARTS } from './song-expansion31-charts.js';
import { EXPANSION32_CHARTS } from './song-expansion32-charts.js';
import { EXPANSION33_CHARTS } from './song-expansion33-charts.js';
import { EXPANSION34_CHARTS } from './song-expansion34-charts.js';
import { EXPANSION35_CHARTS } from './song-expansion35-charts.js';
import { EXPANSION36_CHARTS } from './song-expansion36-charts.js';
import { EXPANSION37_CHARTS } from './song-expansion37-charts.js';
import { EXPANSION38_CHARTS } from './song-expansion38-charts.js';
import { EXPANSION39_CHARTS } from './song-expansion39-charts.js';
import { EXPANSION40_CHARTS } from './song-expansion40-charts.js';
import { EXPANSION41_CHARTS } from './song-expansion41-charts.js';
import { EXPANSION42_CHARTS } from './song-expansion42-charts.js';
import { EXPANSION43_CHARTS } from './song-expansion43-charts.js';
import { EXPANSION44_CHARTS } from './song-expansion44-charts.js';
import { EXPANSION45_CHARTS } from './song-expansion45-charts.js';
import { EXPANSION46_CHARTS } from './song-expansion46-charts.js';
import { EXPANSION47_CHARTS } from './song-expansion47-charts.js';
import { EXPANSION48_CHARTS } from './song-expansion48-charts.js';
import { EXPANSION49_CHARTS } from './song-expansion49-charts.js';
import { EXPANSION50_CHARTS } from './song-expansion50-charts.js';
import { EXPANSION51_CHARTS } from './song-expansion51-charts.js';
import { EXPANSION52_CHARTS } from './song-expansion52-charts.js';
import { EXPANSION53_CHARTS } from './song-expansion53-charts.js';
import { EXPANSION54_CHARTS } from './song-expansion54-charts.js';
import { EXPANSION55_CHARTS } from './song-expansion55-charts.js';
import { EXPANSION56_CHARTS } from './song-expansion56-charts.js';
import { EXPANSION57_CHARTS } from './song-expansion57-charts.js';
import { EXPANSION58_CHARTS } from './song-expansion58-charts.js';
import { EXPANSION59_CHARTS } from './song-expansion59-charts.js';
import { EXPANSION60_CHARTS } from './song-expansion60-charts.js';
import { EXPANSION61_CHARTS } from './song-expansion61-charts.js';
import { EXPANSION62_CHARTS } from './song-expansion62-charts.js';
import { EXPANSION63_CHARTS } from './song-expansion63-charts.js';
import { EXPANSION64_CHARTS } from './song-expansion64-charts.js';
import { EXPANSION65_CHARTS } from './song-expansion65-charts.js';
import { EXPANSION66_CHARTS } from './song-expansion66-charts.js';
import { EXPANSION67_CHARTS } from './song-expansion67-charts.js';
import { EXPANSION68_CHARTS } from './song-expansion68-charts.js';
import { EXPANSION69_CHARTS } from './song-expansion69-charts.js';
import { EXPANSION70_CHARTS } from './song-expansion70-charts.js';
import { EXPANSION71_CHARTS } from './song-expansion71-charts.js';
import { EXPANSION72_CHARTS } from './song-expansion72-charts.js';
import { EXPANSION73_CHARTS } from './song-expansion73-charts.js';
import { EXPANSION74_CHARTS } from './song-expansion74-charts.js';
import { EXPANSION75_CHARTS } from './song-expansion75-charts.js';
import { EXPANSION76_CHARTS } from './song-expansion76-charts.js';
import { EXPANSION77_CHARTS } from './song-expansion77-charts.js';
import { EXPANSION78_CHARTS } from './song-expansion78-charts.js';
import { EXPANSION79_CHARTS } from './song-expansion79-charts.js';
import { EXPANSION80_CHARTS } from './song-expansion80-charts.js';
import { EXPANSION81_CHARTS } from './song-expansion81-charts.js';
import { EXPANSION82_CHARTS } from './song-expansion82-charts.js';
import { EXPANSION83_CHARTS } from './song-expansion83-charts.js';
import { EXPANSION84_CHARTS } from './song-expansion84-charts.js';
import { EXPANSION85_CHARTS } from './song-expansion85-charts.js';
import { EXPANSION86_CHARTS } from './song-expansion86-charts.js';
import { EXPANSION87_CHARTS } from './song-expansion87-charts.js';
import { EXPANSION88_CHARTS } from './song-expansion88-charts.js';
import { EXPANSION89_CHARTS } from './song-expansion89-charts.js';
import { EXPANSION90_CHARTS } from './song-expansion90-charts.js';
import { EXPANSION91_CHARTS } from './song-expansion91-charts.js';
import { EXPANSION92_CHARTS } from './song-expansion92-charts.js';
import { EXPANSION93_CHARTS } from './song-expansion93-charts.js';
import { EXPANSION94_CHARTS } from './song-expansion94-charts.js';
import { EXPANSION95_CHARTS } from './song-expansion95-charts.js';
import { EXPANSION96_CHARTS } from './song-expansion96-charts.js';
import { EXPANSION97_CHARTS } from './song-expansion97-charts.js';
import { EXPANSION98_CHARTS } from './song-expansion98-charts.js';
import { EXPANSION99_CHARTS } from './song-expansion99-charts.js';
import { EXPANSION100_CHARTS } from './song-expansion100-charts.js';
import { EXPANSION101_CHARTS } from './song-expansion101-charts.js';
import { EXPANSION102_CHARTS } from './song-expansion102-charts.js';
import { EXPANSION103_CHARTS } from './song-expansion103-charts.js';
import { EXPANSION104_CHARTS } from './song-expansion104-charts.js';
import { EXPANSION105_CHARTS } from './song-expansion105-charts.js';
import { EXPANSION106_CHARTS } from './song-expansion106-charts.js';
import { EXPANSION107_CHARTS } from './song-expansion107-charts.js';
import { EXPANSION108_CHARTS } from './song-expansion108-charts.js';
import { EXPANSION109_CHARTS } from './song-expansion109-charts.js';
import { EXPANSION110_CHARTS } from './song-expansion110-charts.js';
import { EXPANSION111_CHARTS } from './song-expansion111-charts.js';
import { EXPANSION112_CHARTS } from './song-expansion112-charts.js';
import { EXPANSION113_CHARTS } from './song-expansion113-charts.js';
import { EXPANSION114_CHARTS } from './song-expansion114-charts.js';
import { EXPANSION115_CHARTS } from './song-expansion115-charts.js';
import { EXPANSION116_CHARTS } from './song-expansion116-charts.js';
import { EXPANSION117_CHARTS } from './song-expansion117-charts.js';
import { EXPANSION118_CHARTS } from './song-expansion118-charts.js';
import { EXPANSION119_CHARTS } from './song-expansion119-charts.js';
import { EXPANSION120_CHARTS } from './song-expansion120-charts.js';
import { EXPANSION121_CHARTS } from './song-expansion121-charts.js';
import { EXPANSION122_CHARTS } from './song-expansion122-charts.js';
import { EXPANSION123_CHARTS } from './song-expansion123-charts.js';
import { EXPANSION124_CHARTS } from './song-expansion124-charts.js';
import { EXPANSION125_CHARTS } from './song-expansion125-charts.js';
import { EXPANSION126_CHARTS } from './song-expansion126-charts.js';
import { EXPANSION127_CHARTS } from './song-expansion127-charts.js';
import { EXPANSION128_CHARTS } from './song-expansion128-charts.js';
import { EXPANSION129_CHARTS } from './song-expansion129-charts.js';
import { EXPANSION130_CHARTS } from './song-expansion130-charts.js';
import { EXPANSION131_CHARTS } from './song-expansion131-charts.js';
import { EXPANSION132_CHARTS } from './song-expansion132-charts.js';
import { EXPANSION133_CHARTS } from './song-expansion133-charts.js';
import { EXPANSION134_CHARTS } from './song-expansion134-charts.js';
import { EXPANSION135_CHARTS } from './song-expansion135-charts.js';
import { EXPANSION136_CHARTS } from './song-expansion136-charts.js';
import { EXPANSION137_CHARTS } from './song-expansion137-charts.js';
import { EXPANSION138_CHARTS } from './song-expansion138-charts.js';
import { EXPANSION139_CHARTS } from './song-expansion139-charts.js';
import { EXPANSION140_CHARTS } from './song-expansion140-charts.js';
import { EXPANSION141_CHARTS } from './song-expansion141-charts.js';
import { EXPANSION142_CHARTS } from './song-expansion142-charts.js';
import { EXPANSION143_CHARTS } from './song-expansion143-charts.js';
import { EXPANSION144_CHARTS } from './song-expansion144-charts.js';
import { EXPANSION191_CHARTS } from './song-expansion191-charts.js';
import { EXPANSION195_CHARTS } from './song-expansion195-charts.js';
import { EXPANSION196_CHARTS } from './song-expansion196-charts.js';
import { EXPANSION198_CHARTS } from './song-expansion198-charts.js';
import { EXPANSION199_CHARTS } from './song-expansion199-charts.js';
import { EXPANSION200_CHARTS } from './song-expansion200-charts.js';
import { EXPANSION201_CHARTS } from './song-expansion201-charts.js';
import { EXPANSION202_CHARTS } from './song-expansion202-charts.js';
import { EXPANSION225_CHARTS } from './song-expansion225-charts.js';
import { EXPANSION224_CHARTS } from './song-expansion224-charts.js';
import { EXPANSION223_CHARTS } from './song-expansion223-charts.js';
import { EXPANSION222_CHARTS } from './song-expansion222-charts.js';
import { EXPANSION221_CHARTS } from './song-expansion221-charts.js';
import { EXPANSION220_CHARTS } from './song-expansion220-charts.js';
import { EXPANSION219_CHARTS } from './song-expansion219-charts.js';
import { EXPANSION218_CHARTS } from './song-expansion218-charts.js';
import { EXPANSION217_CHARTS } from './song-expansion217-charts.js';
import { EXPANSION216_CHARTS } from './song-expansion216-charts.js';
import { EXPANSION215_CHARTS } from './song-expansion215-charts.js';
import { EXPANSION214_CHARTS } from './song-expansion214-charts.js';
import { EXPANSION213_CHARTS } from './song-expansion213-charts.js';
import { EXPANSION212_CHARTS } from './song-expansion212-charts.js';
import { EXPANSION211_CHARTS } from './song-expansion211-charts.js';
import { EXPANSION210_CHARTS } from './song-expansion210-charts.js';
import { EXPANSION209_CHARTS } from './song-expansion209-charts.js';
import { EXPANSION208_CHARTS } from './song-expansion208-charts.js';
import { EXPANSION207_CHARTS } from './song-expansion207-charts.js';
import { EXPANSION206_CHARTS } from './song-expansion206-charts.js';
import { EXPANSION205_CHARTS } from './song-expansion205-charts.js';
import { EXPANSION204_CHARTS } from './song-expansion204-charts.js';
import { EXPANSION203_CHARTS } from './song-expansion203-charts.js';
import { EXPANSION197_CHARTS } from './song-expansion197-charts.js';
import { EXPANSION194_CHARTS } from './song-expansion194-charts.js';
import { EXPANSION193_CHARTS } from './song-expansion193-charts.js';
import { EXPANSION192_CHARTS } from './song-expansion192-charts.js';
import { EXPANSION190_CHARTS } from './song-expansion190-charts.js';
import { EXPANSION189_CHARTS } from './song-expansion189-charts.js';
import { EXPANSION188_CHARTS } from './song-expansion188-charts.js';
import { EXPANSION187_CHARTS } from './song-expansion187-charts.js';
import { EXPANSION186_CHARTS } from './song-expansion186-charts.js';
import { EXPANSION185_CHARTS } from './song-expansion185-charts.js';
import { EXPANSION184_CHARTS } from './song-expansion184-charts.js';
import { EXPANSION183_CHARTS } from './song-expansion183-charts.js';
import { EXPANSION182_CHARTS } from './song-expansion182-charts.js';
import { EXPANSION181_CHARTS } from './song-expansion181-charts.js';
import { EXPANSION180_CHARTS } from './song-expansion180-charts.js';
import { EXPANSION179_CHARTS } from './song-expansion179-charts.js';
import { EXPANSION178_CHARTS } from './song-expansion178-charts.js';
import { EXPANSION177_CHARTS } from './song-expansion177-charts.js';
import { EXPANSION176_CHARTS } from './song-expansion176-charts.js';
import { EXPANSION175_CHARTS } from './song-expansion175-charts.js';
import { EXPANSION174_CHARTS } from './song-expansion174-charts.js';
import { EXPANSION173_CHARTS } from './song-expansion173-charts.js';
import { EXPANSION172_CHARTS } from './song-expansion172-charts.js';
import { EXPANSION171_CHARTS } from './song-expansion171-charts.js';
import { EXPANSION170_CHARTS } from './song-expansion170-charts.js';
import { EXPANSION169_CHARTS } from './song-expansion169-charts.js';
import { EXPANSION168_CHARTS } from './song-expansion168-charts.js';
import { EXPANSION167_CHARTS } from './song-expansion167-charts.js';
import { EXPANSION166_CHARTS } from './song-expansion166-charts.js';
import { EXPANSION165_CHARTS } from './song-expansion165-charts.js';
import { EXPANSION164_CHARTS } from './song-expansion164-charts.js';
import { EXPANSION163_CHARTS } from './song-expansion163-charts.js';
import { EXPANSION162_CHARTS } from './song-expansion162-charts.js';
import { EXPANSION161_CHARTS } from './song-expansion161-charts.js';
import { EXPANSION160_CHARTS } from './song-expansion160-charts.js';
import { EXPANSION159_CHARTS } from './song-expansion159-charts.js';
import { EXPANSION158_CHARTS } from './song-expansion158-charts.js';
import { EXPANSION157_CHARTS } from './song-expansion157-charts.js';
import { EXPANSION156_CHARTS } from './song-expansion156-charts.js';
import { EXPANSION155_CHARTS } from './song-expansion155-charts.js';
import { EXPANSION154_CHARTS } from './song-expansion154-charts.js';
import { EXPANSION153_CHARTS } from './song-expansion153-charts.js';
import { EXPANSION152_CHARTS } from './song-expansion152-charts.js';
import { EXPANSION151_CHARTS } from './song-expansion151-charts.js';
import { EXPANSION150_CHARTS } from './song-expansion150-charts.js';
import { EXPANSION149_CHARTS } from './song-expansion149-charts.js';
import { EXPANSION148_CHARTS } from './song-expansion148-charts.js';
import { EXPANSION147_CHARTS } from './song-expansion147-charts.js';
import { EXPANSION146_CHARTS } from './song-expansion146-charts.js';
import { EXPANSION145_CHARTS } from './song-expansion145-charts.js';
import { SING_EXTRA_CHARTS } from './song-sing-extra-charts.js';

const r = (count, ...bars) => {
  const out = [];
  for (let i = 0; i < count; i += 1) out.push(...bars.map((bar) => bar.slice()));
  return out;
};

const sec = (name, bars, options = {}) => ({ name, bars, ...options });

// ---------------------------------------------------------------------------
// Sweet Home Alabama — Lynyrd Skynyrd
// Main cell: D and C share a bar (2 beats each), then G rings for a bar.
// ---------------------------------------------------------------------------
const SHA_MAIN = [['D', 'C'], ['G']];
const SHA_CHORUS = [...r(3, ...SHA_MAIN), ['D', 'C'], ['G'], ['F', 'C']];

// ---------------------------------------------------------------------------
// Good Riddance (Time of Your Life) — Green Day
// ---------------------------------------------------------------------------
const GR_VERSE = [['G'], ['C', 'D'], ['G'], ['C', 'D'], ['Em', 'D'], ['C', 'G'], ['Em', 'D'], ['C', 'G']];
const GR_CHORUS = [['Em', 'G'], ['Em', 'G'], ['Em', 'D'], ['G']];
const GR_INTERLUDE = [['G'], ['C', 'D'], ['G'], ['C', 'D']];

// ---------------------------------------------------------------------------
// Wonderwall — Oasis (capo 2 shapes, simplified chord names)
// ---------------------------------------------------------------------------
const W_MAIN = [['Em', 'G'], ['D', 'A']];
const W_VERSE1 = [...r(3, ...W_MAIN), ['C', 'D'], ['A']];
const W_VERSE2 = r(4, ...W_MAIN);
const W_BRIDGE = [['C', 'D'], ['Em'], ['C', 'D'], ['Em'], ['C', 'D'], ['G'], ['Em'], ['G', 'A']];
const W_CHORUS = [['C', 'Em'], ['G', 'Em']];

// ---------------------------------------------------------------------------
// Don't Look Back in Anger — Oasis (E and F are the easy shapes for E7/Fm6)
// ---------------------------------------------------------------------------
const DLB_VERSE = [['C', 'G'], ['Am'], ['E'], ['F', 'G'], ['C'], ['Am', 'G']];
const DLB_PRE = [['F'], ['C'], ['F'], ['C'], ['F'], ['C'], ['G'], ['E'], ['Am', 'G'], ['F', 'G']];
const DLB_CHORUS = [
  ['C', 'G'], ['Am', 'E'], ['F'], ['G'], ['C'], ['Am', 'G'],
  ['C', 'G'], ['Am', 'E'], ['F', 'G'], ['C', 'G'], ['Am', 'E'], ['F', 'G'], ['C'], ['Am', 'G']
];

// ---------------------------------------------------------------------------
// Highway to Hell — AC/DC
// ---------------------------------------------------------------------------
const HTH_VERSE = [['A', 'D', 'G'], ['D', 'G'], ['D', 'G', 'D', 'A']];
const HTH_VERSE_END = [['A', 'D', 'G'], ['D', 'G'], ['D', 'G', 'D', 'E5']];
const HTH_CHORUS = [['A', 'A', 'A', 'D'], ['G', 'D']];

// ---------------------------------------------------------------------------
// Back in Black — AC/DC
// ---------------------------------------------------------------------------
const BIB_INTRO = [['E5', 'D5', 'A5', 'A5'], ['E5', 'D5', 'A5', 'A5']];
const BIB_VERSE = [['E5', 'D5'], ['A5']];
const BIB_CHORUS = [
  ['A5', 'E5', 'B5'],
  ['A5', 'B5', 'A5', 'E5', 'B5'],
  ['A5', 'B5', 'A5', 'D', 'A5'],
  ['G', 'A5', 'G5', 'D', 'A5'],
  ['G', 'A5', 'E5', 'B5', 'A5', 'B5', 'A5', 'E5', 'B5', 'A5'],
  ['B5', 'G'],
  ['D']
];
const BIB_CHORUS_END = [...BIB_CHORUS.slice(0, 6), ['D', 'A5']];

// ---------------------------------------------------------------------------
// In Bloom — Nirvana
// ---------------------------------------------------------------------------
const IB_VERSE = [...r(3, ['Bb5', 'Gb5'], ['Eb5', 'B5', 'A5']), ['Bb5', 'Gb5'], ['Eb5', 'B5', 'D5']];
const IB_CHORUS = [
  ...r(2, ['Bb5', 'G5'], ['Bb5', 'G5'], ['Bb5', 'G5'], ['Bb5', 'G5'], ['C5', 'Eb5'], ['C5', 'Eb5']),
  ...r(2, ['Bb5', 'G5'], ['F5', 'Ab5'])
];

// ---------------------------------------------------------------------------
// Smells Like Teen Spirit — Nirvana
// ---------------------------------------------------------------------------
const SLTS_MAIN = [['F5', 'Bb5'], ['Ab5', 'Db5']];
const SLTS_BRIDGE = [['F5', 'E5', 'F5', 'Gb5'], ['F5', 'E5', 'F5', 'Bb5', 'Ab5', 'G5']];

// ---------------------------------------------------------------------------
// About a Girl — Nirvana
// ---------------------------------------------------------------------------
const AAG_MAIN = [['Em', 'G']];
const AAG_CHORUS = [['C#5'], ['F#5'], ['C#5'], ['F#5'], ['E5'], ['A5', 'C5'], ...r(4, ...AAG_MAIN)];
const AAG_SOLO = [['C#5'], ['F#5'], ['C#5'], ['F#5'], ['E5', 'A5'], ['C5']];

// ---------------------------------------------------------------------------
// Enter Sandman — Metallica
// ---------------------------------------------------------------------------
const ES_RIFF = [['E5'], ['E5'], ['E5', 'G5', 'F#5', 'G5', 'F#5'], ['E5', 'G5', 'F#5', 'G5', 'F#5']];
const ES_VERSE = [['E5'], ['F5', 'E5'], ['F5', 'E5'], ['G5'], ['F#5', 'G5', 'F#5']];
const ES_CHORUS = [
  ['F#5', 'B5', 'F#5', 'B5'],
  ['F#5', 'B5', 'E5'],
  ['F#5', 'B5', 'E5'],
  ['G5', 'F#5', 'G5', 'F#5', 'E5']
];

// ---------------------------------------------------------------------------
// For Whom the Bell Tolls — Metallica
// ---------------------------------------------------------------------------
const FWTBT_INTRO = [['F#5'], ['E5'], ['E5', 'F#5'], ['E5'], ['E5', 'F#5']];
const FWTBT_RIFF_A = [
  ['E5', 'G5', 'F#5', 'F5', 'E5', 'G5', 'F#5', 'F5'],
  ['E5', 'G5', 'F#5', 'F5', 'E5', 'F#5', 'G5', 'A5']
];
const FWTBT_BRIDGE_RIFF = [['E5'], ['E5'], ['G5'], ['G5'], ['E5'], ['E5'], ['G5'], ['C5', 'A5']];
const FWTBT_CHORUS_RIFF = [
  ['E5', 'E5', 'E5', 'G5', 'E5', 'E5', 'E5', 'A5'],
  ['E5', 'E5', 'E5', 'G5', 'Bb5', 'F#5']
];
const FWTBT_VERSE = [['Em'], ['G'], ['Em'], ['G', 'C', 'A']];
const FWTBT_CHORUS = [['Bb5', 'F#5', 'E5'], ['Bb5', 'F#5', 'F5', 'E5']];

// ---------------------------------------------------------------------------
// Basket Case — Green Day (Eb standard, sounding chord names)
// ---------------------------------------------------------------------------
const BC_VERSE = [['Eb5'], ['Bb5'], ['C5'], ['G5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Bb5']];
const BC_CHORUS = [
  ['Ab5'], ['Bb5'], ['Eb5'], ['Eb5'], ['Ab5'], ['Bb5'], ['Eb5'], ['Eb5'],
  ['Ab5'], ['Bb5'], ['Eb5', 'Db5'], ['C5'], ['Ab5'], ['Bb5']
];
const BC_INSTR1 = [['Eb5', 'Bb5', 'C5'], ['C5', 'Bb5', 'Eb5'], ['Eb5', 'Bb5', 'C5'], ['C5', 'Bb5']];
const BC_INSTR2 = [...r(4, ['Eb5', 'Bb5', 'C5'], ['C5', 'Bb5']), ['Ab5'], ['Ab5'], ['Bb5'], ['Bb5']];
const BC_OUTRO = [...r(4, ['Eb5'], ['C5', 'C5', 'C5'], ['Ab5', 'C5'], ['Bb5']), ['Ab5', 'Eb5'], ['Bb5']];

// ---------------------------------------------------------------------------
// Boulevard of Broken Dreams — Green Day (capo 1 shapes)
// ---------------------------------------------------------------------------
const BBD_INTRO = [['E5', 'G5'], ['D5', 'A5']];
const BBD_VERSE = [...r(6, ['Em', 'G'], ['D', 'A']), ['Em', 'G'], ['D', 'A5', 'B5']];
const BBD_CHORUS = [...r(3, ['C5', 'G5'], ['D5', 'E5']), ['C5', 'G5'], ['B5']];

// ---------------------------------------------------------------------------
// Killing in the Name — Rage Against the Machine (Drop D)
// ---------------------------------------------------------------------------
const KITN_VERSE = [['D5', 'F5', 'E5']];
const KITN_CHORUS_A = [['D5'], ['D5', 'F5', 'E5', 'D5'], ['D5'], ['D5', 'C5']];
const KITN_CHORUS_B = [['D5', 'F5', 'G5', 'A5']];

// ---------------------------------------------------------------------------
// Seven Nation Army — The White Stripes
// ---------------------------------------------------------------------------
const SNA_MAIN = [['Em'], ['C', 'B5']];
const SNA_CHORUS = [['Em'], ['C', 'B5'], ['Em'], ['C', 'D', 'C', 'B5', 'A']];

// ---------------------------------------------------------------------------
// Californication — Red Hot Chili Peppers (F is the easy shape for Fmaj7)
// ---------------------------------------------------------------------------
const CAL_VERSE = [['Am'], ['F'], ['Am'], ['F'], ['Am'], ['F'], ['Am'], ['F'], ['C'], ['G'], ['F'], ['Dm']];
const CAL_PRE = [['Am'], ['F'], ['Am'], ['F'], ['Am'], ['F'], ['Am'], ['F']];
const CAL_CHORUS = [['C', 'G'], ['Dm', 'Am'], ['C', 'G'], ['Dm']];
const CAL_SOLO = [
  ['F#m'], ['D'], ['F#m'], ['D'], ['Bm', 'D'], ['A', 'E'], ['F#m'], ['D'],
  ['F#m'], ['D'], ['Bm', 'D'], ['A', 'E'], ['Bm', 'D'], ['A', 'E'], ['Bm', 'D'], ['A', 'E']
];

// ---------------------------------------------------------------------------
// American Idiot — Green Day (standard tuning power-chord shapes)
// ---------------------------------------------------------------------------
const AI_RIFF = [['Ab5', 'Db5'], ['Gb5', 'Db5', 'Ab5', 'Gb5'], ['Ab5', 'Db5'], ['Gb5', 'Db5', 'Ab5', 'G5']];
const AI_VERSE = [['Ab5'], ['Ab5'], ['Ab5', 'Db5'], ['Gb5', 'Db5', 'Ab5', 'Gb5']];
const AI_CHORUS = [
  ['Db5'], ['Db5'], ['Ab5'], ['Ab5'], ['Eb5'], ['Eb5'], ['Ab5'], ['Ab5'],
  ['Db5'], ['Db5'], ['Ab5'], ['Ab5'], ['Eb5'], ['Eb5'], ['Ab5'], ['Ab5']
];

export const FULL_CHARTS = {
  'sweet-home-alabama': {
    bpm: 96,
    sections: [
      sec('Intro', r(4, ...SHA_MAIN)),
      sec('Verse 1', r(4, ...SHA_MAIN)),
      sec('Interlude', r(2, ...SHA_MAIN)),
      sec('Verse 2', r(4, ...SHA_MAIN)),
      sec('Chorus', SHA_CHORUS),
      sec('Solo 1', r(2, ...SHA_MAIN)),
      sec('Verse 3', [...SHA_MAIN, ['F', 'C'], ['D'], ...r(3, ...SHA_MAIN)]),
      sec('Chorus 2', SHA_CHORUS),
      sec('Solo 2', r(8, ...SHA_MAIN)),
      sec('Interlude 2', r(2, ...SHA_MAIN)),
      sec('Verse 4', r(4, ...SHA_MAIN)),
      sec('Chorus (final)', SHA_CHORUS, { repeat: 2 }),
      sec('Outro', r(6, ...SHA_MAIN))
    ]
  },
  'good-riddance': {
    bpm: 96,
    sections: [
      sec('Intro', [['G'], ['C', 'D']], { repeat: 2 }),
      sec('Verse 1', GR_VERSE),
      sec('Chorus', GR_CHORUS),
      sec('Interlude', GR_INTERLUDE),
      sec('Verse 2', GR_VERSE),
      sec('Chorus 2', GR_CHORUS),
      sec('Instrumental', [...r(4, ['G'], ['C', 'D']), ...r(2, ['Em', 'D'], ['C', 'G'])]),
      sec('Chorus 3', GR_CHORUS),
      sec('Interlude 2', GR_INTERLUDE),
      sec('Chorus 4', GR_CHORUS),
      sec('Outro', [['G'], ['C', 'D'], ['G'], ['C', 'D'], ['G']])
    ]
  },
  'wonderwall': {
    bpm: 88,
    sections: [
      sec('Intro', W_MAIN, { repeat: 4 }),
      sec('Verse 1', W_VERSE1),
      sec('Verse 2', W_VERSE2),
      sec('Bridge 1', W_BRIDGE),
      sec('Chorus', W_CHORUS, { repeat: 4 }),
      sec('Verse 3', W_VERSE1),
      sec('Bridge 2', W_BRIDGE),
      sec('Chorus 2', W_CHORUS, { repeat: 2 }),
      sec('Outro', W_CHORUS, { repeat: 6 }),
      sec('Instrumental', W_CHORUS, { repeat: 8 })
    ]
  },
  'dont-look-back-in-anger': {
    bpm: 84,
    sections: [
      sec('Intro', [['C'], ['F'], ['C'], ['F']]),
      sec('Verse 1', DLB_VERSE, { repeat: 2 }),
      sec('Pre-Chorus', DLB_PRE),
      sec('Chorus', DLB_CHORUS),
      sec('Verse 2', DLB_VERSE, { repeat: 2 }),
      sec('Pre-Chorus 2', DLB_PRE),
      sec('Chorus 2', DLB_CHORUS),
      sec('Solo', [...r(3, ['F'], ['C']), ['G'], ['E'], ['Am', 'G'], ['F'], ['G'], ['G']]),
      sec('Chorus (final)', [...DLB_CHORUS, ['F'], ['C']])
    ]
  },
  'highway-to-hell': {
    bpm: 116,
    sections: [
      sec('Intro', [['A'], ['D', 'G'], ['D', 'G'], ['D', 'G'], ['D', 'A']], { repeat: 2 }),
      sec('Verse 1', [...HTH_VERSE, ...HTH_VERSE, ...HTH_VERSE, ...HTH_VERSE_END]),
      sec('Chorus', HTH_CHORUS, { repeat: 4 }),
      sec('Verse 2', [...HTH_VERSE, ...HTH_VERSE, ...HTH_VERSE, ...HTH_VERSE_END]),
      sec('Chorus 2', HTH_CHORUS, { repeat: 4 }),
      sec('Bridge', [['D'], ['D']]),
      sec('Solo', [...r(6, ['A', 'D'], ['D', 'G', 'D']), ['A', 'D'], ['D', 'G']]),
      sec('Chorus (final)', HTH_CHORUS, { repeat: 4 }),
      sec('Outro', [...r(8, ['D', 'A', 'A', 'A', 'D', 'G']), ['A']])
    ]
  },
  'back-in-black': {
    bpm: 92,
    sections: [
      sec('Intro', BIB_INTRO, { repeat: 2 }),
      sec('Verse 1', BIB_VERSE, { repeat: 4 }),
      sec('Chorus', BIB_CHORUS),
      sec('Verse 2', BIB_VERSE, { repeat: 4 }),
      sec('Chorus 2', BIB_CHORUS),
      sec('Solo', [['E5', 'D5', 'A5', 'A5'], ['E5']], { repeat: 4 }),
      sec('Instrumental', [['E5', 'D5', 'A5', 'A5'], ['E5']], { repeat: 10 }),
      sec('Chorus 3', BIB_CHORUS),
      sec('Instrumental 2', [['E5', 'E5', 'E5', 'E5'], ['A5', 'A5', 'E5', 'E5']]),
      sec('Chorus (final)', BIB_CHORUS_END),
      sec('Outro', [['E5', 'D5', 'A5', 'A5'], ['E5'], ['E5', 'D5', 'A5', 'A5'], ['E5', 'A5', 'E5', 'A5']])
    ]
  },
  'in-bloom': {
    bpm: 78,
    sections: [
      sec('Intro', [...r(2, ['Bb5', 'G5'], ['F5', 'Ab5']), ...r(2, ['Bb5', 'Gb5'], ['Eb5', 'B5', 'A5'])]),
      sec('Verse 1', IB_VERSE),
      sec('Chorus', IB_CHORUS),
      sec('Verse 2', IB_VERSE),
      sec('Chorus 2', IB_CHORUS),
      sec('Solo', IB_VERSE),
      sec('Chorus 3', IB_CHORUS),
      sec('Outro', [...r(2, ['Bb5', 'G5'], ['F5', 'Ab5']), ['Bb5']])
    ]
  },
  'smells-like-teen-spirit': {
    bpm: 117,
    sections: [
      sec('Intro', SLTS_MAIN, { repeat: 2 }),
      sec('Band in', SLTS_MAIN, { repeat: 4 }),
      sec('Pre-Verse', SLTS_MAIN, { repeat: 2 }),
      sec('Verse 1', SLTS_MAIN, { repeat: 4 }),
      sec('Build', SLTS_MAIN, { repeat: 4 }),
      sec('Chorus', SLTS_MAIN, { repeat: 6 }),
      sec('Bridge', SLTS_BRIDGE, { repeat: 2 }),
      sec('Pre-Verse 2', SLTS_MAIN, { repeat: 2 }),
      sec('Verse 2', SLTS_MAIN, { repeat: 4 }),
      sec('Build 2', SLTS_MAIN, { repeat: 4 }),
      sec('Chorus 2', SLTS_MAIN, { repeat: 6 }),
      sec('Bridge 2', SLTS_BRIDGE, { repeat: 2 }),
      sec('Solo', SLTS_MAIN, { repeat: 8 }),
      sec('Verse 3', SLTS_MAIN, { repeat: 4 }),
      sec('Build 3', SLTS_MAIN, { repeat: 4 }),
      sec('Chorus 3', SLTS_MAIN, { repeat: 6 }),
      sec('Outro', SLTS_MAIN, { repeat: 4 })
    ]
  },
  'about-a-girl': {
    bpm: 121,
    sections: [
      sec('Intro', AAG_MAIN, { repeat: 8 }),
      sec('Verse 1', AAG_MAIN, { repeat: 8 }),
      sec('Chorus', AAG_CHORUS),
      sec('Instrumental', AAG_MAIN, { repeat: 4 }),
      sec('Verse 2', AAG_MAIN, { repeat: 8 }),
      sec('Chorus 2', AAG_CHORUS),
      sec('Solo', AAG_SOLO),
      sec('Interlude', AAG_MAIN, { repeat: 2 }),
      sec('Verse 3', AAG_MAIN, { repeat: 8 }),
      sec('Chorus 3', AAG_CHORUS),
      sec('Outro', AAG_MAIN, { repeat: 4 })
    ]
  },
  'enter-sandman': {
    bpm: 123,
    sections: [
      sec('Intro', ES_RIFF, { repeat: 12 }),
      sec('Verse 1', ES_VERSE, { repeat: 2 }),
      sec('Pre-Chorus', [['F#5']], { repeat: 2, bpm: 62 }),
      sec('Chorus', ES_CHORUS),
      sec('Post-Chorus', [['E5', 'G5', 'F#5', 'G5', 'F#5']], { repeat: 2 }),
      sec('Verse 2', ES_VERSE, { repeat: 2 }),
      sec('Pre-Chorus 2', [['F#5']], { repeat: 2, bpm: 62 }),
      sec('Chorus 2', ES_CHORUS),
      sec('Solo', [
        ...r(2, ['E5', 'G5', 'F#5', 'G5', 'F#5']),
        ['F#5', 'B5', 'F#5', 'B5', 'F#5'],
        ['B5', 'E5', 'F#5', 'B5', 'E5'],
        ['E5']
      ]),
      sec('Bridge', [['F#5']], { repeat: 2, bpm: 62 }),
      sec('Chorus 3', ES_CHORUS, { repeat: 6 }),
      sec('Riff', [['E5'], ['E5', 'G5', 'F#5', 'G5', 'F#5', 'E5']]),
      sec('Outro', [['E5']], { repeat: 8 })
    ]
  },
  'for-whom-the-bell-tolls': {
    bpm: 112,
    sections: [
      sec('Intro', FWTBT_INTRO, { repeat: 8 }),
      sec('Riff A', FWTBT_RIFF_A, { repeat: 4 }),
      sec('Bridge Riff', FWTBT_BRIDGE_RIFF, { repeat: 4 }),
      sec('Chorus Riff', FWTBT_CHORUS_RIFF, { repeat: 4 }),
      sec('Verse 1', FWTBT_VERSE, { repeat: 2 }),
      sec('Chorus', FWTBT_CHORUS, { repeat: 2 }),
      sec('Solo', [['E5', 'G5', 'E5', 'G5', 'C5', 'A5'], ['E5', 'G5', 'E5', 'G5', 'C5', 'A5']], { repeat: 4 }),
      sec('Bridge 2', [['E5', 'Bb5', 'F#5'], ['E5', 'Bb5', 'F#5', 'F5']], { repeat: 2 }),
      sec('Verse 2', FWTBT_VERSE, { repeat: 2 }),
      sec('Chorus 2', FWTBT_CHORUS, { repeat: 2 }),
      sec('Bridge 3', [['E5', 'G5', 'E5', 'B5']], { repeat: 4 }),
      sec('Outro', [['E5']], { repeat: 8 })
    ]
  },
  'basket-case': {
    bpm: 170,
    sections: [
      sec('Verse 1', BC_VERSE, { repeat: 2 }),
      sec('Chorus 1', BC_CHORUS),
      sec('Instrumental 1', BC_INSTR1),
      sec('Verse 2', BC_VERSE, { repeat: 2 }),
      sec('Chorus 2', BC_CHORUS),
      sec('Instrumental 2', BC_INSTR2),
      sec('Instrumental 3', BC_VERSE, { repeat: 2 }),
      sec('Chorus 3', BC_CHORUS),
      sec('Outro', BC_OUTRO)
    ]
  },
  'boulevard-of-broken-dreams': {
    bpm: 84,
    sections: [
      sec('Intro', BBD_INTRO, { repeat: 2 }),
      sec('Verse 1', BBD_VERSE),
      sec('Chorus 1', BBD_CHORUS),
      sec('Interlude', BBD_INTRO, { repeat: 2 }),
      sec('Verse 2', BBD_VERSE),
      sec('Chorus 2', BBD_CHORUS),
      sec('Interlude 2', [['E5', 'G5'], ['D5', 'A5'], ['Em', 'G'], ['D', 'A5', 'B5']]),
      sec('Solo', [...r(2, ['C', 'G'], ['D', 'Em']), ['C'], ['G'], ['D', 'Em'], ['C'], ['G'], ['B']]),
      sec('Verse 3', BBD_VERSE),
      sec('Chorus 3', [...r(3, ['C5', 'G5'], ['D5', 'E5']), ['C5', 'G5'], ['C5'], ['C5']]),
      sec('Outro', [['E5', 'C5'], ['D5', 'A5'], ['G5', 'Eb5']], { repeat: 4 })
    ]
  },
  'killing-in-the-name': {
    bpm: 88,
    sections: [
      sec('Intro', [['D5'], ['D5'], ['D5'], ['D5'], ...r(8, ['D5', 'Eb5']), ...r(4, ['D5', 'Eb5'])]),
      sec('Riff', [['D5', 'Eb5']], { repeat: 8 }),
      sec('Verse 1', KITN_VERSE, { repeat: 8 }),
      sec('Chorus', KITN_CHORUS_A, { repeat: 2 }),
      sec('Bridge', [['D5']], { repeat: 8 }),
      sec('Chorus 2', KITN_CHORUS_B, { repeat: 8 }),
      sec('Verse 2', KITN_VERSE, { repeat: 8 }),
      sec('Chorus 3', KITN_CHORUS_A, { repeat: 2 }),
      sec('Bridge 2', [['D5']], { repeat: 8 }),
      sec('Chorus 4', KITN_CHORUS_B, { repeat: 8 }),
      sec('Solo', KITN_CHORUS_B, { repeat: 16 }),
      sec('Outro', [
        ['D5'], ['E5'], ['F5'], ['G5'], ['A5'], ['Bb5'], ['C5'], ['D5'],
        ...r(4, ['D5', 'F5', 'G5', 'A5']),
        ['D5'], ['D5'], ['D5'], ['D5', 'Eb5']
      ])
    ]
  },
  'seven-nation-army': {
    bpm: 124,
    sections: [
      sec('Intro', SNA_MAIN, { repeat: 4 }),
      sec('Verse 1', SNA_MAIN, { repeat: 8 }),
      sec('Pre-Chorus', [['G'], ['A']]),
      sec('Chorus', SNA_CHORUS, { repeat: 2 }),
      sec('Post-Chorus', [['G'], ['A']]),
      sec('Interlude', SNA_MAIN, { repeat: 4 }),
      sec('Verse 2', SNA_MAIN, { repeat: 8 }),
      sec('Pre-Chorus 2', [['G'], ['A']]),
      sec('Chorus 2', SNA_CHORUS, { repeat: 2 }),
      sec('Post-Chorus 2', [['G'], ['A']]),
      sec('Interlude 2', SNA_MAIN, { repeat: 4 }),
      sec('Verse 3', SNA_MAIN, { repeat: 8 }),
      sec('Pre-Chorus 3', [['G'], ['A']]),
      sec('Outro', SNA_MAIN, { repeat: 8 })
    ]
  },
  'californication': {
    bpm: 96,
    sections: [
      sec('Intro', [['Am'], ['F'], ['Am'], ['F']], { repeat: 2 }),
      sec('Verse 1', CAL_VERSE),
      sec('Interlude', [['Am'], ['F'], ['Am'], ['F']]),
      sec('Verse 2', CAL_VERSE),
      sec('Interlude 2', [['Am'], ['F'], ['Am'], ['F']]),
      sec('Pre-Chorus', CAL_PRE),
      sec('Chorus', CAL_CHORUS, { repeat: 2 }),
      sec('Interlude 3', [['Am'], ['F'], ['Am'], ['F']]),
      sec('Verse 3', CAL_VERSE),
      sec('Interlude 4', [['Am'], ['F'], ['Am'], ['F']]),
      sec('Verse 4', CAL_VERSE),
      sec('Interlude 5', [['Am'], ['F'], ['Am'], ['F']]),
      sec('Pre-Chorus 2', CAL_PRE),
      sec('Chorus 2', CAL_CHORUS, { repeat: 2 }),
      sec('Solo', CAL_SOLO),
      sec('Interlude 6', [['Am'], ['F'], ['Am'], ['F']]),
      sec('Verse 5', CAL_VERSE),
      sec('Interlude 7', [['Am'], ['F'], ['Am'], ['F']]),
      sec('Pre-Chorus 3', CAL_PRE),
      sec('Chorus 3', CAL_CHORUS, { repeat: 2 })
    ]
  },
  'american-idiot': {
    bpm: 186,
    sections: [
      sec('Intro', AI_RIFF, { repeat: 2 }),
      sec('Verse 1', AI_VERSE, { repeat: 4 }),
      sec('Chorus 1', AI_CHORUS),
      sec('Instrumental 1', AI_RIFF),
      sec('Verse 2', AI_VERSE, { repeat: 4 }),
      sec('Chorus 2', AI_CHORUS),
      sec('Instrumental 2', AI_RIFF, { repeat: 4 }),
      sec('Bridge', [['Ab5', 'Db5', 'Gb5', 'Db5', 'Ab5', 'Gb5'], ['Ab5', 'Db5', 'Gb5', 'Db5', 'Ab5']], { repeat: 2 }),
      sec('Solo', AI_RIFF, { repeat: 2 }),
      sec('Outro', AI_RIFF, { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Batch 2: famous songs that were short before, plus more playlist songs.
  // -------------------------------------------------------------------------

  'master-of-puppets': {
    bpm: 212,
    sections: [
      sec('Intro', [...r(4, ['E5', 'D5', 'C#5', 'C5', 'Em'], ['D5', 'C#5', 'C5', 'Em']), ['B5'], ['E5', 'Em']], { repeat: 2 }),
      sec('Verse 1', [...r(4, ['Em']), ...r(4, ['F#m']), ['B5']], { repeat: 2 }),
      sec('Pre-Chorus', [
        ['E5', 'D5', 'E5'],
        ['C5', 'B5', 'D#5', 'B5', 'E5', 'D5', 'E5'],
        ['C5', 'B5', 'D#5', 'E5', 'D5', 'E5'],
        ['C5', 'B5', 'D#5', 'E5', 'D5', 'E5'],
        ['B5', 'D#5', 'E5', 'D5', 'E5'],
        ['F5']
      ], { repeat: 2 }),
      sec('Chorus 1', [['E5'], ['G5'], ['C5'], ['B5'], ['A5'], ['D5'], ['C5'], ['B5'], ['E5'], ['D5'], ['C5']], { repeat: 2 }),
      sec('Chorus 2', [['E5'], ['F5'], ['E5'], ['C5'], ['E5'], ['F5'], ['B5']], { repeat: 2 }),
      sec('Interlude 1', [['E5', 'D5', 'C#5', 'C5']], { repeat: 8 }),
      sec('Verse 2', [...r(4, ['Em']), ...r(4, ['F#m']), ['B5']], { repeat: 2 }),
      sec('Pre-Chorus 2', [
        ['E5', 'D5', 'E5'],
        ['C5', 'B5', 'D#5', 'B5', 'E5', 'D5', 'E5'],
        ['C5', 'B5', 'D#5', 'E5', 'D5', 'E5'],
        ['C5', 'B5', 'D#5', 'E5', 'D5', 'E5'],
        ['B5', 'D#5', 'E5', 'D5', 'E5'],
        ['F5']
      ], { repeat: 2 }),
      sec('Chorus 3', [['E5'], ['G5'], ['C5'], ['B5'], ['A5'], ['D5'], ['C5'], ['B5'], ['E5'], ['D5'], ['C5']], { repeat: 2 }),
      sec('Chorus 4', [['E5'], ['F5'], ['E5'], ['C5'], ['E5'], ['F5'], ['B5']], { repeat: 2 }),
      sec('Interlude 2 (clean)', [['Em'], ['D', 'C'], ['C'], ['B7']], { repeat: 4, bpm: 105 }),
      sec('Solo 1 (clean)', [['Em'], ['D', 'C'], ['C'], ['B7']], { repeat: 4, bpm: 105 }),
      sec('Interlude 3', [['E5', 'D5', 'C5', 'A5', 'B5', 'D#5']], { repeat: 24 }),
      sec('Bridge', [
        ['F#5', 'G5', 'F#5'],
        ['G5', 'F#5', 'G5', 'F#5', 'G5'],
        ['F#5', 'G5', 'F#5', 'G5'],
        ['F#5', 'G5', 'F#5'],
        ['G5', 'C#5', 'F#5', 'G5', 'F#5', 'G5'],
        ['F#5', 'G5', 'F#5', 'G5'],
        ['F#5', 'G5', 'F#5', 'G5'],
        ['F#5', 'G#5', 'F#5', 'G5'],
        ['G5', 'F#5']
      ], { repeat: 4 }),
      sec('Solo 2', [
        ...r(24, ['Em']),
        ...r(16, ['E5', 'F#5', 'G5', 'F#5', 'G5', 'F#5', 'G5', 'F#5', 'G5', 'F#5', 'G5', 'C#5']),
        ...r(8, ['Em'])
      ]),
      sec('Interlude 4', [['E5', 'D5', 'C#5', 'C5']], { repeat: 8 }),
      sec('Verse 3', [...r(4, ['Em']), ...r(4, ['F#m']), ['B5']], { repeat: 2 }),
      sec('Pre-Chorus 3', [
        ['E5', 'D5', 'E5'],
        ['C5', 'B5', 'D#5', 'B5', 'E5', 'D5', 'E5'],
        ['C5', 'B5', 'D#5', 'E5', 'D5', 'E5'],
        ['C5', 'B5', 'D#5', 'E5', 'D5', 'E5'],
        ['B5', 'D#5', 'E5', 'D5', 'E5'],
        ['F5']
      ], { repeat: 2 }),
      sec('Chorus 5', [['E5'], ['G5'], ['C5'], ['B5'], ['A5'], ['D5'], ['C5'], ['B5'], ['E5'], ['D5'], ['C5']], { repeat: 2 }),
      sec('Chorus 6', [['E5'], ['F5'], ['E5'], ['C5'], ['E5'], ['F5'], ['B5']], { repeat: 2 }),
      sec('Outro', [...r(12, ['B5'], ['E5'], ['C5', 'E5'], ['Em']), ['A5', 'E5']])
    ]
  },
  'nothing-else-matters': {
    bpm: 71,
    sections: [
      sec('Intro', [
        ['Em'], ['Em'], ['Em'], ['Em'], ['Em'], ['Em'], ['Am'], ['Am'], ['C'], ['D'],
        ['Em'], ['Em'], ['Em'], ['Em'], ['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['Em'], ['D', 'C'],
        ['G', 'B7'], ['Em'], ['Em']
      ]),
      sec('Verse 1', [['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['G', 'B7'], ['Em']]),
      sec('Verse 2', [['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['G', 'B7'], ['Em']]),
      sec('Verse 3', [['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['G', 'B7'], ['Em', 'C', 'A']]),
      sec('Chorus 1', [['D'], ['C', 'A'], ['D'], ['C', 'A'], ['D'], ['Em']]),
      sec('Verse 4', [['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['G', 'B7'], ['Em', 'C', 'A']]),
      sec('Chorus 2', [['D'], ['C', 'A'], ['D'], ['C', 'A'], ['D'], ['C', 'A'], ['D'], ['C', 'A'], ['D'], ['Em']]),
      sec('Solo', [['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['G', 'B7'], ['Em'], ['Em']]),
      sec('Verse 5', [['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['Em'], ['D', 'C'], ['G', 'B7'], ['Em']]),
      sec('Outro', [...r(3, ['Em'], ['Em'], ['Em'], ['Em'], ['Em']), ['Em'], ['Em'], ['Em']])
    ]
  },
  'one': {
    bpm: 106,
    sections: [
      sec('Intro (clean)', [...r(4, ['Bm', 'Gmaj7'], ['Bm', 'Gmaj7'], ['Bm', 'D/A', 'Gmaj7']), ['Em', 'F#m', 'G5', 'A5', 'D'], ['G', 'F', 'Em']]),
      sec('Intro Solo', r(2, ['Bm', 'Gmaj7'], ['Bm', 'Gmaj7'], ['Bm', 'D/A', 'Gmaj7'])),
      sec('Verse 1', r(2, ['Bm'], ['Gmaj7'], ['Bm'], ['Gmaj7'], ['Bm'], ['D/A'], ['Gmaj7'])),
      sec('Chorus 1', [['G5', 'A5', 'B5', 'A5', 'G5', 'F#5', 'B5', 'A5'], ['B5', 'C#5', 'B5', 'A5']], { repeat: 4 }),
      sec('Verse 2', r(2, ['Bm'], ['Gmaj7'], ['Bm'], ['Gmaj7'], ['Bm'], ['D/A'], ['Gmaj7'])),
      sec('Chorus 2', [['G5', 'A5', 'B5', 'A5', 'G5', 'F#5', 'B5', 'A5'], ['B5', 'C#5', 'B5', 'A5']], { repeat: 4 }),
      sec('Solo', [['D', 'G', 'F', 'Em'], ['D', 'G', 'F', 'Em'], ['Em', 'D', 'G', 'F'], ['Em', 'D', 'G', 'F']], { repeat: 4 }),
      sec('Chorus 3', [
        ['Em', 'G5', 'A5', 'B5', 'A5', 'G5', 'F#5', 'B5', 'A5'],
        ['B5', 'C#5', 'B5', 'A5', 'B5', 'C#5'],
        ['G5', 'A5', 'B5', 'A5', 'G5', 'F#5', 'B5', 'A5'],
        ['B5', 'C#5', 'B5', 'A5', 'B5', 'C#5', 'G5']
      ], { repeat: 2 }),
      sec('Instrumental', [
        ['A5', 'B5', 'A5', 'G5', 'F#5', 'B5'],
        ['Am', 'G', 'B', 'C'],
        ['C/E', 'D', 'B5', 'C5', 'C/E'],
        ['E5', 'F5']
      ], { repeat: 2 }),
      sec('Interlude 1', [...r(4, ['E5']), ['F5']], { repeat: 2 }),
      sec('Instrumental 2', [['E5', 'F5', 'E5'], ['E5', 'F5', 'E5']], { repeat: 2 }),
      sec('Interlude 2', [...r(4, ['E5']), ['F5']], { repeat: 2 }),
      sec('Instrumental 3', [['E5', 'F5']], { repeat: 4 }),
      sec('Solo (outro)', [
        ['E5', 'F5', 'E5'], ['F5', 'G5', 'E5'], ['F5', 'G5'], ['G5', 'C#5'],
        ['F5', 'G5'], ['C#5', 'F5', 'G5'], ['F5'], ['G5', 'F5'],
        ['E5', 'F5'], ['E5'], ['E5', 'F5'], ['E5', 'F5', 'E5'],
        ['F5', 'E5', 'F5'], ['G5', 'E5'], ['F5', 'G5', 'E5'], ['F5', 'E5']
      ], { repeat: 3 })
    ]
  },
  'fade-to-black': {
    bpm: 116,
    sections: [
      sec('Intro (acoustic)', [
        ['Bm', 'Bm/A'], ['Bm', 'A/C#'], ['Bm', 'Bm/A', 'Bm'], ['A/C#', 'Bm', 'Bm/A'],
        ['Bm', 'A/C#', 'Bm', 'Bm/A'], ['Bm', 'A/C#', 'F6', 'E/G#', 'E/B']
      ], { repeat: 6 }),
      sec('Pre-Verse Melody', [['Am', 'C', 'G', 'Em']], { repeat: 4 }),
      sec('Verse 1', [
        ['Am', 'C', 'G', 'Em'], ['Am', 'C', 'G', 'Em'], ['Am', 'C', 'G', 'Em'],
        ['Am', 'C', 'G'], ['E'], ['A', 'C', 'A', 'D5', 'E5']
      ], { repeat: 3 }),
      sec('Instrumental 1', [
        ['C5', 'A', 'C', 'G#5', 'F#5', 'E'],
        ['A', 'C', 'A', 'D5', 'E5'],
        ['C5', 'A', 'C', 'G#5', 'F#5', 'E']
      ], { repeat: 2 }),
      sec('Pre-Verse Melody 2', [['Am', 'C', 'G', 'Em']], { repeat: 4 }),
      sec('Verse 2', [
        ['Am', 'C', 'G', 'Em'], ['Am', 'C', 'G', 'Em'], ['Am', 'C', 'G', 'Em'],
        ['Am', 'C', 'G'], ['E'], ['A', 'C', 'A', 'D5', 'E5']
      ], { repeat: 3 }),
      sec('Instrumental 2', [
        ['C5', 'A', 'C', 'G#5', 'F#5', 'E'],
        ['A', 'C', 'A', 'D5', 'E5'],
        ['C5', 'A', 'C', 'G#5', 'F#5', 'E']
      ], { repeat: 2 }),
      sec('Bridge / Verse 3', [['D5', 'E5', 'D5', 'E5', 'G5', 'F#5', 'D5']], { repeat: 8 }),
      sec('Interlude', [['D5', 'E5', 'D5', 'E5', 'G5', 'F#5', 'D5']], { repeat: 4 }),
      sec('Verse 4', [['D5', 'E5', 'D5', 'E5', 'G5', 'F#5', 'D5']], { repeat: 8 }),
      sec('Bridge 2 / Solo', [['Bm'], ['A'], ['G'], ['A']], { repeat: 8 }),
      sec('Outro', [['Bm'], ['A'], ['G'], ['A']], { repeat: 8 })
    ]
  },
  'heart-shaped-box': {
    bpm: 100,
    sections: [
      sec('Intro', [['G#5', 'E5', 'C#5'], ['G#5', 'E5', 'C#5']], { repeat: 4 }),
      sec('Verse 1', [['G#5', 'E5'], ['C#5']], { repeat: 8 }),
      sec('Chorus 1', [
        ...r(3, ['G#5', 'E5'], ['C#5']),
        ['G#5', 'E5'], ['C#5'], ['E5', 'C#5'], ['E5', 'C#5']
      ]),
      sec('Verse 2', [['G#5', 'E5'], ['C#5']], { repeat: 8 }),
      sec('Chorus 2', [
        ...r(3, ['G#5', 'E5'], ['C#5']),
        ['G#5', 'E5'], ['C#5'], ['E5', 'C#5'], ['E5', 'C#5']
      ]),
      sec('Guitar Solo', [...r(2, ['G#5', 'E5'], ['C#5']), ...r(2, ['G#5'])]),
      sec('Verse 3', [['G#5', 'E5'], ['C#5']], { repeat: 8 }),
      sec('Chorus 3', [
        ...r(3, ['G#5', 'E5'], ['C#5']),
        ['G#5', 'E5'], ['C#5'], ['E5', 'C#5'], ['E5', 'C#5']
      ]),
      sec('Outro', [['G#5', 'E5'], ['C#5']], { repeat: 8 })
    ]
  },
  'lithium': {
    bpm: 123,
    sections: [
      sec('Intro', [['D', 'F#m', 'Bm', 'G'], ['Bb', 'C', 'A', 'C']], { repeat: 6 }),
      sec('Verse 1', [
        ['D', 'F#m', 'Bm'], ['G', 'Bb', 'C', 'A'], ['C', 'D', 'F#m', 'Bm'], ['G', 'Bb', 'C', 'A'],
        ['C', 'D', 'F#m', 'Bm'], ['G', 'Bb', 'C', 'A'], ['C', 'D', 'F#m', 'Bm'], ['G', 'Bb', 'C', 'A', 'C']
      ], { repeat: 3 }),
      sec('Chorus 1', [['D', 'F#m', 'Bm', 'G'], ['Bb', 'C', 'A', 'C']], { repeat: 4 }),
      sec('Verse 2', [
        ['D', 'F#m', 'Bm'], ['G', 'Bb', 'C', 'A'], ['C', 'D', 'F#m', 'Bm'], ['G', 'Bb', 'C', 'A'],
        ['C', 'D', 'F#m', 'Bm'], ['G', 'Bb', 'C', 'A'], ['C', 'D', 'F#m', 'Bm'], ['G', 'Bb', 'C', 'A', 'C']
      ], { repeat: 3 }),
      sec('Chorus 2', [['D', 'F#m', 'Bm', 'G'], ['Bb', 'C', 'A', 'C']], { repeat: 4 }),
      sec('Bridge', [...r(4, ['G', 'Bb'], ['G', 'Bb']), ['G', 'Bb'], ['G', 'Bb'], ['A', 'G'], ['Bb', 'C']]),
      sec('Break', [['D', 'F#m', 'Bm', 'G'], ['Bb', 'C', 'A', 'C']], { repeat: 2 }),
      sec('Chorus 3', [['D', 'F#m', 'Bm', 'G'], ['Bb', 'C', 'A', 'C']], { repeat: 4 }),
      sec('Outro', [['D', 'F#m', 'Bm', 'G'], ['Bb', 'C', 'A', 'C']], { repeat: 12 })
    ]
  },
  'jeremy': {
    bpm: 106,
    sections: [
      sec('Intro', [['A5', 'G5']], { repeat: 12 }),
      sec('Verse 1', [['A5', 'G5']], { repeat: 24 }),
      sec('Pre-Chorus', [['G5', 'A5'], ['G5', 'A5'], ['A5', 'G5'], ['A5', 'G5'], ['A5', 'G5'], ['A5']]),
      sec('Chorus 1', [['F', 'Dm', 'Em7', 'A5']], { repeat: 12 }),
      sec('Verse 2', [['A5', 'G5']], { repeat: 24 }),
      sec('Pre-Chorus 2', [['G5', 'A5'], ['G5', 'A5'], ['A5', 'G5'], ['A5', 'G5'], ['A5', 'G5'], ['A5']]),
      sec('Chorus 2', [['F', 'Dm', 'Em7', 'A5']], { repeat: 12 }),
      sec('Instrumental', [['A5', 'G5']], { repeat: 12 }),
      sec('Bridge', [['A5', 'G5'], ['A5', 'G5'], ['F', 'Dm'], ['A5', 'G5']], { repeat: 3 }),
      sec('Chorus 3', [['F', 'Dm', 'Em7', 'A5']], { repeat: 12 }),
      sec('Outro', [['F', 'G', 'A5']], { repeat: 12 })
    ]
  },
  'black': {
    bpm: 80,
    sections: [
      sec('Intro', [['E', 'A'], ['E', 'A'], ['E', 'A'], ['E', 'E']], { repeat: 4 }),
      sec('Verse 1', [['E', 'A'], ['E', 'A'], ['E', 'A'], ['E']], { repeat: 7 }),
      sec('Pre-Chorus', [['C', 'Em'], ['C', 'Em']], { repeat: 2 }),
      sec('Chorus', [['D', 'C', 'Em'], ['D', 'C', 'Em']], { repeat: 4 }),
      sec('Verse 2', [['E', 'A'], ['E', 'A'], ['E', 'A'], ['E']], { repeat: 7 }),
      sec('Pre-Chorus 2', [['C', 'Em'], ['C', 'Em']], { repeat: 2 }),
      sec('Chorus 2', [['D', 'C', 'Em'], ['D', 'C', 'Em']], { repeat: 4 }),
      sec('Bridge', [['D', 'C'], ['D', 'C'], ['Em', 'D', 'C']], { repeat: 4 }),
      sec('Outro / Solo', [['Em', 'D', 'C']], { repeat: 14 })
    ]
  },
  'under-the-bridge': {
    bpm: 84,
    sections: [
      sec('Intro', [['D'], ['F#'], ['D'], ['F#']], { repeat: 2 }),
      sec('Verse 1', [
        ['E', 'B'], ['C#m', 'G#m'], ['A'], ['E', 'B'], ['C#m', 'A'],
        ['E', 'B'], ['C#m', 'G#m'], ['A'], ['E', 'B'], ['C#m', 'A'], ['E']
      ]),
      sec('Chorus', [['F#m'], ['E'], ['B/F#'], ['F#m'], ['F#m'], ['E'], ['B/F#'], ['F#m']]),
      sec('Interlude', [['E', 'B'], ['C#m', 'G#m'], ['A'], ['E', 'B'], ['C#m', 'A']]),
      sec('Verse 2', [
        ['E', 'B'], ['C#m', 'G#m'], ['A'], ['E', 'B'], ['C#m', 'A'],
        ['E', 'B'], ['C#m', 'G#m'], ['A'], ['E', 'B'], ['C#m', 'A'], ['E']
      ]),
      sec('Chorus 2', [['F#m'], ['E'], ['B/F#'], ['F#m'], ['F#m'], ['E'], ['B/F#'], ['F#m']]),
      sec('Verse 3', [
        ['E', 'B'], ['C#m', 'G#m'], ['A'], ['E', 'B'], ['C#m', 'A'],
        ['E', 'B'], ['C#m', 'G#m'], ['A'], ['E', 'B'], ['C#m', 'A'], ['E']
      ]),
      sec('Chorus 3', [['F#m'], ['E'], ['B/F#'], ['F#m'], ['F#m'], ['E'], ['B/F#'], ['F#m']]),
      sec('Bridge', [...r(2, ['A'], ['Am'], ['G'], ['F']), ['F'], ['E'], ['Gmaj7']]),
      sec('Outro', [...r(3, ['A'], ['Am'], ['G'], ['F']), ['A']])
    ]
  },
  'crazy-train': {
    bpm: 138,
    sections: [
      sec('Intro', [['F#5'], ['A5', 'E5'], ['F#5'], ['D5', 'E5']], { repeat: 2 }),
      sec('Verse 1', [['A'], ['E', 'D'], ['A']], { repeat: 8 }),
      sec('Chorus 1', [['F#m'], ['D'], ['F#m'], ['D'], ['A'], ['E'], ['F#m'], ['A'], ['E'], ['F#m']]),
      sec('Instrumental', [['F#m'], ['A'], ['E'], ['F#m'], ['D'], ['E']]),
      sec('Verse 2', [['A'], ['E', 'D'], ['A']], { repeat: 8 }),
      sec('Chorus 2', [['F#m'], ['D'], ['F#m'], ['D'], ['A'], ['E'], ['F#m'], ['A'], ['E'], ['F#m']]),
      sec('Bridge', [['F#m'], ['A'], ['E'], ['F#m'], ['D'], ['E']]),
      sec('Solo', [['F#m'], ['D'], ['E'], ['F#m']], { repeat: 4 }),
      sec('Interlude', [['F#5'], ['A5', 'E5'], ['F#5'], ['D5', 'E5']], { repeat: 2 }),
      sec('Verse 3', [['A'], ['E', 'D'], ['A']], { repeat: 8 }),
      sec('Chorus 3', [['F#m'], ['D'], ['F#m'], ['D'], ['A'], ['E'], ['F#m'], ['A'], ['E'], ['F#m']]),
      sec('Outro', [['F#5'], ['A5', 'E5'], ['F#5'], ['D5', 'E5']], { repeat: 2 })
    ]
  },
  'paranoid': {
    bpm: 162,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5']], { repeat: 2 }),
      sec('Break 1', [['E5', 'C5', 'D5', 'E5']], { repeat: 2 }),
      sec('Verse 2', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5']], { repeat: 2 }),
      sec('Bridge', [['E5'], ['D5', 'E5'], ['D5']]),
      sec('Riff', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5']], { repeat: 2 }),
      sec('Verse 3', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5']], { repeat: 2 }),
      sec('Solo', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5']], { repeat: 4 }),
      sec('Riff 2', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5']], { repeat: 2 }),
      sec('Verse 4', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5']], { repeat: 2 }),
      sec('Break 2', [['E5', 'C5', 'D5', 'E5']], { repeat: 2 }),
      sec('Verse 5', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5']], { repeat: 2 }),
      sec('Outro', [['E5'], ['E5'], ['D5'], ['G5', 'D5', 'E5'], ['E5'], ['E5'], ['D5'], ['G5', 'E5']], { repeat: 2 })
    ]
  },
  'you-shook-me-all-night-long': {
    bpm: 127,
    sections: [
      sec('Intro', [
        ['G', 'D'], ['G', 'D'], ['G', 'C', 'G', 'C', 'G', 'D'], ['G', 'D', 'G', 'D'],
        ['G', 'C', 'G', 'C', 'G', 'D'], ['G', 'D', 'G']
      ], { repeat: 2 }),
      sec('Verse 1', [
        ['G'], ['C', 'G', 'C'], ['G', 'D'], ['G', 'D', 'G'], ['D', 'G'], ['C', 'G', 'C'], ['G', 'D'], ['G', 'D', 'G'],
        ['D', 'G'], ['C', 'G', 'C'], ['G', 'D'], ['G', 'D', 'G'], ['D', 'G'], ['C', 'G', 'C'], ['G', 'D'], ['D']
      ]),
      sec('Chorus 1', [['G', 'C', 'G'], ['D', 'C', 'G']], { repeat: 2 }),
      sec('Verse 2', [
        ['G'], ['C', 'G', 'C'], ['G', 'D'], ['G', 'D', 'G'], ['D', 'G'], ['C', 'G', 'C'], ['G', 'D'], ['G', 'D', 'G'],
        ['D', 'G'], ['C', 'G', 'C'], ['G', 'D'], ['G', 'D', 'G'], ['D', 'G'], ['C', 'G', 'C'], ['G', 'D'], ['D']
      ]),
      sec('Chorus 2', [...r(4, ['G', 'C', 'G'], ['D', 'C', 'G']), ['G', 'C', 'G'], ['D', 'D'], ['D']]),
      sec('Solo', [['G', 'C', 'G'], ['D', 'C', 'G']], { repeat: 4 }),
      sec('Chorus 3', [
        ...r(4, ['G', 'C', 'G'], ['D', 'C', 'G']),
        ['G'], ['C', 'G'], ['D', 'C'], ['G', 'C'], ['D'], ['C', 'G'], ['G', 'C', 'G'], ['D', 'C']
      ]),
      sec('Outro', [['G', 'D'], ['C', 'G', 'D'], ['D']], { repeat: 4 })
    ]
  },
  'when-i-come-around': {
    bpm: 98,
    sections: [
      sec('Intro', [['G5', 'D5', 'E5', 'C5']], { repeat: 8 }),
      sec('Verse 1', [...r(14, ['G5', 'D5', 'E5', 'C5']), ['C5']]),
      sec('Chorus', [['A5'], ['C5'], ['A5'], ['C5']], { repeat: 2 }),
      sec('Verse 2', [...r(14, ['G5', 'D5', 'E5', 'C5']), ['C5']]),
      sec('Chorus 2', [['A5'], ['C5'], ['A5'], ['C5']], { repeat: 2 }),
      sec('Instrumental', [['G5', 'D5', 'E5', 'C5']], { repeat: 4 }),
      sec('Solo', [['G5', 'D5', 'E5', 'C5']], { repeat: 4 }),
      sec('Chorus 3', [['A5'], ['C5'], ['A5'], ['C5']], { repeat: 2 }),
      sec('Outro', [['G5', 'D5', 'E5', 'C5']], { repeat: 4 })
    ]
  },
  'wake-me-up-when-september-ends': {
    bpm: 105,
    sections: [
      sec('Intro', [['G']], { repeat: 4 }),
      sec('Verse 1', [['G'], ['G/F#'], ['Em'], ['D'], ['C'], ['Cm'], ['G'], ['G']], { repeat: 3 }),
      sec('Chorus', [
        ['Em'], ['Bm'], ['C'], ['G', 'D'], ['Em'], ['Bm'], ['C'], ['D'],
        ['G'], ['G/F#'], ['Em'], ['D'], ['C'], ['Cm'], ['G'], ['G']
      ]),
      sec('Verse 2', [['G'], ['G/F#'], ['Em'], ['D'], ['C'], ['Cm'], ['G'], ['G']], { repeat: 3 }),
      sec('Chorus 2', [
        ['Em'], ['Bm'], ['C'], ['G', 'D'], ['Em'], ['Bm'], ['C'], ['D'],
        ['G'], ['G/F#'], ['Em'], ['D'], ['C'], ['Cm'], ['G'], ['G']
      ]),
      sec('Solo', [['Em'], ['Bm'], ['C'], ['G', 'D'], ['Em'], ['Bm'], ['C'], ['D'], ['G']], { repeat: 2 }),
      sec('Outro', [['G'], ['G/F#'], ['Em'], ['D'], ['C'], ['Cm'], ['G'], ['G']], { repeat: 3 })
    ]
  },
  'holiday': {
    bpm: 146,
    sections: [
      sec('Intro', [['F5', 'Db5', 'Ab5', 'Eb5']], { repeat: 16 }),
      sec('Verse 1', [
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'],
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5']
      ], { repeat: 4 }),
      sec('Chorus', [
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'],
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'Eb5']
      ], { repeat: 4 }),
      sec('Verse 2', [
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'],
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5']
      ], { repeat: 4 }),
      sec('Chorus 2', [
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'],
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'Eb5']
      ], { repeat: 4 }),
      sec('Interlude', [['F5', 'Ab5', 'Db5', 'Bb5'], ['Eb5', 'C5', 'F5', 'Ab5'], ['Eb5', 'C5', 'F5', 'Ab5']], { repeat: 4 }),
      sec('Solo', [['Db5', 'Ab5', 'C5', 'F5'], ['Eb5', 'Db5', 'Ab5', 'C5']], { repeat: 6 }),
      sec('Bridge', [['F5', 'Ab5', 'Db5', 'Bb5'], ['Eb5', 'C5', 'F5', 'Ab5'], ['Eb5', 'C5', 'F5', 'Ab5']], { repeat: 6 }),
      sec('Final Chorus', [
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'],
        ['F5', 'Db5', 'Ab5', 'Eb5'], ['F5', 'Db5', 'Ab5', 'C5'], ['F5', 'Db5', 'Ab5', 'Eb5']
      ], { repeat: 3 }),
      sec('Outro', [...r(2, ['F5', 'Db5', 'Ab5', 'Eb5']), ['F5', 'Db5', 'Eb5', 'C5'], ['F5']])
    ]
  },
  'all-the-small-things': {
    bpm: 148,
    sections: [
      sec('Intro', [['C'], ['F'], ['G'], ['G']], { repeat: 3 }),
      sec('Verse 1', [['C', 'G'], ['F', 'G']], { repeat: 6 }),
      sec('Chorus', [['C'], ['G'], ['F'], ['C']]),
      sec('Post-Chorus', [['C'], ['G', 'F'], ['C'], ['G', 'F']]),
      sec('Instrumental', [['C'], ['F'], ['G'], ['G']], { repeat: 2 }),
      sec('Verse 2', [['C', 'G'], ['F', 'G']], { repeat: 2 }),
      sec('Chorus 2', [['C'], ['G'], ['F'], ['C']]),
      sec('Post-Chorus 2', [['C'], ['G', 'F'], ['C'], ['G', 'F']]),
      sec('Instrumental 2', [['C'], ['C'], ['F'], ['G']], { repeat: 6 }),
      sec('Final Chorus / Outro', [['C'], ['G'], ['F'], ['C']], { repeat: 6 })
    ]
  },
  'whats-my-age-again': {
    bpm: 158,
    sections: [
      sec('Intro', [['B5'], ['F#5'], ['C#5'], ['D#5']], { repeat: 4 }),
      sec('Verse 1', [['B5', 'F#5'], ['C#5', 'D#5'], ['B5', 'F#5'], ['C#5', 'D#5'], ['B5', 'F#5'], ['C#5', 'D#5'], ['B5', 'F#5'], ['C#5']]),
      sec('Chorus 1', [['B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5'], ['C#5']]),
      sec('Post-Chorus', [['B5'], ['F#5'], ['C#5'], ['D#5']]),
      sec('Verse 2', [['B5', 'F#5'], ['C#5', 'D#5'], ['B5', 'F#5'], ['C#5', 'D#5'], ['B5', 'F#5'], ['C#5', 'D#5'], ['B5', 'F#5'], ['C#5']]),
      sec('Chorus 2', [['B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5'], ['C#5']]),
      sec('Interlude', [...r(3, ['D#5', 'C#5'], ['B5', 'C#5']), ['D#5', 'C#5'], ['B5'], ['B5']]),
      sec('Chorus 3', [['C#5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5']]),
      sec('Chorus 4', [['B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5', 'B5'], ['F#5', 'C#5'], ['D#5'], ['C#5']]),
      sec('Outro', [...r(3, ['F#5', 'C#5'], ['D#5', 'B5']), ['F#5', 'C#5'], ['D#5', 'C#5'], ['B5']])
    ]
  },
  'self-esteem': {
    bpm: 106,
    sections: [
      sec('Intro', [['A5', 'F5', 'C5', 'G5'], ['A5', 'F5', 'C5', 'G5'], ['F5'], ['F5'], ['F5', 'G5', 'C5', 'G5', 'C5', 'G5']], { repeat: 3 }),
      sec('Verse 1', [['Am', 'F', 'C', 'G']], { repeat: 12 }),
      sec('Chorus', [['A5', 'F5', 'C5', 'G5']], { repeat: 6 }),
      sec('Verse 2', [['Am', 'F', 'C', 'G']], { repeat: 12 }),
      sec('Chorus 2', [['A5', 'F5', 'C5', 'G5']], { repeat: 6 }),
      sec('Bridge', [
        ['D5', 'Bb5', 'F5', 'C5', 'D5'], ['Bb5', 'F5', 'C5'], ['D5', 'Bb5', 'F5', 'C5', 'D5'], ['Bb5', 'F5', 'C5'],
        ['D5', 'Bb5', 'F5', 'C5', 'D5'], ['Bb5', 'F5', 'C5', 'D5'], ['Bb5', 'C5', 'G5', 'F5'], ['G5', 'C5', 'G5', 'C5', 'G5']
      ], { repeat: 2 }),
      sec('Verse 3', [['Am', 'F', 'C', 'G']], { repeat: 12 }),
      sec('Chorus 3', [['A5', 'F5', 'C5', 'G5']], { repeat: 6 }),
      sec('Bridge 2', [
        ['D5', 'Bb5', 'F5', 'C5', 'D5'], ['Bb5', 'F5', 'C5'], ['D5', 'Bb5', 'F5', 'C5', 'D5'], ['Bb5', 'F5', 'C5'],
        ['D5', 'Bb5', 'F5', 'C5', 'D5'], ['Bb5', 'F5', 'C5', 'D5'], ['Bb5', 'C5', 'G5', 'F5'], ['G5', 'C5', 'G5', 'C5', 'G5']
      ], { repeat: 2 }),
      sec('Outro', [['A5', 'F5', 'C5', 'G5']], { repeat: 6 })
    ]
  },
  'learn-to-fly': {
    bpm: 136,
    sections: [
      sec('Intro', [['B', 'F#m'], ['E']], { repeat: 8 }),
      sec('Verse 1', [['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['B', 'F#m'], ['E']], { repeat: 2 }),
      sec('Chorus', [['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['G'], ['A'], ['B']], { repeat: 2 }),
      sec('Instrumental', [['B', 'F#m'], ['E']], { repeat: 4 }),
      sec('Verse 2', [['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['B', 'F#m'], ['E']], { repeat: 2 }),
      sec('Chorus 2', [['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['G'], ['A'], ['B']], { repeat: 2 }),
      sec('Bridge', [['G', 'D'], ['E'], ['G', 'A'], ['B', 'G', 'D'], ['E'], ['G', 'A']], { repeat: 2 }),
      sec('Chorus 3', [['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['B', 'F#m'], ['E'], ['G'], ['A'], ['B']], { repeat: 2 }),
      sec('Outro', [...r(8, ['B']), ['B5', 'E5', 'F#5']])
    ]
  },
  'my-hero': {
    bpm: 154,
    sections: [
      sec('Intro', [...r(8, ['E', 'C#m']), ['F#5'], ['A']]),
      sec('Verse 1', [['E', 'C#m'], ['E', 'C#m']], { repeat: 12 }),
      sec('Chorus', [['A'], ['E'], ['A'], ['E'], ['F#5'], ['A']], { repeat: 3 }),
      sec('Verse 2', [['E', 'C#m'], ['E', 'C#m']], { repeat: 12 }),
      sec('Chorus 2', [['A'], ['E'], ['A'], ['E'], ['F#5'], ['A']], { repeat: 3 }),
      sec('Solo / Instrumental', [['E', 'C#m']], { repeat: 12 }),
      sec('Bridge', [['E', 'C#m'], ['E', 'C#m'], ['E', 'C#m'], ['E', 'C#m']], { repeat: 3 }),
      sec('Chorus 3', [...r(3, ['A'], ['E'], ['A'], ['E']), ['F#5'], ['A']]),
      sec('Outro', [['F#5'], ['A']], { repeat: 6 })
    ]
  },
  'change-in-the-house-of-flies': {
    bpm: 70,
    sections: [
      sec('Intro', [['C5'], ['F5'], ['C5'], ['F5']], { repeat: 2 }),
      sec('Verse 1', [['C5', 'F5'], ['C5'], ['F5', 'C5'], ['F5', 'C5'], ['F5']], { repeat: 2 }),
      sec('Chorus', [['C5', 'Ab5'], ['C5'], ['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 2', [['C5', 'F5'], ['C5'], ['F5', 'C5'], ['F5', 'C5'], ['F5']], { repeat: 2 }),
      sec('Chorus 2', [['C5', 'Ab5'], ['C5'], ['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5']], { repeat: 2 }),
      sec('Bridge', [['Eb5'], ['C5'], ['Eb5'], ['C5'], ['Eb5'], ['C5'], ['Eb5'], ['C5']]),
      sec('Verse 3', [['C5', 'F5'], ['C5'], ['F5', 'C5'], ['F5', 'C5'], ['F5']], { repeat: 2 }),
      sec('Chorus 3', [...r(2, ['C5', 'Ab5'], ['C5'], ['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5']), ['C5', 'Ab5'], ['C5', 'Ab5'], ['C5', 'Ab5'], ['C5']]),
      sec('Outro', [...r(4, ['Eb5', 'C5']), ['C5', 'F5'], ['C5', 'F5'], ['C5', 'F5'], ['C5', 'F5']])
    ]
  },
  'like-a-stone': {
    bpm: 108,
    sections: [
      sec('Intro', [['Gm'], ['F'], ['Dm'], ['Eb']], { repeat: 2 }),
      sec('Verse 1', [['Gm', 'F'], ['Dm', 'Eb']], { repeat: 6 }),
      sec('Chorus 1', [['Gm', 'Bb'], ['F', 'Gm'], ['Gm', 'Bb'], ['F', 'Gm'], ['Eb', 'Gm'], ['F', 'Gm'], ['Eb', 'Gm'], ['D']], { repeat: 2 }),
      sec('Interlude', [['Gm'], ['F'], ['Dm'], ['Eb']]),
      sec('Verse 2', [['Gm', 'F'], ['Dm', 'Eb']], { repeat: 6 }),
      sec('Chorus 2', [['Gm', 'Bb'], ['F', 'Gm'], ['Gm', 'Bb'], ['F', 'Gm'], ['Eb', 'Gm'], ['F', 'Gm'], ['Eb', 'Gm'], ['D']], { repeat: 2 }),
      sec('Solo', [
        ...r(2, ['Gm'], ['Bb'], ['F'], ['Gm']),
        ['Eb'], ['Gm'], ['F'], ['Gm'], ['Eb'], ['Gm'], ['D'], ['D']
      ]),
      sec('Bridge', [
        ['Eb', 'Bb'], ['D', 'Eb'], ['Eb', 'C'], ['D', 'Gm'],
        ['Eb', 'Bb'], ['D', 'Eb'], ['Eb', 'C'], ['D']
      ]),
      sec('Chorus 3', [['Gm', 'Bb'], ['F', 'Gm'], ['Gm', 'Bb'], ['F', 'Gm'], ['Eb', 'Gm'], ['F', 'Gm'], ['Eb', 'Gm'], ['D'], ['Eb', 'Gm'], ['D', 'Eb']]),
      sec('Outro', [['Gm'], ['F'], ['Dm'], ['Eb']], { repeat: 2 })
    ]
  },

  // -------------------------------------------------------------------------
  // Batch 3: famous shorts, rechecked songs, and more of the playlist.
  // -------------------------------------------------------------------------

  'come-as-you-are': {
    bpm: 120,
    sections: [
      sec('Intro', [['E5'], ['D5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['D5']], { repeat: 8 }),
      sec('Pre-Chorus', [['E5'], ['G5']], { repeat: 4 }),
      sec('Verse 2', [['E5'], ['D5']], { repeat: 8 }),
      sec('Pre-Chorus 2', [['E5'], ['G5']], { repeat: 4 }),
      sec('Chorus', [['G5'], ['A5'], ['C5'], ['A5']], { repeat: 2 }),
      sec('Interlude', [['E5'], ['D5']], { repeat: 4 }),
      sec('Chorus 2', [['G5'], ['A5'], ['C5'], ['A5']], { repeat: 2 }),
      sec('Outro', [...r(8, ['E5'], ['D5']), ...r(4, ['E5'], ['G5'])])
    ]
  },
  'even-flow': {
    bpm: 108,
    sections: [
      sec('Intro', [['D5']], { repeat: 12 }),
      sec('Verse 1', [['D5']], { repeat: 20 }),
      sec('Chorus 1', [['D5'], ['Bb5'], ['D5'], ['C5']], { repeat: 3 }),
      sec('Interlude', [['D5'], ['C5']], { repeat: 6 }),
      sec('Verse 2', [['D5']], { repeat: 20 }),
      sec('Chorus 2', [['D5'], ['Bb5'], ['D5'], ['C5']], { repeat: 3 }),
      sec('Quiet Interlude', [['D5']], { repeat: 8 }),
      sec('Final Chorus', [['D5'], ['Bb5'], ['D5'], ['C5']], { repeat: 3 }),
      sec('Outro', [['D5']], { repeat: 16 })
    ]
  },
  'man-in-the-box': {
    bpm: 108,
    sections: [
      sec('Intro', [['Eb5']], { repeat: 8 }),
      sec('Verse 1', [['Eb5']], { repeat: 8 }),
      sec('Pre-Chorus', [['Gb5'], ['Eb5']]),
      sec('Chorus 1', [['Eb5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 4 }),
      sec('Intro Riff', [['Eb5']], { repeat: 4 }),
      sec('Verse 2', [['Eb5']], { repeat: 8 }),
      sec('Pre-Chorus 2', [['Gb5'], ['Eb5']]),
      sec('Chorus 2', [['Eb5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 4 }),
      sec('Solo', [['Eb5']], { repeat: 16 }),
      sec('Bridge', [['Eb5'], ['Gb5'], ['Eb5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 3', [['Eb5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 4 }),
      sec('Ending', [['Eb5'], ['Eb5'], ['Eb5'], ['Gb5']], { repeat: 4 })
    ]
  },
  'chop-suey': {
    bpm: 127,
    sections: [
      sec('Intro (clean)', [['G5'], ['A5'], ['F5'], ['Eb5']], { repeat: 2 }),
      sec('Intro 2', [['G5'], ['A5'], ['Bb5'], ['Eb5']], { repeat: 2 }),
      sec('Intro 3', [...r(2, ['Ab5', 'G5'], ['Bb5', 'C5']), ...r(2, ['G5', 'F#5'], ['A5', 'C5'])]),
      sec('Verse 1', [['G5'], ['G5', 'F#5'], ['F#5'], ['G5']], { repeat: 3 }),
      sec('Chorus 1', [['G5'], ['C5', 'Bb5'], ['Eb5', 'G5'], ['C5', 'Bb5'], ['Eb5']]),
      sec('Interlude', [['G5', 'F#5'], ['A5', 'C5'], ['G5', 'F#5'], ['A5', 'C5']]),
      sec('Verse 2', [['G5'], ['G5', 'F#5'], ['F#5'], ['G5']], { repeat: 3 }),
      sec('Chorus 2', [['G5'], ['C5', 'Bb5'], ['Eb5', 'G5'], ['C5', 'Bb5'], ['Eb5']]),
      sec('Bridge', [['G5', 'F#5'], ['A5', 'C5']], { repeat: 8 }),
      sec('Forsaken', [['Eb5', 'Bb5'], ['Eb5', 'G5'], ['Eb5', 'Bb5', 'Eb5']], { repeat: 2 }),
      sec('Breakdown', [...r(8, ['G5']), ...r(4, ['Eb5', 'Bb5'], ['Eb5', 'G5'])]),
      sec('Ending', [['G5']], { repeat: 8 })
    ]
  },
  'song-2': {
    bpm: 130,
    sections: [
      sec('Intro (clean)', [['F5', 'Eb5'], ['Ab5', 'Bb5', 'C5']], { repeat: 2 }),
      sec('Intro (distorted)', [['F5', 'Eb5'], ['Ab5', 'Bb5', 'C5']], { repeat: 4 }),
      sec('Verse 1', [['F5', 'Eb5'], ['Ab5', 'Bb5', 'C5']], { repeat: 4 }),
      sec('Chorus 1', [['F5', 'Eb5'], ['Ab5', 'Bb5', 'C5']], { repeat: 3 }),
      sec('Tag', [['F5'], ['Ab5'], ['Db5'], ['Db5']]),
      sec('Instrumental', [['F5', 'Eb5'], ['Ab5', 'Bb5', 'C5']], { repeat: 2 }),
      sec('Verse 2', [['F5', 'Eb5'], ['Ab5', 'Bb5', 'C5']], { repeat: 4 }),
      sec('Chorus 2', [['F5', 'Eb5'], ['Ab5', 'Bb5', 'C5']], { repeat: 3 }),
      sec('Tag 2', [['F5'], ['Ab5'], ['Db5'], ['Db5']]),
      sec('Outro', [...r(7, ['F5', 'Eb5'], ['Ab5', 'Bb5', 'C5']), ['F5'], ['C5']])
    ]
  },
  'everlong': {
    bpm: 158,
    sections: [
      sec('Intro', [['D5'], ['D5'], ['B5'], ['B5'], ['G5'], ['B5'], ['B5']]),
      sec('Verse 1', [['D5'], ['D5'], ['B5'], ['B5'], ['G5'], ['B5'], ['B5']], { repeat: 5 }),
      sec('Instrumental 1', [['D5'], ['D5'], ['B5'], ['B5'], ['G5'], ['B5'], ['B5']]),
      sec('Verse 2', [['D5'], ['D5'], ['B5'], ['B5'], ['G5'], ['B5'], ['B5']], { repeat: 5 }),
      sec('Bridge', [['C5', 'D5'], ['E5'], ['F5', 'G5'], ['A5']], { repeat: 2 }),
      sec('Chorus 1', [
        ...r(2, ['B5'], ['G5'], ['D5'], ['D5']),
        ['B5'], ['G5'], ['D5'], ['A5'], ['G5'], ['G5']
      ]),
      sec('Instrumental 2', [['D5'], ['D5'], ['B5'], ['B5'], ['G5'], ['B5'], ['B5']]),
      sec('Chorus 2', [
        ...r(2, ['B5'], ['G5'], ['D5'], ['D5']),
        ['B5'], ['G5'], ['D5'], ['A5'], ['G5'], ['G5']
      ]),
      sec('Bridge 2', [['C5', 'D5'], ['E5'], ['F5', 'G5'], ['A5']], { repeat: 3 }),
      sec('Chorus 3', [['B5'], ['G5'], ['D5'], ['A5'], ['G5'], ['G5']], { repeat: 2 }),
      sec('Outro', [['D5'], ['D5'], ['B5'], ['B5'], ['G5'], ['B5'], ['B5']], { repeat: 2 })
    ]
  },
  'alive': {
    bpm: 78,
    sections: [
      sec('Intro', [['A'], ['G'], ['A'], ['G']]),
      sec('Intro Tag', [['F5'], ['C']]),
      sec('Verse 1', [['A'], ['G'], ['A'], ['G'], ['A'], ['G'], ['A'], ['G'], ['A'], ['G'], ['A'], ['G'], ['F5'], ['C'], ['C'], ['C'], ['F5'], ['C']]),
      sec('Chorus 1', [...r(3, ['E'], ['G'], ['D'], ['A']), ['B']]),
      sec('Verse 2', [['A'], ['G'], ['A'], ['G'], ['A'], ['G'], ['A'], ['G'], ['A'], ['G'], ['A'], ['G'], ['F5'], ['C'], ['C'], ['C'], ['F5'], ['C']]),
      sec('Chorus 2', [...r(3, ['E'], ['G'], ['D'], ['A']), ['B']]),
      sec('Bridge / Solo', [...r(3, ['F'], ['C'], ['G'], ['D']), ['A'], ['G'], ['D'], ['A'], ['G'], ['D']]),
      sec('Chorus 3', [...r(3, ['E'], ['G'], ['D'], ['A']), ['B']]),
      sec('Outro', [...r(2, ['E'], ['G'], ['D'], ['A']), ...r(2, ['A'], ['G'])])
    ]
  },
  'thunderstruck': {
    bpm: 134,
    sections: [
      sec('Intro', [['B5']], { repeat: 36 }),
      sec('Verse 1', [...r(26, ['B5']), ['B5', 'A5', 'E5', 'A5', 'E5'], ['B5', 'A5', 'E5', 'A5'], ['E5', 'B5', 'A5', 'E5', 'A5', 'E5'], ['B5', 'A5', 'E5', 'A5', 'E5']]),
      sec('Link 1', [['B5']], { repeat: 2 }),
      sec('Verse 2', [...r(15, ['B5']), ['B5', 'A5', 'E5']]),
      sec('Pre-Chorus', [['E5'], ['A5', 'B5', 'A5', 'E5']], { repeat: 4 }),
      sec('Chorus', [...r(2, ['B5', 'A5', 'E5', 'A5', 'E5'], ['B5', 'A5', 'E5'], ['A5', 'E5', 'B5', 'A5', 'E5'], ['A5', 'B5', 'A5', 'E5', 'A5', 'E5']), ['B5']]),
      sec('Interlude', [['B5']], { repeat: 8 }),
      sec('Solo', [['E5', 'B5'], ['A5', 'E5'], ['E5'], ['A5', 'E5'], ['B5', 'A5']], { repeat: 2 }),
      sec('Bridge', [['B5'], ['B5', 'A5']], { repeat: 4 }),
      sec('Final Chorus', [
        ...r(8, ['B5', 'A5', 'E5', 'A5', 'E5'], ['B5', 'A5', 'E5'], ['A5', 'E5', 'B5', 'A5', 'E5'], ['A5', 'B5', 'A5', 'E5', 'A5', 'E5']),
        ['B5', 'A5', 'D5', 'E5'], ['B5', 'E5'], ['B5', 'E5'], ['B5', 'A5'], ['D5'], ['E5']
      ])
    ]
  },
  'tnt': {
    bpm: 126,
    sections: [
      sec('Intro', [...r(4, ['E5']), ...r(4, ['E5', 'G5', 'G5'], ['A5', 'G5', 'G5'])]),
      sec('Verse 1', [['E5', 'G5', 'G5'], ['A5', 'G5', 'G5']], { repeat: 8 }),
      sec('Chorus', [...r(3, ['A5', 'G5', 'E5'], ['E5']), ['A5', 'G5', 'E5'], ['G5', 'A5']]),
      sec('Riff', [['E5', 'G5', 'G5'], ['A5', 'G5', 'G5']], { repeat: 4 }),
      sec('Verse 2', [['E5', 'G5', 'G5'], ['A5', 'G5', 'G5']], { repeat: 8 }),
      sec('Chorus 2', [...r(3, ['A5', 'G5', 'E5'], ['E5']), ['A5', 'G5', 'E5'], ['G5', 'A5']]),
      sec('Solo', [['E5', 'G5', 'G5'], ['A5', 'G5', 'G5']], { repeat: 8 }),
      sec('Outro 1', [['A5', 'G5', 'E5']], { repeat: 8 }),
      sec('Outro 2', [['E5'], ['F5'], ['F#5'], ['G5']], { repeat: 4 })
    ]
  },
  'sober': {
    bpm: 75,
    sections: [
      sec('Intro', [['D5'], ['D5'], ['Bb5'], ['Bb5']]),
      sec('Main Riff', [['D5'], ['D5'], ['Bb5'], ['Bb5'], ['D5'], ['D5'], ['Bb5'], ['D5']]),
      sec('Verse 1', [['D5'], ['Bb5']], { repeat: 8 }),
      sec('Pre-Chorus', [['D5'], ['D5'], ['D5'], ['Eb5']], { repeat: 2 }),
      sec('Chorus', [['D5'], ['Eb5'], ['D5'], ['Eb5'], ['D5'], ['Eb5'], ['Bb5'], ['Bb5']]),
      sec('Instrumental', [['D5'], ['D5'], ['Bb5'], ['Bb5'], ['D5'], ['D5'], ['Bb5'], ['D5']]),
      sec('Verse 2', [['D5'], ['Bb5']], { repeat: 8 }),
      sec('Pre-Chorus 2', [['D5'], ['D5'], ['D5'], ['Eb5']], { repeat: 2 }),
      sec('Chorus 2', [['D5'], ['Eb5'], ['D5'], ['Eb5'], ['D5'], ['Eb5'], ['Bb5'], ['Bb5']]),
      sec('Break', [['D5']], { repeat: 4 }),
      sec('Outro', [...r(4, ['A5'], ['Bb5']), ['D5'], ['C5'], ['D5']], { bpm: 140 })
    ]
  },
  'bulls-on-parade': {
    bpm: 83,
    sections: [
      sec('Intro', [['F5']], { repeat: 12 }),
      sec('Pre-Verse', [['F5']], { repeat: 8 }),
      sec('Verse 1', [['F5']], { repeat: 8 }),
      sec('Chorus 1', [['F5']], { repeat: 8 }),
      sec('Verse 2', [['F5']], { repeat: 8 }),
      sec('Chorus 2', [['F5']], { repeat: 8 }),
      sec('Bridge', [['F5']], { repeat: 8 }),
      sec('Chorus 3', [['F5']], { repeat: 8 }),
      sec('Outro', [['F5']], { repeat: 12 })
    ]
  },
  'sleep-now-in-the-fire': {
    bpm: 127,
    sections: [
      sec('Intro', [['A5']], { repeat: 20 }),
      sec('Verse 1', [['A5']], { repeat: 8 }),
      sec('Chorus 1', [['A5'], ['D5'], ['F5'], ['C5']], { repeat: 2 }),
      sec('Verse 2', [['A5']], { repeat: 8 }),
      sec('Chorus 2', [['A5'], ['D5'], ['F5'], ['C5']], { repeat: 2 }),
      sec('Verse 3', [['A5']], { repeat: 8 }),
      sec('Main Riff', [['A5']], { repeat: 8 }),
      sec('Solo', [['A5'], ['G5'], ['F5'], ['C5']], { repeat: 4 }),
      sec('Final Chorus', [['A5'], ['D5'], ['F5'], ['C5']], { repeat: 4 }),
      sec('Outro', [['A5']], { repeat: 8 })
    ]
  },
  'duality': {
    bpm: 144,
    sections: [
      sec('Intro', [['B5']], { repeat: 16 }),
      sec('Verse 1', [['B5', 'A5', 'E5'], ['D5', 'E5', 'C5', 'B5']], { repeat: 12 }),
      sec('Chorus 1', [['B5'], ['D5', 'F5', 'C5', 'B5'], ['D5', 'F5', 'C5'], ['B5']], { repeat: 3 }),
      sec('Interlude', [['B5', 'A5', 'E5', 'D5', 'E5', 'C5', 'B5']], { repeat: 8 }),
      sec('Verse 2', [['B5', 'A5', 'E5'], ['D5', 'E5', 'C5', 'B5']], { repeat: 12 }),
      sec('Chorus 2', [['B5'], ['D5', 'F5', 'C5', 'B5'], ['D5', 'F5', 'C5'], ['B5']], { repeat: 3 }),
      sec('Bridge', [['B5', 'A5'], ['B5', 'F5']], { repeat: 8 }),
      sec('Interlude 2', [['B5', 'A5', 'E5', 'D5', 'E5', 'C5', 'B5']], { repeat: 8 }),
      sec('Chorus 3', [['B5'], ['D5', 'F5', 'C5', 'B5'], ['D5', 'F5', 'C5'], ['B5']], { repeat: 3 }),
      sec('Outro', [['B5']], { repeat: 20 })
    ]
  },
  'psychosocial': {
    bpm: 135,
    sections: [
      sec('Intro', [['A5', 'D5', 'A5', 'Eb5'], ['A5', 'Eb5', 'D5', 'F5'], ['Eb5', 'F5', 'Eb5', 'A5'], ['Eb5', 'A5', 'Eb5', 'A5']], { repeat: 3 }),
      sec('Verse 1', [['A5'], ['Eb5'], ['A5'], ['Eb5']], { repeat: 5 }),
      sec('Chorus 1', [['Eb5', 'Bb5', 'F5', 'D5'], ['G5', 'Bb5', 'Eb5'], ['Bb5', 'F5', 'D5'], ['Eb5', 'D5']], { repeat: 2 }),
      sec('Instrumental', [['D5', 'Eb5', 'A5', 'D5'], ['A5', 'Bb5', 'F5', 'D5'], ['G5', 'Bb5', 'Eb5'], ['Bb5', 'F5', 'D5']], { repeat: 2 }),
      sec('Verse 2', [['A5'], ['Eb5'], ['A5'], ['Eb5']], { repeat: 5 }),
      sec('Chorus 2', [['Eb5', 'Bb5', 'F5', 'D5'], ['G5', 'Bb5', 'Eb5'], ['Bb5', 'F5', 'D5'], ['Eb5', 'D5']], { repeat: 2 }),
      sec('Solo', [['D5', 'Eb5', 'A5', 'D5'], ['A5', 'Bb5', 'F5', 'D5'], ['G5', 'Bb5', 'Eb5'], ['Bb5', 'F5', 'D5']], { repeat: 4 }),
      sec('Verse 3', [['A5'], ['Eb5'], ['A5'], ['Eb5']], { repeat: 5 }),
      sec('Chorus 3', [['Eb5', 'Bb5', 'F5', 'D5'], ['G5', 'Bb5', 'Eb5'], ['Bb5', 'F5', 'D5'], ['Eb5', 'D5']], { repeat: 2 }),
      sec('Outro', [['A5']], { repeat: 40 })
    ]
  },
  'aerials': {
    bpm: 80,
    sections: [
      sec('Intro', [['C5'], ['C5', 'Eb5'], ['C5', 'D5'], ['C5'], ['C5', 'F5'], ['C5'], ['C5', 'Eb5'], ['C5']]),
      sec('Verse 1', [['Ab5'], ['Ab5'], ['C5', 'F5'], ['C5', 'Eb5'], ['C5', 'D5'], ['C5']], { repeat: 2 }),
      sec('Interlude', [['C5'], ['C5', 'Eb5'], ['C5', 'D5'], ['C5'], ['C5', 'F5'], ['C5'], ['C5', 'Eb5'], ['C5']]),
      sec('Chorus 1', [['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 2', [['Ab5'], ['Ab5'], ['C5', 'F5'], ['C5', 'Eb5'], ['C5', 'D5'], ['C5']], { repeat: 2 }),
      sec('Interlude 2', [['C5'], ['C5', 'Eb5'], ['C5', 'D5'], ['C5'], ['C5', 'F5'], ['C5'], ['C5', 'Eb5'], ['C5']]),
      sec('Chorus 2', [
        ...r(2, ['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5', 'C5'], ['Ab5']),
        ['Eb5', 'F5', 'G5', 'Ab5'], ['G5', 'F5', 'Eb5', 'D5'], ['C5'], ['C5']
      ]),
      sec('Outro', [['C5'], ['C5', 'Eb5'], ['C5', 'D5'], ['C5'], ['C5', 'F5'], ['C5'], ['C5', 'Eb5'], ['C5'], ['C5'], ['C5']])
    ]
  },
  'toxicity': {
    bpm: 115,
    sections: [
      sec('Intro', [['C5', 'Eb5'], ['C5', 'Eb5'], ['C5'], ['Ab5', 'G5']], { repeat: 2 }),
      sec('Verse 1', [['C5'], ['Eb5']], { repeat: 8 }),
      sec('Chorus 1', [['C5'], ['Ab5', 'G5']], { repeat: 8 }),
      sec('Verse 2', [['C5'], ['Eb5']], { repeat: 8 }),
      sec('Chorus 2', [['C5'], ['Ab5', 'G5']], { repeat: 8 }),
      sec('Bridge', [['F5'], ['D5'], ['C5'], ['Eb5']], { repeat: 4 }),
      sec('Outro', [['C5', 'Eb5'], ['C5', 'Eb5'], ['C5'], ['Ab5', 'G5']], { repeat: 4 })
    ]
  },
  'byob': {
    bpm: 101,
    sections: [
      sec('Intro', [['C#5']], { repeat: 8 }),
      sec('Verse 1', [['C#5', 'E5'], ['C#5', 'F#5', 'E5', 'D#5']], { repeat: 8 }),
      sec('Interlude', [['E5', 'C#5', 'B5'], ['C#5', 'F#5', 'D#5', 'B5']], { repeat: 4 }),
      sec('Chorus 1', [['C#5'], ['B5', 'C#5'], ['F#5', 'D#5', 'B5'], ['C#5']], { repeat: 4 }),
      sec('Verse 2', [['C#5', 'E5'], ['C#5', 'F#5', 'E5', 'D#5']], { repeat: 8 }),
      sec('Chorus 2', [['C#5'], ['B5', 'C#5'], ['F#5', 'D#5', 'B5'], ['C#5']], { repeat: 4 }),
      sec('Bridge', [['G#5', 'A5', 'G#5'], ['F#5', 'E5'], ['D#5'], ['B5', 'C#5']], { repeat: 2 }),
      sec('Chorus 3', [['C#5'], ['B5', 'C#5'], ['F#5', 'D#5', 'B5'], ['C#5']], { repeat: 4 }),
      sec('Outro', [['C#5']], { repeat: 8 })
    ]
  },
  'brain-stew': {
    bpm: 76,
    sections: [
      sec('Intro', [['Ab5', 'Gb5'], ['F5', 'E5', 'Eb5']], { repeat: 4 }),
      sec('Verse 1', [['Ab5', 'Gb5'], ['F5', 'E5', 'Eb5']], { repeat: 8 }),
      sec('Chorus', [['Ab5'], ['Gb5'], ['F5'], ['E5'], ['Eb5'], ['Eb5'], ['Ab5'], ['Gb5']]),
      sec('Verse 2', [['Ab5', 'Gb5'], ['F5', 'E5', 'Eb5']], { repeat: 8 }),
      sec('Chorus 2', [['Ab5'], ['Gb5'], ['F5'], ['E5'], ['Eb5'], ['Eb5'], ['Ab5'], ['Gb5']]),
      sec('Outro', [['Ab5', 'Gb5'], ['F5', 'E5', 'Eb5']], { repeat: 2 })
    ]
  },
  'shoot-to-thrill': {
    bpm: 141,
    sections: [
      sec('Intro', [['A5']], { repeat: 16 }),
      sec('Verse 1', [['G5', 'D5', 'A5'], ['D5', 'A5']], { repeat: 4 }),
      sec('Pre-Chorus', [['C5', 'G5', 'C5'], ['C5'], ['C5', 'G5', 'C5'], ['C5'], ['D5', 'A5', 'D5'], ['D5'], ['E5'], ['E5']]),
      sec('Chorus 1', [['A5', 'G5'], ['G5', 'D5'], ['D5'], ['D5']], { repeat: 2 }),
      sec('Chorus End', [['A5']], { repeat: 4 }),
      sec('Verse 2', [['G5', 'D5', 'A5'], ['D5', 'A5']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['C5', 'G5', 'C5'], ['C5'], ['C5', 'G5', 'C5'], ['C5'], ['D5', 'A5', 'D5'], ['D5'], ['E5'], ['E5']]),
      sec('Chorus 2', [['A5', 'G5'], ['G5', 'D5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('Chorus 2 End', [['E5']], { repeat: 8 }),
      sec('Interlude', [['G5', 'D5', 'G5'], ['D5']], { repeat: 8 }),
      sec('Solo', [['C5', 'G5', 'C5'], ['C5'], ['C5', 'G5', 'C5'], ['C5'], ['D5', 'A5', 'D5'], ['D5'], ['E5'], ['E5']]),
      sec('Chorus 3', [['A5', 'G5'], ['G5', 'D5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('Break', [['A5'], ['G5'], ['D5'], ['D5']], { repeat: 8 }),
      sec('Outro', [['A5'], ['G5'], ['D5'], ['D5']], { repeat: 6 })
    ]
  },
  'let-there-be-rock': {
    bpm: 183,
    sections: [
      sec('Intro', [['G5', 'E5'], ['G5', 'E5'], ['G5', 'E5', 'A5', 'E5'], ['G5', 'E5']], { repeat: 4 }),
      sec('Verse 1', [['G5', 'E5'], ['G5', 'E5'], ['G5', 'E5', 'A5', 'E5'], ['G5', 'E5']], { repeat: 2 }),
      sec('Chorus 1', [['G5', 'E5'], ['G5', 'E5'], ['A5'], ['A5']], { repeat: 2 }),
      sec('Solo 1', [...r(20, ['A5']), ...r(4, ['B5']), ...r(12, ['A5'])]),
      sec('Link 1', [['G5', 'E5'], ['G5', 'E5'], ['G5', 'E5', 'A5', 'E5'], ['G5', 'E5']], { repeat: 4 }),
      sec('Verse 2', [['G5', 'E5'], ['G5', 'E5'], ['G5', 'E5', 'A5', 'E5'], ['G5', 'E5']], { repeat: 2 }),
      sec('Chorus 2', [['G5', 'E5'], ['G5', 'E5'], ['A5'], ['A5']], { repeat: 2 }),
      sec('A5 Vamp', [['A5']], { repeat: 8 }),
      sec('Link 2', [['G5', 'E5'], ['G5', 'E5'], ['G5', 'E5', 'A5', 'E5'], ['G5', 'E5']], { repeat: 4 }),
      sec('Verse 3', [['G5', 'E5'], ['G5', 'E5'], ['G5', 'E5', 'A5', 'E5'], ['G5', 'E5']], { repeat: 2 }),
      sec('Solo 2', [...r(24, ['A5']), ...r(40, ['B5']), ...r(4, ['B5'])]),
      sec('Outro', [...r(40, ['A5']), ...r(40, ['B5'])])
    ]
  },
  'all-my-life': {
    bpm: 168,
    sections: [
      sec('Intro', [['G5']], { repeat: 16 }),
      sec('Verse 1', [['G5']], { repeat: 16 }),
      sec('Link 1', [['G5'], ['G5', 'A5'], ['G5'], ['G5', 'Bb5']], { repeat: 2 }),
      sec('Verse 2', [...r(6, ['G5', 'A5'], ['G5', 'Bb5']), ['G5'], ['G5']]),
      sec('Chorus 1', [['Eb5'], ['Eb5'], ['G5'], ['G5'], ['C5'], ['F5'], ['Bb5'], ['Bb5']], { repeat: 2 }),
      sec('Link 2', [['G5'], ['G5', 'A5'], ['G5'], ['G5', 'Bb5']]),
      sec('Verse 3', [...r(6, ['G5', 'A5'], ['G5', 'Bb5']), ['G5'], ['G5']]),
      sec('Chorus 2', [['Eb5'], ['Eb5'], ['G5'], ['G5'], ['C5'], ['F5'], ['Bb5'], ['Bb5']], { repeat: 2 }),
      sec('Link 3', [...r(2, ['G5'], ['G5', 'A5'], ['G5'], ['G5', 'Bb5']), ...r(8, ['G5'])]),
      sec('Verse 4', [['G5']], { repeat: 16 }),
      sec('Bridge', [['G5']], { repeat: 8 }),
      sec('Link 4', [['G5']], { repeat: 12 }),
      sec('Chorus 3', [['Eb5'], ['Eb5'], ['G5'], ['G5'], ['C5'], ['F5'], ['Bb5'], ['Bb5']], { repeat: 2 }),
      sec('Outro', [['G5']], { repeat: 8 })
    ]
  },
  'monkey-wrench': {
    bpm: 174,
    sections: [
      sec('Intro', [['B5'], ['B5', 'F#5'], ['F#5', 'E5'], ['E5', 'D5']], { repeat: 2 }),
      sec('Verse 1', [['B5'], ['B5', 'F#5'], ['F#5', 'E5'], ['E5', 'D5']], { repeat: 5 }),
      sec('Bridge 1', [['E5', 'D5'], ['E5', 'D5', 'D5']], { repeat: 3 }),
      sec('Chorus 1', [...r(1, ['B5', 'G5'], ['G5'], ['F5', 'E5'], ['F5', 'E5', 'F5', 'D5', 'C5']), ...r(3, ['G5', 'B5', 'G5'], ['G5'], ['F5', 'E5'], ['F5', 'E5', 'F5', 'D5', 'C5'])]),
      sec('Instrumental 1', [['B5'], ['B5', 'F#5'], ['F#5', 'E5'], ['E5', 'D5']]),
      sec('Verse 2', [['B5'], ['B5', 'F#5'], ['F#5', 'E5'], ['E5', 'D5']], { repeat: 5 }),
      sec('Bridge 2', [['E5', 'D5'], ['E5', 'D5', 'D5']], { repeat: 3 }),
      sec('Chorus 2', [...r(1, ['B5', 'G5'], ['G5'], ['F5', 'E5'], ['F5', 'E5', 'F5', 'D5', 'C5']), ...r(3, ['G5', 'B5', 'G5'], ['G5'], ['F5', 'E5'], ['F5', 'E5', 'F5', 'D5', 'C5'])]),
      sec('Middle 8', [...r(1, ['B5', 'G5'], ['G5'], ['F5', 'E5'], ['F5', 'E5', 'F5', 'D5', 'C5']), ...r(3, ['G5', 'B5', 'G5'], ['G5'], ['F5', 'E5'], ['F5', 'E5', 'F5', 'D5', 'C5'])]),
      sec('Verse 3', [['B5'], ['B5', 'F#5'], ['F#5', 'E5'], ['E5', 'D5']], { repeat: 5 }),
      sec('Instrumental 2', [['B5'], ['B5', 'F#5'], ['F#5', 'E5'], ['E5', 'D5']]),
      sec('Outro', [['B5'], ['B5', 'F#5'], ['F5', 'E5'], ['E5', 'D5']], { repeat: 8 }),
      sec('End', [['F5', 'E5'], ['F5', 'E5', 'F#5', 'E5'], ['F#5', 'E5', 'C5'], ['B5']])
    ]
  },
  'gone-away-offspring': {
    bpm: 111,
    sections: [
      sec('Intro', [['F5'], ['Ab5'], ['Eb5'], ['Bb5']], { repeat: 2 }),
      sec('Verse 1', [['F5'], ['Ab5'], ['Eb5'], ['Bb5']], { repeat: 2 }),
      sec('Chorus 1', [['F5'], ['Ab5'], ['Eb5'], ['Bb5']], { repeat: 2 }),
      sec('Interlude', [['F5'], ['Ab5'], ['Eb5'], ['Bb5']], { repeat: 2 }),
      sec('Verse 2', [['F5'], ['Ab5'], ['Eb5'], ['Bb5']], { repeat: 2 }),
      sec('Bridge', [['F5', 'Ab5'], ['Eb5', 'Bb5'], ['F5', 'Ab5'], ['Eb5', 'Bb5']]),
      sec('Chorus 2', [
        ...r(2, ['F5'], ['Ab5'], ['Eb5'], ['Bb5']),
        ...r(2, ['F5'], ['Ab5'], ['Eb5'], ['Bb5'])
      ]),
      sec('Interlude 2', [['F5'], ['Ab5'], ['Eb5'], ['Bb5']], { repeat: 2 }),
      sec('Bridge 2', [['F5', 'Ab5'], ['Eb5', 'Bb5'], ['F5', 'Ab5'], ['Eb5', 'Bb5']]),
      sec('Chorus 3', [
        ...r(2, ['F5'], ['Ab5'], ['Eb5'], ['Bb5']),
        ...r(2, ['F5'], ['Ab5'], ['Eb5'], ['Bb5'])
      ]),
      sec('Outro', [['F5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Bb5'], ['F5']], { repeat: 2 })
    ]
  },
  'my-own-summer': {
    bpm: 138,
    sections: [
      sec('Intro', [...r(4, ['C#5']), ...r(4, ['B5']), ...r(4, ['A5']), ...r(4, ['G#5'])]),
      sec('Verse 1', [['C#5'], ['C#5'], ['B5'], ['B5'], ['A5'], ['A5'], ['G#5'], ['F#5']]),
      sec('Verse 2', [['C#5'], ['C#5'], ['B5'], ['B5'], ['A5'], ['A5'], ['G#5'], ['F#5']]),
      sec('Chorus 1', [['C#5'], ['F#5'], ['G#5'], ['C#5'], ['F#5', 'G#5', 'C#5'], ['C#5'], ['B5'], ['A5'], ['G#5', 'F#5'], ['C#5'], ['B5'], ['A5'], ['G#5', 'F#5'], ['C#5'], ['G#5', 'F#5'], ['C#5']]),
      sec('Verse 3', [['C#5'], ['C#5'], ['B5'], ['B5'], ['A5'], ['A5'], ['G#5'], ['F#5']]),
      sec('Chorus 2', [['C#5'], ['F#5'], ['G#5'], ['C#5'], ['F#5', 'G#5', 'C#5'], ['C#5'], ['B5'], ['A5'], ['G#5', 'F#5'], ['C#5'], ['B5'], ['A5'], ['G#5', 'F#5'], ['C#5'], ['G#5', 'F#5'], ['C#5']]),
      sec('Verse 4', [['C#5'], ['C#5'], ['B5'], ['B5'], ['A5'], ['A5'], ['G#5'], ['F#5']]),
      sec('Chorus 3', [['C#5'], ['F#5'], ['G#5'], ['C#5'], ['F#5', 'G#5', 'C#5'], ['C#5'], ['B5'], ['A5'], ['G#5', 'F#5'], ['C#5'], ['B5'], ['A5'], ['G#5', 'F#5'], ['C#5'], ['G#5', 'F#5'], ['C#5']]),
      sec('Verse 5', [['C#5'], ['C#5'], ['B5'], ['B5'], ['A5'], ['A5'], ['G#5'], ['F#5']]),
      sec('Outro', [['C#5'], ['B5'], ['A5'], ['G#5', 'F#5']], { repeat: 5 })
    ]
  },
  'be-quiet-and-drive': {
    bpm: 94,
    sections: [
      sec('Intro', [['Ab5'], ['Db5']], { repeat: 4 }),
      sec('Verse 1', [['Db5'], ['Bb5']], { repeat: 4 }),
      sec('Instrumental', [['Db5'], ['Bb5']], { repeat: 2 }),
      sec('Verse 2', [['Db5'], ['Bb5']], { repeat: 4 }),
      sec('Chorus 1', [['Ab5'], ['Db5']], { repeat: 3 }),
      sec('Post-Chorus', [['Db5'], ['Bb5']], { repeat: 2 }),
      sec('Verse 3', [['Db5'], ['Bb5']], { repeat: 4 }),
      sec('Chorus 2', [['Ab5'], ['Db5']], { repeat: 3 }),
      sec('Chorus 3', [['Db5'], ['Bb5']], { repeat: 4 }),
      sec('Instrumental 2', [['Db5'], ['F5'], ['Gb5'], ['Db5']], { repeat: 2 }),
      sec('Chorus 4', [['Db5'], ['Bb5']], { repeat: 4 }),
      sec('Outro', [['Db5'], ['Bb5']], { repeat: 4 })
    ]
  },
  'freak-on-a-leash': {
    bpm: 103,
    sections: [
      sec('Intro', [['D5'], ['Eb5']], { repeat: 2 }),
      sec('Verse 1', [['D5'], ['Eb5']], { repeat: 4 }),
      sec('Verse 2', [['D5'], ['Eb5']], { repeat: 4 }),
      sec('Pre-Chorus', [['D5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus', [['A5'], ['E5'], ['F5'], ['Eb5']], { repeat: 4 }),
      sec('Verse 3', [['D5'], ['Eb5']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['D5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 2', [['A5'], ['E5'], ['F5'], ['Eb5']], { repeat: 4 }),
      sec('Bridge', [['D5'], ['Eb5'], ['E5'], ['F5']], { repeat: 2 }),
      sec('Chorus 3', [['A5'], ['E5'], ['F5'], ['Eb5']], { repeat: 4 }),
      sec('Outro', [['A5'], ['E5'], ['F5'], ['Eb5']], { repeat: 2 })
    ]
  },
  'show-me-how-to-live': {
    bpm: 90,
    sections: [
      sec('Intro', [['D5'], ['E5']], { repeat: 4 }),
      sec('Main Riff', [['E5'], ['E5'], ['A5'], ['A5'], ['E5'], ['E5'], ['D5'], ['E5']]),
      sec('Verse 1', [['E5'], ['E5'], ['A5'], ['A5'], ['E5'], ['E5']], { repeat: 2 }),
      sec('Chorus 1', [['E5', 'G5'], ['E5'], ['E5', 'G5'], ['E5'], ['E5', 'G5'], ['E5'], ['E5', 'G5'], ['E5']]),
      sec('Verse 2', [['E5'], ['E5'], ['A5'], ['A5'], ['E5'], ['E5']], { repeat: 2 }),
      sec('Chorus 2', [['E5', 'G5'], ['E5'], ['E5', 'G5'], ['E5'], ['E5', 'G5'], ['E5'], ['E5', 'G5'], ['E5']]),
      sec('Bridge', [['D5'], ['E5']], { repeat: 8 }),
      sec('Chorus 3', [['E5', 'G5'], ['E5'], ['E5', 'G5'], ['E5'], ['E5', 'G5'], ['E5'], ['E5', 'G5'], ['E5']], { repeat: 2 }),
      sec('Outro', [['E5'], ['E5'], ['D5'], ['E5']], { repeat: 4 })
    ]
  },
  'mudshovel': {
    bpm: 108,
    sections: [
      sec('Intro', [['G#5'], ['B5'], ['C#5'], ['C#5']], { repeat: 4 }),
      sec('Verse 1', [['G#5', 'B5', 'C#5'], ['G#5', 'B5', 'C#5'], ['G#5', 'B5'], ['C#5']], { repeat: 2 }),
      sec('Interlude', [['G#5'], ['B5'], ['C#5'], ['C#5']], { repeat: 2 }),
      sec('Verse 2', [['G#5', 'B5', 'C#5'], ['G#5', 'B5'], ['C#5'], ['G#5', 'B5', 'C#5']], { repeat: 4 }),
      sec('Chorus 1', [['G#5', 'B5', 'C#5', 'B5']], { repeat: 8 }),
      sec('Interlude 2', [['G#5'], ['B5'], ['C#5'], ['C#5']], { repeat: 2 }),
      sec('Verse 3', [['G#5', 'B5', 'C#5'], ['G#5', 'B5'], ['C#5'], ['G#5', 'B5', 'C#5']], { repeat: 4 }),
      sec('Chorus 2', [['G#5', 'B5', 'C#5', 'B5']], { repeat: 8 }),
      sec('Bridge', [['G#5'], ['A5'], ['G#5'], ['G#5']], { repeat: 3 }),
      sec('Outro', [['G#5'], ['B5'], ['C#5'], ['C#5']], { repeat: 5 })
    ]
  },
  'voodoo': {
    bpm: 118,
    sections: [
      sec('Intro', [['D5']], { repeat: 12 }),
      sec('Verse 1', [['F5'], ['Gb5']], { repeat: 6 }),
      sec('Chorus 1', [['Eb5'], ['F5'], ['Ab5'], ['G5']], { repeat: 3 }),
      sec('Verse 2', [['F5'], ['Gb5']], { repeat: 6 }),
      sec('Chorus 2', [['Eb5'], ['F5'], ['Ab5'], ['G5']], { repeat: 3 }),
      sec('Verse 3', [['F5'], ['Gb5']], { repeat: 6 }),
      sec('Chorus 3', [['Eb5'], ['F5'], ['Ab5'], ['G5']], { repeat: 3 }),
      sec('Instrumental', [['D5'], ['Db5'], ['Bb5'], ['C5']], { repeat: 2 }),
      sec('Bridge', [['Eb5'], ['F5'], ['Ab5'], ['G5']], { repeat: 2 }),
      sec('Chorus 4', [['Eb5'], ['F5'], ['Ab5'], ['G5']], { repeat: 3 }),
      sec('Outro', [['Db5'], ['Bb5'], ['C5'], ['D5']], { repeat: 3 })
    ]
  },
  'sweet-dreams-manson': {
    bpm: 92,
    sections: [
      sec('Intro', [['C5'], ['Ab5'], ['G5'], ['F5']]),
      sec('Verse 1', [['C5'], ['Ab5'], ['G5']], { repeat: 7 }),
      sec('Bridge', [['Ab5'], ['G5'], ['C5'], ['Ab5']], { repeat: 4 }),
      sec('Verse 2', [['C5'], ['Ab5'], ['G5']], { repeat: 7 }),
      sec('Solo', [['C5'], ['Ab5'], ['G5']], { repeat: 7 }),
      sec('Final Verse', [['C5'], ['Ab5'], ['G5']], { repeat: 7 }),
      sec('Outro', [['C5'], ['Ab5'], ['G5'], ['C5']], { repeat: 2 })
    ]
  },
  'break-stuff': {
    bpm: 110,
    sections: [
      sec('Intro', [['D#5', 'F#5'], ['D#5', 'F#5'], ['D#5'], ['D#5']], { repeat: 2 }),
      sec('Verse 1', [['D#5', 'F#5'], ['D#5', 'F#5'], ['D#5'], ['D#5']], { repeat: 2 }),
      sec('Chorus 1', [['D#5'], ['A#5'], ['D#5'], ['A#5']], { repeat: 2 }),
      sec('Verse 2', [['D#5', 'F#5'], ['D#5', 'F#5'], ['D#5'], ['D#5']], { repeat: 2 }),
      sec('Chorus 2', [['D#5'], ['A#5'], ['D#5'], ['A#5']], { repeat: 2 }),
      sec('Break', [['D#5'], ['F#5']], { repeat: 4 }),
      sec('Bridge', [['D#5'], ['G#5'], ['F#5'], ['B5']], { repeat: 2 }),
      sec('Chorus 3', [['D#5'], ['A#5'], ['D#5'], ['A#5']], { repeat: 2 }),
      sec('Outro', [['D#5', 'F#5'], ['D#5', 'C#5', 'E5'], ['D#5', 'F#5'], ['D#5']], { repeat: 3 })
    ]
  },
  'down-with-the-sickness': {
    bpm: 90,
    sections: [
      sec('Intro', [['Eb5'], ['Eb5'], ['Db5', 'F5'], ['Eb5']], { repeat: 5 }),
      sec('Verse 1', [['Eb5']], { repeat: 8 }),
      sec('Pre-Chorus 1', [...r(4, ['Eb5']), ...r(4, ['Ab5'])]),
      sec('Chorus 1', [['Eb5'], ['Ab5']], { repeat: 4 }),
      sec('Post-Chorus', [['Eb5'], ['Eb5']]),
      sec('Verse 2', [['Eb5']], { repeat: 8 }),
      sec('Pre-Chorus 2', [...r(4, ['Eb5']), ...r(4, ['Ab5'])]),
      sec('Chorus 2', [['Eb5'], ['Ab5']], { repeat: 4 }),
      sec('Bridge', [['Ab5'], ['B5']], { repeat: 4 }),
      sec('Breakdown', [['Eb5']], { repeat: 14 }),
      sec('Interlude', [['B5'], ['F5'], ['B5'], ['F5']]),
      sec('Final Chorus', [['Eb5'], ['Ab5']], { repeat: 2 }),
      sec('Outro', [['Eb5']], { repeat: 4 })
    ]
  },
  'cowboys-from-hell': {
    bpm: 118,
    sections: [
      sec('Intro', [['E5']], { repeat: 28 }),
      sec('Verse 1', [['E5']], { repeat: 12 }),
      sec('Chorus 1', [...r(4, ['E5']), ['G5'], ['G#5'], ['G5'], ['Bb5', 'A5', 'G5']]),
      sec('Interlude', [['E5']], { repeat: 6 }),
      sec('Verse 2', [['E5']], { repeat: 12 }),
      sec('Chorus 2', [...r(4, ['E5']), ['G5'], ['G#5'], ['G5'], ['Bb5', 'A5', 'G5']]),
      sec('Solo', [['D5'], ['E5']], { repeat: 8 }),
      sec('Bridge', [['D5'], ['E5'], ['D5'], ['E5']], { repeat: 3 }),
      sec('Chorus 3', [...r(4, ['E5']), ['G5'], ['G#5'], ['G5'], ['Bb5', 'A5', 'G5'], ...r(2, ['E5'])]),
      sec('Outro', [['E5']], { repeat: 10 })
    ]
  },
  'seek-and-destroy': {
    bpm: 140,
    sections: [
      sec('Intro', [['E5']], { repeat: 16 }),
      sec('Verse 1', [['E5']], { repeat: 8 }),
      sec('Chorus 1', [['G5', 'F#5'], ['F5'], ['E5']], { repeat: 8 }),
      sec('Verse 2', [['E5']], { repeat: 8 }),
      sec('Chorus 2', [['G5', 'F#5'], ['F5'], ['E5']], { repeat: 8 }),
      sec('Fast Interlude', [['E5']], { repeat: 8, bpm: 208 }),
      sec('Solo', [['E5']], { repeat: 56, bpm: 208 }),
      sec('Revisit Intro', [['E5']], { repeat: 8 }),
      sec('Verse 3', [['E5']], { repeat: 8 }),
      sec('Chorus 3', [['G5', 'F#5'], ['F5'], ['E5']], { repeat: 8 }),
      sec('Outro', [['E5']], { repeat: 76 })
    ]
  },
  'ride-the-lightning': {
    bpm: 152,
    sections: [
      sec('Intro', [['E5']], { repeat: 36 }),
      sec('Main Riff', [['Bb5', 'E5'], ['Bb5', 'E5'], ['Bb5', 'E5'], ['Bb5', 'E5', 'C5', 'B5'], ['F#5', 'E5', 'F#5', 'A5', 'C5'], ['F#5', 'E5', 'F#5', 'A5', 'C5'], ['F#5'], ['F#5']]),
      sec('Verse 1', [['Bb5', 'E5'], ['Bb5', 'E5'], ['Bb5', 'E5'], ['Bb5', 'E5', 'C5', 'B5'], ['Bb5', 'E5'], ['Bb5', 'E5'], ['Bb5', 'E5'], ['Bb5', 'E5']]),
      sec('Pre-Chorus 1', [['F#5']], { repeat: 8 }),
      sec('Chorus 1', [['C#5', 'B5', 'C#5', 'A5'], ['C#5', 'B5', 'C#5', 'A5'], ['F#5'], ['F#5']], { repeat: 4 }),
      sec('Verse 2', [['Bb5', 'E5']], { repeat: 12 }),
      sec('Pre-Chorus 2', [['F#5']], { repeat: 8 }),
      sec('Chorus 2', [['C#5', 'B5', 'C#5', 'A5'], ['C#5', 'B5', 'C#5', 'A5'], ['F#5'], ['F#5']], { repeat: 4 }),
      sec('Riff 3 / Verse 3', [['E5']], { repeat: 16 }),
      sec('Solo', [['E5'], ['F#5'], ['G5'], ['A5']], { repeat: 12 }),
      sec('Riff 3', [['E5']], { repeat: 8 }),
      sec('Riff 1', [['Bb5', 'E5']], { repeat: 8 }),
      sec('Verse 4', [['Bb5', 'E5']], { repeat: 8 }),
      sec('Chorus 4', [['C#5', 'B5', 'C#5', 'A5'], ['C#5', 'B5', 'C#5', 'A5'], ['F#5'], ['F#5']], { repeat: 4 }),
      sec('Riff 5', [['E5']], { repeat: 8 }),
      sec('Outro', [['E5']], { repeat: 28 })
    ]
  },
  'rape-me': {
    bpm: 110,
    sections: [
      sec('Intro', [['G#5'], ['B5'], ['Eb5'], ['F#5']], { repeat: 2 }),
      sec('Verse 1', [['G#5'], ['B5'], ['Eb5'], ['F#5']], { repeat: 2 }),
      sec('Chorus 1', [['G#5'], ['B5'], ['Eb5'], ['F#5']], { repeat: 2 }),
      sec('Verse 2', [['G#5'], ['B5'], ['Eb5'], ['F#5']], { repeat: 2 }),
      sec('Chorus 2', [['G#5'], ['B5'], ['Eb5'], ['F#5']], { repeat: 2 }),
      sec('Bridge', [['C5'], ['G#5'], ['F#5'], ['F5'], ['E5'], ['F#5'], ['Eb5'], ['Eb5']]),
      sec('Verse 3', [['G#5'], ['B5'], ['Eb5'], ['F#5']], { repeat: 2 }),
      sec('Chorus 3', [['G#5'], ['B5'], ['Eb5'], ['F#5']], { repeat: 3 }),
      sec('Outro', [['G#5'], ['B5'], ['Eb5'], ['F#5']], { repeat: 2 })
    ]
  },
  'porch': {
    bpm: 136,
    sections: [
      sec('Intro', [['A'], ['C']], { repeat: 6 }),
      sec('Verse 1', [['A', 'C']], { repeat: 12 }),
      sec('Chorus 1', [['G'], ['A'], ['Bb'], ['A'], ['G'], ['A'], ['Bb'], ['C']]),
      sec('Interlude', [['A'], ['C'], ['A'], ['C']], { repeat: 2 }),
      sec('Verse 2', [['A', 'C']], { repeat: 12 }),
      sec('Chorus 2', [['G'], ['A'], ['Bb'], ['A'], ['G'], ['A'], ['Bb'], ['C'], ['G'], ['A'], ['Bb'], ['C']]),
      sec('Solo', [...r(8, ['Em']), ...r(2, ['Em'], ['D'], ['Em'], ['C'])]),
      sec('Interlude 2', [['Em'], ['D'], ['A'], ['A']], { repeat: 2 }),
      sec('Chorus 3', [['G'], ['A'], ['Bb'], ['C'], ['G'], ['A'], ['Bb'], ['C']], { repeat: 2 }),
      sec('Outro', [...r(2, ['G'], ['A'], ['Bb'], ['C']), ['G'], ['A'], ['Bb'], ['C'], ['C'], ['Em']])
    ]
  },
  'spoonman': {
    bpm: 93,
    sections: [
      sec('Intro', [['D5'], ['C5'], ['G5'], ['D5'], ['C5'], ['G5'], ['D5'], ['D5']]),
      sec('Verse 1', [['D5'], ['C5'], ['G5'], ['D5'], ['D5'], ['C5'], ['G5'], ['D5']], { repeat: 2 }),
      sec('Chorus 1', [['F5'], ['G5'], ['D5'], ['C5'], ['A5'], ['G5'], ['F5'], ['D5']]),
      sec('Verse 2', [['D5'], ['C5'], ['G5'], ['D5'], ['D5'], ['C5'], ['G5'], ['D5']], { repeat: 2 }),
      sec('Chorus 2', [['F5'], ['G5'], ['D5'], ['C5'], ['A5'], ['G5'], ['F5'], ['D5']]),
      sec('Bridge', [['D5']], { repeat: 8 }),
      sec('Solo', [...r(2, ['F5'], ['G5'], ['D5'], ['F5'], ['G5'], ['D5']), ...r(4, ['D5'])]),
      sec('Outro', [['D5'], ['C5'], ['G5'], ['D5']], { repeat: 4 })
    ]
  },
  'fell-on-black-days': {
    bpm: 108,
    sections: [
      sec('Intro', [['E5'], ['B5'], ['C']], { repeat: 4 }),
      sec('Verse 1', [...r(4, ['E5'], ['B5'], ['C']), ['E5'], ['B5'], ['A'], ['D']]),
      sec('Chorus 1', [['E5'], ['B5'], ['C'], ['E5'], ['B5'], ['C']], { repeat: 2 }),
      sec('Verse 2', [...r(4, ['E5'], ['B5'], ['C']), ['E5'], ['B5'], ['A'], ['D']]),
      sec('Chorus 2', [['E5'], ['B5'], ['C'], ['E5'], ['B5'], ['C']], { repeat: 3 }),
      sec('Bridge', [['B5'], ['A'], ['D'], ['C']], { repeat: 2 }),
      sec('Verse 3', [...r(4, ['E5'], ['B5'], ['C']), ['E5'], ['B5'], ['A'], ['D']]),
      sec('Bridge 2', [['B5'], ['A'], ['D'], ['C']], { repeat: 2 }),
      sec('Chorus 3', [['E5'], ['B5'], ['C'], ['E5'], ['B5'], ['C']], { repeat: 2 }),
      sec('Outro', [['E5'], ['B5'], ['C']], { repeat: 3 })
    ]
  },
  'would': {
    bpm: 100,
    sections: [
      sec('Intro', [['F5'], ['Eb5'], ['Gb5'], ['Eb5']], { repeat: 2 }),
      sec('Verse 1', [['F5'], ['Gb5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 1', [['Bb5'], ['Gb5']], { repeat: 4 }),
      sec('Interlude', [['F5'], ['Gb5'], ['Eb5']], { repeat: 2 }),
      sec('Verse 2', [['F5'], ['Gb5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 2', [['Bb5'], ['Gb5']], { repeat: 4 }),
      sec('Solo', [['F5'], ['Eb5'], ['Gb5'], ['Eb5']], { repeat: 3 }),
      sec('Chorus 3', [['Bb5'], ['Gb5']], { repeat: 4 }),
      sec('Outro', [...r(2, ['Db5'], ['G5'], ['Gb5'], ['Eb5']), ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5']])
    ]
  },
  'rooster': {
    bpm: 73,
    sections: [
      sec('Intro', [['F5'], ['Ab5']], { repeat: 6 }),
      sec('Verse 1', [['F5'], ['Ab5']], { repeat: 8 }),
      sec('Chorus 1', [['Bb5'], ['Db5'], ['F5'], ['Bb5'], ['Db5'], ['F5'], ['Ab5'], ['F5']]),
      sec('Instrumental', [['F5'], ['Ab5']], { repeat: 3 }),
      sec('Verse 2', [['F5'], ['Ab5']], { repeat: 8 }),
      sec('Chorus 2', [['Bb5'], ['Db5'], ['F5'], ['Bb5'], ['Db5'], ['F5'], ['Ab5'], ['F5']]),
      sec('Solo', [['F5'], ['Ab5']], { repeat: 10 }),
      sec('Chorus 3', [['Bb5'], ['Db5'], ['F5'], ['Bb5'], ['Db5'], ['F5'], ['Ab5'], ['F5']]),
      sec('Outro', [['F5'], ['Ab5']], { repeat: 10 })
    ]
  },
  'the-beautiful-people': {
    bpm: 144,
    sections: [
      sec('Intro', [['D5', 'F5'], ['D5', 'F5'], ['D5', 'Ab5'], ['D5', 'Ab5']], { repeat: 3 }),
      sec('Main Riff', [['D5', 'F5'], ['D5', 'Ab5'], ['D5', 'Ab5'], ['D5', 'F5']], { repeat: 2 }),
      sec('Verse 1', [['D5', 'F5'], ['D5', 'Ab5'], ['D5', 'F5'], ['D5', 'Ab5']], { repeat: 4 }),
      sec('Pre-Chorus', [['D5', 'F5'], ['Ab5', 'G5'], ['D5', 'F5'], ['Ab5', 'G5']], { repeat: 2 }),
      sec('Chorus', [['D5', 'F5'], ['D5', 'Ab5'], ['D5', 'F5'], ['D5', 'G5']], { repeat: 2 }),
      sec('Verse 2', [['D5', 'F5'], ['D5', 'Ab5'], ['D5', 'F5'], ['D5', 'Ab5']], { repeat: 3 }),
      sec('Chorus 2', [['D5', 'F5'], ['D5', 'Ab5'], ['D5', 'F5'], ['D5', 'G5']], { repeat: 2 }),
      sec('Pre-Chorus 2', [['D5', 'F5'], ['Ab5', 'G5'], ['D5', 'F5'], ['Ab5', 'G5']], { repeat: 2 }),
      sec('Bridge', [['D5', 'C#5'], ['C5', 'B5'], ['D5', 'C#5'], ['C5', 'B5']], { repeat: 2 }),
      sec('Rest', [['D5']], { repeat: 8 }),
      sec('Final Chorus', [['D5', 'F5'], ['D5', 'Ab5'], ['D5', 'F5'], ['D5', 'G5']], { repeat: 4 }),
      sec('Outro', [['D5', 'F5'], ['G5', 'F5'], ['D5', 'Ab5'], ['D5']], { repeat: 4 })
    ]
  },

  // -------------------------------------------------------------------------
  // Tuning-doubt songs, now full length with a tuning note.
  // -------------------------------------------------------------------------
  'black-hole-sun': {
    bpm: 104,
    note: "Original is in Drop D. This chart is a 6-string version written for standard tuning. Use the power chords below, or tune the thickest string down to D and play the same shapes.",
    sections: [
      sec('Intro', [['G5', 'Bb5'], ['F5', 'E5'], ['Eb5', 'D5'], ['G5', 'Bb5'], ['F5', 'E5'], ['Eb5', 'D5']]),
      sec('Verse 1', r(4, ['G5', 'Bb5'], ['F5', 'E5'], ['Eb5', 'D5'], ['G5', 'F5'], ['Ab5'])),
      sec('Chorus 1', [['Eb5'], ['D5'], ['G5', 'F5'], ['Bb5'], ['Eb5'], ['D5'], ['C5'], ['D5']], { repeat: 2 }),
      sec('Verse 2', r(4, ['G5', 'Bb5'], ['F5', 'E5'], ['Eb5', 'D5'], ['G5', 'F5'], ['Ab5'])),
      sec('Interlude', r(4, ['C5'], ['Bb5'], ['D5'])),
      sec('Chorus 2', [['Eb5'], ['D5'], ['G5', 'F5'], ['Bb5'], ['Eb5'], ['D5'], ['C5'], ['D5']], { repeat: 2 }),
      sec('Bridge', r(4, ['C5', 'Bb5'], ['F5', 'E5'])),
      sec('Solo', r(8, ['C5'], ['F5'])),
      sec('Verse 3', r(4, ['G5', 'Bb5'], ['F5', 'E5'], ['Eb5', 'D5'], ['G5', 'F5'], ['Ab5'])),
      sec('Outro', r(4, ['G5', 'Bb5'], ['F5', 'E5'], ['Eb5', 'D5'], ['G5', 'Bb5']))
    ]
  },
  'longview': {
    bpm: 144,
    note: "Original is in Eb standard. Tune every string down half a step. The chords below are written in sounding pitch for Eb tuning.",
    sections: [
      sec('Intro', r(4, ['Eb5', 'Db5'])),
      sec('Verse 1', r(8, ['Eb5', 'Db5'])),
      sec('Chorus 1', [['Bb5', 'Ab5'], ['Eb5', 'Bb5'], ['Ab5', 'Eb5'], ['Bb5', 'Ab5'], ['Eb5', 'Bb5'], ['Ab5']]),
      sec('Instrumental', r(2, ['Eb5', 'Db5'])),
      sec('Verse 2', r(8, ['Eb5', 'Db5'])),
      sec('Chorus 2', [['Bb5', 'Ab5'], ['Eb5', 'Bb5'], ['Ab5', 'Eb5'], ['Bb5', 'Ab5'], ['Eb5', 'Bb5'], ['Ab5']]),
      sec('Bridge', [...r(4, ['Eb5', 'Db5']), ...r(4, ['Db5'])]),
      sec('Chorus 3', [['Bb5', 'Ab5'], ['Eb5', 'Bb5'], ['Ab5', 'Eb5'], ['Bb5', 'Ab5'], ['Eb5', 'Bb5'], ['Ab5']], { repeat: 2 }),
      sec('Outro', r(4, ['Eb5', 'Db5']))
    ]
  },
  'falling-away-from-me': {
    bpm: 104,
    note: "Original uses a 7-string tuning (A D G C F A D). This chart is a 6-string version in standard tuning. Use the power chords below.",
    sections: [
      sec('Intro', r(4, ['A5', 'A5'], ['A5', 'G5'])),
      sec('Verse 1', r(4, ['D5', 'G5'], ['A5'])),
      sec('Chorus 1', [['C5', 'A5'], ['E5', 'C5'], ['A5', 'E5'], ['C5', 'A5'], ['E5', 'C5'], ['A5', 'E5'], ['C5', 'A5'], ['E5'], ['A5'], ['E5']]),
      sec('Verse 2', r(4, ['D5', 'G5'], ['A5'])),
      sec('Chorus 2', [['C5', 'A5'], ['E5', 'C5'], ['A5', 'E5'], ['C5', 'A5'], ['E5', 'C5'], ['A5', 'E5'], ['C5', 'A5'], ['E5'], ['A5'], ['E5']]),
      sec('Break', r(4, ['B5', 'F5'])),
      sec('Interlude', r(4, ['D5', 'A5'])),
      sec('Chorus 3', [['C5', 'A5'], ['E5', 'C5'], ['A5', 'E5'], ['C5', 'A5'], ['E5', 'C5'], ['A5', 'E5'], ['C5', 'A5'], ['E5']]),
      sec('Outro', r(4, ['A5', 'G5']), { repeat: 2 })
    ]
  },
  'its-been-awhile': {
    bpm: 117,
    note: "Original is in Eb standard with a baritone electric. This chart is a 6-string version written for standard tuning. Use the power chords below.",
    sections: [
      sec('Intro', r(2, ['Ab5'], ['Db5'], ['Gb5'], ['Eb5'])),
      sec('Verse 1', r(8, ['Ab5', 'Db5'], ['Gb5', 'Eb5'])),
      sec('Chorus 1', r(4, ['Ab5'], ['B5'], ['Gb5'], ['Db5'])),
      sec('Verse 2', r(8, ['Ab5', 'Db5'], ['Gb5', 'Eb5'])),
      sec('Chorus 2', r(4, ['Ab5'], ['B5'], ['Gb5'], ['Db5'])),
      sec('Bridge', r(4, ['Ab5', 'Db5'], ['Gb5', 'Eb5'])),
      sec('Chorus 3', r(4, ['Ab5'], ['B5'], ['Gb5'], ['Db5'])),
      sec('Outro', r(2, ['Ab5'], ['Db5'], ['Gb5'], ['Eb5']))
    ]
  },
  'walk': {
    bpm: 118,
    note: "Original is in D standard, tuned slightly flat. Tune every string down a whole step to D G C F A D. The chords below are written in D standard.",
    sections: [
      sec('Intro', r(4, ['D5'], ['D5'])),
      sec('Verse', [...r(3, ['D5'], ['D5'], ['D5'], ['D5', 'F5', 'G5', 'A5'])]),
      sec('Pre-Chorus', [['D5'], ['Bb5'], ['B5'], ['D5'], ['D5'], ['Bb5'], ['G5'], ['F#5', 'F5']], { repeat: 2 }),
      sec('Chorus', [['D5'], ['Eb5'], ['D5'], ['Bb5'], ['D5', 'Eb5'], ['D5', 'Ab5'], ['D5', 'Eb5'], ['D5', 'C#5'], ['D5'], ['Eb5'], ['D5'], ['F5'], ['D5', 'F#5'], ['D5', 'F5'], ['D5'], ['Eb5']]),
      sec('Solo', [['D5'], ['Eb5'], ['D5'], ['Bb5'], ['D5', 'Eb5'], ['D5', 'Ab5'], ['D5', 'Eb5'], ['D5', 'C#5'], ['D5'], ['Eb5'], ['D5'], ['F5'], ['D5', 'F#5'], ['D5', 'F5'], ['D5'], ['Eb5']]),
      sec('Chorus 2', [['D5'], ['Eb5'], ['D5'], ['Bb5'], ['D5', 'Eb5'], ['D5', 'Ab5'], ['D5', 'Eb5'], ['D5', 'C#5'], ['D5'], ['Eb5'], ['D5'], ['F5'], ['D5', 'F#5'], ['D5', 'F5'], ['D5'], ['Eb5']]),
      sec('Tag', [['F5', 'G5', 'Ab5', 'G5', 'F5']], { repeat: 4 }),
      sec('Outro', [['D5']], { repeat: 8 })
    ]
  },
  'nookie': {
    bpm: 98,
    note: "Original uses a 4-string baritone tuning (F# F# B E). This chart is a 6-string version in Drop C#, using power chords.",
    sections: [
      sec('Intro', [['F#5'], ['F#5'], ['E5', 'F#5'], ['E5', 'F#5']], { repeat: 2 }),
      sec('Chorus 1', [['F#5'], ['F#5'], ['E5', 'F#5'], ['E5', 'F#5']], { repeat: 2 }),
      sec('Verse 1', [...r(8, ['F#5']), ...r(4, ['E5'], ['F#5'])]),
      sec('Verse 2', [...r(8, ['F#5']), ...r(4, ['E5'], ['F#5'])]),
      sec('Chorus 2', [['F#5'], ['F#5'], ['E5', 'F#5'], ['E5', 'F#5']], { repeat: 2 }),
      sec('Bridge 1', r(4, ['F#5'], ['G5'])),
      sec('Bridge 2', r(4, ['E5', 'F#5'], ['G5'])),
      sec('Chorus 3', [['F#5'], ['F#5'], ['E5', 'F#5'], ['E5', 'F#5']], { repeat: 2 }),
      sec('Verse 3', r(8, ['F#5'])),
      sec('Bridge 3', r(4, ['F#5'], ['G5'])),
      sec('Outro', r(8, ['F#5']))
    ]
  },

  // -------------------------------------------------------------------------
  // Requested well-known songs.
  // -------------------------------------------------------------------------
  'wait-and-bleed': {
    bpm: 184,
    sections: [
      sec('Intro', [['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5']], { repeat: 4 }),
      sec('Interlude', [['B5', 'C5'], ['B5'], ['C5']]),
      sec('Verse 1', [['B5', 'B5', 'C5', 'C5'], ['B5', 'B5', 'C5', 'C5'], ['B5', 'B5', 'C5', 'C5']], { repeat: 6 }),
      sec('Chorus 1', [['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5']], { repeat: 3 }),
      sec('Verse 2', [['B5', 'B5', 'C5', 'C5'], ['B5', 'B5', 'C5', 'C5'], ['B5', 'B5', 'C5', 'C5']], { repeat: 3 }),
      sec('Chorus 2', [['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5']], { repeat: 3 }),
      sec('Chorus 3', [['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5']], { repeat: 2 }),
      sec('Bridge', [['B5', 'F#5', 'C5', 'G5']], { repeat: 10 }),
      sec('Middle 8', [['C5', 'B5'], ['C5'], ['B5']], { repeat: 2 }),
      sec('Chorus 4', [['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5']], { repeat: 3 }),
      sec('Chorus 5', [['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5'], ['B5', 'F#5', 'C5', 'G5']], { repeat: 3 }),
      sec('Outro', [['B5', 'B5', 'C5', 'C5']], { repeat: 8 })
    ]
  },
  'before-i-forget': {
    bpm: 135,
    sections: [
      sec('Intro', [['B5', 'C#5', 'B5', 'C#5', 'D5', 'C#5'], ['E5', 'B5', 'E5', 'B5']], { repeat: 8 }),
      sec('Pre-Verse', [['E5', 'B5', 'E5', 'B5']], { repeat: 4 }),
      sec('Verse 1', [['C#5', 'D5', 'C#5', 'D5'], ['C#5', 'D5', 'C#5', 'D5'], ['C#5', 'D5', 'C#5', 'D5'], ['C#5', 'D5', 'E5', 'B5']], { repeat: 4 }),
      sec('Pre-Chorus 1', [['C#5', 'D5', 'C#5'], ['C#5', 'D5', 'C#5'], ['C#5', 'E5', 'B5'], ['C#5', 'D5', 'C#5']], { repeat: 2 }),
      sec('Chorus 1', [['C#5', 'B5', 'C#5', 'E5'], ['B5', 'C#5', 'E5', 'B5'], ['G5', 'F#5'], ['E5', 'B5', 'E5', 'B5'], ['C#5', 'B5', 'C#5', 'E5'], ['B5', 'C#5', 'E5', 'B5'], ['G5', 'F#5'], ['E5', 'B5', 'E5', 'B5'], ['B5', 'C#5'], ['B5', 'C#5']]),
      sec('Interlude', [['B5', 'D5', 'E5', 'G5'], ['B5', 'D5', 'E5', 'G5']], { repeat: 16 }),
      sec('Bridge', [['F5', 'E5', 'B5', 'D5'], ['F5', 'E5', 'B5', 'D5'], ['D5', 'E5', 'G5']], { repeat: 6 }),
      sec('Chorus 2', [['C#5', 'B5', 'C#5', 'E5'], ['B5', 'C#5', 'E5', 'B5'], ['G5', 'F#5'], ['E5', 'B5', 'E5', 'B5']], { repeat: 4 }),
      sec('Breakdown', [['F5', 'E5', 'B5', 'D5']], { repeat: 7 }),
      sec('Outro', [['B5', 'C#5', 'B5', 'C#5', 'D5', 'C#5'], ['E5', 'B5', 'E5', 'B5']], { repeat: 8 })
    ]
  },
  'sugar': {
    bpm: 131,
    sections: [
      sec('Intro', [['C5']], { repeat: 4 }),
      sec('Main Riff', [['C5', 'G5', 'Gb5', 'F5']], { repeat: 8 }),
      sec('Verse 1', [['F5', 'Ab5', 'G5']], { repeat: 12 }),
      sec('Chorus 1', [['C5', 'G5', 'Gb5', 'F5']], { repeat: 8 }),
      sec('Instrumental', [['C5']], { repeat: 4 }),
      sec('Verse 2', [['F5', 'Ab5', 'G5']], { repeat: 12 }),
      sec('Chorus 2', [['C5', 'G5', 'Gb5', 'F5']], { repeat: 8 }),
      sec('Verse 3', [['F5', 'Ab5', 'G5']], { repeat: 12 }),
      sec('Bridge', [['C#5', 'C#5', 'C5']], { repeat: 8 }),
      sec('Outro Chorus', [['C#5', 'C5'], ['C5', 'C#5']], { repeat: 6 })
    ]
  },
  'lonely-day': {
    bpm: 112,
    note: "Original is in Eb standard and 3/4 time. This chart is a 6-string version written for standard tuning. Use the power chords below.",
    sections: [
      sec('Intro', r(2, ['Ab5'], ['E5'], ['B5'], ['Eb5'])),
      sec('Verse 1', r(4, ['Ab5', 'E5'], ['B5', 'Eb5']), { repeat: 2 }),
      sec('Chorus 1', r(2, ['Ab5'], ['E5'], ['B5'], ['Eb5'])),
      sec('Verse 2', r(4, ['Ab5', 'E5'], ['B5', 'Eb5']), { repeat: 2 }),
      sec('Bridge', [...r(2, ['E5', 'Eb5'], ['Gb5', 'Ab5']), ...r(2, ['E5', 'Eb5'], ['Gb5', 'Ab5']), ['E5'], ['Eb5']]),
      sec('Solo', r(2, ['Ab5'], ['E5'], ['B5'], ['Eb5'])),
      sec('Chorus 2', r(2, ['Ab5'], ['E5'], ['B5'], ['Eb5'])),
      sec('Outro', [...r(2, ['Ab5'], ['E5'], ['B5'], ['Eb5']), ['Ab5'], ['E5']])
    ]
  },

  // -------------------------------------------------------------------------
  // Next wave of full charts.
  // -------------------------------------------------------------------------
  'gasoline': {
    bpm: 93,
    note: "Original uses a low drop B string (B A D G B E). This chart is a 6-string version in standard tuning. Use the power chords below.",
    sections: [
      sec('Intro', [['B5', 'D5', 'E5', 'A5'], ['A5', 'B5']], { repeat: 2 }),
      sec('Distorted Riff', [['B5', 'D5', 'E5', 'A5'], ['A5', 'B5'], ['B5', 'D5', 'E5', 'A5'], ['A5', 'B5']]),
      sec('Pre-Verse', [['B5']], { repeat: 4 }),
      sec('Verse 1', [...r(3, ['B5'], ['B5'], ['A5'], ['A5']), ['B5'], ['B5'], ['A5'], ['B5']]),
      sec('Chorus 1', [['B5', 'D5', 'E5', 'A5'], ['A5', 'B5']], { repeat: 4 }),
      sec('Verse 2', [...r(3, ['B5'], ['B5'], ['A5'], ['A5']), ['B5'], ['B5'], ['A5'], ['B5']]),
      sec('Chorus 2', [['B5', 'D5', 'E5', 'A5'], ['A5', 'B5']], { repeat: 4 }),
      sec('Pre-Solo', [['A5', 'B5', 'D5', 'A5']], { repeat: 4 }),
      sec('Solo', [['B5', 'D5', 'E5', 'A5'], ['A5', 'B5']], { repeat: 4 }),
      sec('Bridge', [['B5', 'A5']], { repeat: 8 }),
      sec('Chorus 3', [['B5', 'D5', 'E5', 'A5'], ['A5', 'B5']], { repeat: 4 }),
      sec('Outro', [['B5', 'D5', 'E5', 'A5'], ['A5', 'B5']], { repeat: 4 })
    ]
  },
  'getaway-car': {
    bpm: 62,
    sections: [
      sec('Intro', [['F', 'G'], ['Am'], ['F', 'G'], ['F', 'Am']]),
      sec('Verse 1', r(4, ['F', 'G'], ['Am'])),
      sec('Chorus 1', [['C'], ['F', 'Em'], ['Dm'], ['E'], ['Am'], ['F', 'Em'], ['Dm'], ['E']]),
      sec('Post-Chorus', [['F', 'G'], ['Am'], ['F', 'G'], ['Am']]),
      sec('Verse 2', r(4, ['F', 'G'], ['Am'])),
      sec('Chorus 2', [['C'], ['F', 'Em'], ['Dm'], ['E'], ['Am'], ['F', 'Em'], ['Dm'], ['E']]),
      sec('Bridge', r(4, ['F', 'G'], ['Am'])),
      sec('Solo', r(4, ['F', 'G'], ['Am'])),
      sec('Chorus 3', [['C'], ['F', 'Em'], ['Dm'], ['E'], ['Am'], ['F', 'Em'], ['Dm'], ['E']]),
      sec('Bridge 2', r(4, ['F', 'G'], ['Am'])),
      sec('Outro', [['F', 'G'], ['Am'], ['F', 'G'], ['Am'], ['Dm', 'C'], ['G', 'Am'], ['F', 'G'], ['Am']])
    ]
  },
  'shadow-on-the-sun': {
    bpm: 140,
    note: "Original uses a low B tuning (B F# B E G# C#). This chart is a 6-string version in standard tuning. Use the power chords below.",
    sections: [
      sec('Intro', r(2, ['B5', 'A5'], ['B5', 'A5'])),
      sec('Verse 1', r(8, ['B5', 'A5'])),
      sec('Chorus 1', [['E5', 'D5', 'B5'], ['E5', 'D5', 'B5'], ['E5', 'D5', 'B5'], ['E5', 'D5', 'A5']], { repeat: 2 }),
      sec('Interlude', r(2, ['B5', 'A5'], ['B5', 'A5'])),
      sec('Verse 2', r(4, ['B5', 'A5'])),
      sec('Chorus 2', [['E5', 'D5', 'B5'], ['E5', 'D5', 'B5'], ['E5', 'D5', 'B5'], ['E5', 'D5', 'A5']], { repeat: 2 }),
      sec('Instrumental', [['B5', 'A5', 'D5', 'A5'], ['B5', 'A5', 'D5', 'E5']], { repeat: 4 }),
      sec('Verse 3', [...r(3, ['B5', 'A5', 'D5', 'A5']), ['B5', 'A5', 'D5', 'E5'], ...r(3, ['B5', 'A5', 'D5', 'A5']), ['B5', 'A5', 'D5', 'E5']]),
      sec('Chorus 3', [['E5', 'D5', 'B5'], ['E5', 'D5', 'B5'], ['E5', 'D5', 'B5'], ['E5', 'D5', 'A5']], { repeat: 2 }),
      sec('Outro', [['B5', 'A5', 'B5', 'F#5', 'A5'], ['B5', 'F#5', 'A5', 'B5', 'A5']], { repeat: 8 }),
      sec('Outro Tag', [['D5', 'B5']], { repeat: 2 })
    ]
  },
  'if-darkness-had-a-son': {
    bpm: 123,
    sections: [
      sec('Intro', [['E5']], { repeat: 8 }),
      sec('Verse 1', [['A5', 'G#5', 'G5', 'F#5'], ['F5', 'F#5', 'G5', 'F#5'], ['A5', 'G#5', 'G5', 'F#5'], ['E5']], { repeat: 4 }),
      sec('Pre-Chorus 1', r(4, ['E5'], ['E5', 'F5'])),
      sec('Chorus 1', r(4, ['Em'], ['F'], ['G'], ['D'])),
      sec('Verse 2', [['A5', 'G#5', 'G5', 'F#5'], ['F5', 'F#5', 'G5', 'F#5'], ['A5', 'G#5', 'G5', 'F#5'], ['E5']], { repeat: 4 }),
      sec('Pre-Chorus 2', r(4, ['E5'], ['E5', 'F5'])),
      sec('Chorus 2', r(4, ['Em'], ['F'], ['G'], ['D'])),
      sec('Bridge', [['E5']], { repeat: 8 }),
      sec('Solo', r(2, ['E5'], ['F5'], ['G5'], ['D5'])),
      sec('Pre-Chorus 3', r(4, ['E5'], ['E5', 'F5'])),
      sec('Chorus 3', r(4, ['Em'], ['F'], ['G'], ['D'])),
      sec('Verse 3', [['A5', 'G#5', 'G5', 'F#5'], ['F5', 'F#5', 'G5', 'F#5'], ['A5', 'G#5', 'G5', 'F#5'], ['E5']], { repeat: 2 }),
      sec('Outro', [['E5']], { repeat: 8 })
    ]
  },
  '72-seasons': {
    bpm: 84,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['E5'], ['G5', 'A5', 'E5'], ['F5', 'E5', 'F5', 'G5', 'F5', 'E5'], ['G5', 'A5', 'E5'], ['F5', 'E5', 'F5', 'G5', 'F5', 'E5'], ['G5', 'A5', 'E5'], ['F5', 'E5', 'F5', 'G5', 'F5', 'E5'], ['G5', 'A5', 'E5'], ['F5', 'E5', 'F5', 'G5', 'F5', 'E5'], ['E5'], ['G5', 'D5', 'E5', 'Bb5', 'A5', 'G5'], ['G5', 'D5', 'E5', 'Bb5', 'A5', 'G5'], ['G5', 'D5', 'E5', 'Bb5', 'A5', 'G5'], ['Bb5', 'A5', 'G5', 'Bb5', 'A5', 'G5'], ['E5'], ['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['Bb5', 'A5', 'G5', 'A5', 'E5']]),
      sec('Verse 1', [['E5'], ...r(8, ['D5', 'E5', 'Bb5', 'A5', 'G5', 'A5']), ['D5', 'E5', 'Bb5', 'A5', 'G5', 'D5', 'E5', 'Bb5', 'A5', 'G5']]),
      sec('Pre-Chorus 1', [['E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'F5', 'G5']]),
      sec('Chorus 1', [['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5', 'E5'], ['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5', 'E5'], ['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5', 'E5'], ['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5'], ['Bb5', 'A5', 'G5'], ['Bb5', 'A5', 'G5', 'E5']]),
      sec('Instrumental 1', [['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['Bb5', 'A5', 'G5', 'A5', 'E5']]),
      sec('Solo 1', [['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['Bb5', 'A5', 'G5', 'A5', 'E5']]),
      sec('Verse 2', [['E5'], ...r(8, ['D5', 'E5', 'Bb5', 'A5', 'G5', 'A5']), ['D5', 'E5', 'Bb5', 'A5', 'G5', 'D5', 'E5', 'Bb5', 'A5', 'G5']]),
      sec('Pre-Chorus 2', [['E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'F5', 'G5']]),
      sec('Chorus 2', [['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5', 'E5'], ['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5', 'E5'], ['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5', 'E5'], ['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5'], ['Bb5', 'A5', 'G5'], ['Bb5', 'A5', 'G5', 'Ab5']]),
      sec('Instrumental 2', [['Ab5'], ['Ab5'], ['B5', 'Gb5', 'Ab5'], ['A5', 'Ab5', 'A5', 'B5', 'A5', 'Ab5'], ['B5', 'Gb5', 'Ab5'], ['A5', 'Ab5', 'A5', 'B5', 'A5', 'Ab5'], ['B5', 'Gb5', 'Ab5'], ['Bb5', 'Ab5'], ['Bb5', 'Ab5'], ['B5', 'Gb5', 'Ab5'], ['A5', 'Ab5', 'A5', 'B5', 'A5', 'Ab5']]),
      sec('Bridge', [['Ab5'], ['B5', 'Gb5', 'Ab5'], ['A5', 'Ab5', 'A5', 'B5', 'A5', 'Ab5'], ['Ab5']]),
      sec('Solo 2', [['Ab5', 'B5', 'Gb5', 'Ab5'], ['Ab5', 'A5', 'Ab5', 'A5', 'B5', 'A5', 'Ab5'], ['Ab5', 'B5', 'Gb5', 'Ab5'], ['Ab5', 'A5', 'Ab5', 'A5', 'B5', 'A5', 'Ab5'], ['E5', 'G5', 'D5', 'E5'], ['F5', 'E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'G5', 'D5', 'E5'], ['F5', 'E5', 'F5', 'G5', 'F5', 'E5'], ...r(5, ['F#5', 'E5'], ['C5', 'B5', 'G5', 'F#5']), ['F#5', 'E5'], ['C5', 'B5', 'G5', 'C5', 'B5', 'G5'], ['C5', 'B5', 'G5', 'C5', 'B5', 'G5'], ['C5', 'B5', 'G5', 'F#5'], ['F#5']]),
      sec('Verse 3', [['F#5'], ...r(8, ['D5', 'E5', 'Bb5', 'A5', 'G5', 'A5']), ['D5', 'E5', 'Bb5', 'A5', 'G5', 'D5', 'E5', 'Bb5', 'A5', 'G5']]),
      sec('Instrumental 3', [['Bb5', 'A5', 'G5', 'Bb5', 'A5']]),
      sec('Pre-Chorus 3', [['E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'F5', 'G5', 'F5', 'E5'], ['E5', 'F5', 'G5']]),
      sec('Chorus 3', [['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5', 'E5'], ['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5', 'E5'], ['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5', 'E5'], ['G5', 'D5', 'E5'], ['Bb5', 'A5', 'G5'], ['Bb5', 'A5', 'G5'], ['Bb5', 'A5', 'G5', 'E5']]),
      sec('Outro', [['E5', 'D5'], ['Bb5', 'A5', 'G5', 'A5', 'E5'], ['E5', 'D5'], ['Bb5', 'A5', 'G5', 'Bb5', 'A5', 'G5'], ['Bb5', 'A5', 'G5', 'Bb5', 'A5', 'G5'], ['Bb5', 'A5', 'G5', 'E5'], ['E5']])
    ]
  },
  'the-unforgiven-ii': {
    bpm: 66,
    sections: [
      sec('Intro', r(2, ['G#5'], ['B5'], ['F#5'], ['D#5'])),
      sec('Verse 1', [['G#5'], ['B5', 'F#5'], ['D#5'], ['G#5'], ['B5', 'F#5', 'D#5'], ['G#5'], ['B5', 'F#5'], ['D#5'], ['G#5']]),
      sec('Turn', [['B5', 'F#5', 'D#5'], ['G#5'], ['B5', 'F#5', 'D#5']]),
      sec('Verse 2', [['G#5', 'B5', 'F#5', 'D#5'], ['G#5'], ['C#5'], ['E5'], ['F#5'], ['E5'], ['G#5']]),
      sec('Chorus 1', [['G#5'], ['G#5'], ['F#5'], ['F#5', 'B5', 'B5', 'F#5'], ['G#5'], ['F#5'], ['F#5', 'B5'], ['G#5'], ['G#5'], ['F#5'], ['F#5', 'B5']]),
      sec('Riff', r(2, ['G#5'], ['B5'], ['F#5'], ['D#5'])),
      sec('Verse 3', [['G#5', 'B5', 'F#5', 'D#5'], ['G#5'], ['C#5'], ['E5'], ['F#5'], ['E5'], ['G#5']]),
      sec('Chorus 2', [['G#5'], ['G#5'], ['F#5'], ['F#5', 'B5', 'B5', 'F#5'], ['G#5'], ['F#5'], ['F#5', 'B5'], ['G#5'], ['G#5'], ['F#5'], ['F#5', 'B5']]),
      sec('Instrumental', [['G#5'], ['E5'], ['B5'], ['F#5'], ['D#5'], ['G#5'], ['F#5'], ['D#5']]),
      sec('Verse 4', [['G#5'], ['B5', 'F#5'], ['D#5'], ['G#5'], ['B5', 'F#5', 'D#5'], ['G#5'], ['B5', 'F#5'], ['D#5'], ['G#5']]),
      sec('Chorus 3', [['G#5'], ['G#5'], ['F#5'], ['F#5', 'B5', 'B5', 'F#5'], ['G#5'], ['F#5'], ['F#5', 'B5'], ['G#5'], ['G#5'], ['F#5'], ['F#5', 'B5']]),
      sec('Outro', [['G#5'], ['B5'], ['F#5'], ['D#5'], ['C#5'], ['A5'], ['G#5'], ['F#5'], ['G#5'], ['G#5']])
    ]
  },
  'atlas-rise': {
    bpm: 96,
    sections: [
      sec('Intro', [['A5', 'D5', 'A5', 'C5', 'A5'], ['E5', 'A5', 'E5'], ['A5', 'D5', 'A5', 'C5', 'A5'], ['E5', 'A5', 'E5']]),
      sec('Pre-Verse', [['E5']], { repeat: 4 }),
      sec('Verse 1', [['E5']], { repeat: 16 }),
      sec('Pre-Chorus 1', [['E5'], ['E5'], ['E5'], ['E5'], ['C5'], ['E5'], ['C5'], ['E5']]),
      sec('Chorus 1', [['E5', 'D5'], ['D5', 'E5'], ['E5'], ['D#5', 'E5'], ['E5', 'D5'], ['D5', 'E5'], ['B5', 'E5'], ['D#5', 'E5', 'A5']]),
      sec('Pre-Verse 2', [['E5']], { repeat: 4 }),
      sec('Solo 1', [['E5'], ['D5'], ['D5'], ['E5'], ['E5'], ['D5'], ['D#5'], ['E5']]),
      sec('Verse 2', [['E5']], { repeat: 16 }),
      sec('Pre-Chorus 2', [['E5'], ['E5'], ['E5'], ['E5'], ['C5'], ['E5'], ['C5'], ['E5']]),
      sec('Chorus 2', [['E5', 'D5'], ['D5', 'E5'], ['E5'], ['D#5', 'E5'], ['E5', 'D5'], ['D5', 'E5'], ['B5', 'E5'], ['D#5', 'E5', 'A5']]),
      sec('Pre-Solo', [['E5']], { repeat: 4 }),
      sec('Solo 2', [['G5', 'C5', 'D5', 'A5'], ['E5', 'G5', 'E5', 'G5'], ['E5', 'G5', 'E5', 'G5'], ['C5', 'E5', 'G5', 'C5'], ['F#5', 'C5', 'F#5', 'C5'], ['F#5', 'C5', 'F#5', 'C5'], ['A5', 'D#5', 'A5', 'B5'], ['E5', 'B5', 'E5', 'G5'], ['D5', 'B5', 'C5', 'D5'], ['B5', 'C5', 'G5', 'F#5'], ['C5', 'D5', 'G5', 'A5'], ['D5', 'E5', 'D#5', 'E5']]),
      sec('Verse 3', [['E5']], { repeat: 16 }),
      sec('Pre-Chorus 3', [['E5'], ['E5'], ['E5'], ['E5'], ['C5'], ['E5'], ['C5'], ['E5']]),
      sec('Chorus 3', [['E5', 'D5'], ['D5', 'E5'], ['E5'], ['D#5', 'E5'], ['E5', 'D5'], ['D5', 'E5'], ['B5', 'E5'], ['D#5', 'E5', 'A5']]),
      sec('Outro', [['D5'], ['E5'], ['B5', 'C5'], ['D#5'], ['E5', 'D#5', 'E5'], ['G5', 'E5', 'G5', 'E5'], ['A5', 'E5', 'A5', 'E5'], ['G5', 'E5']])
    ]
  },
  'hardwired': {
    bpm: 94,
    sections: [
      sec('Intro', [['E5']], { repeat: 8 }),
      sec('Verse 1', [['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['A5']]),
      sec('Chorus 1', [['A5', 'Bb5'], ['A5', 'Bb5'], ['A5', 'C5']]),
      sec('Instrumental', [['E5', 'A5', 'E5'], ['E5', 'A5', 'E5'], ['E5', 'A5', 'E5'], ['E5', 'A5', 'E5']]),
      sec('Verse 2', [['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['A5']]),
      sec('Chorus 2', [['A5', 'Bb5'], ['A5', 'Bb5'], ['A5', 'E5']]),
      sec('Instrumental 2', [['E5', 'A5', 'E5', 'Bb5'], ['E5', 'A5', 'E5', 'Bb5'], ['E5', 'G5', 'E5', 'A5', 'E5'], ['E5', 'A5', 'E5', 'Bb5'], ['E5', 'G5', 'E5', 'A5', 'E5'], ['E5', 'A5', 'E5'], ['E5', 'A5', 'E5'], ['E5', 'A5', 'E5']]),
      sec('Verse 3', [['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5', 'C5'], ['E5'], ['E5', 'A5', 'G5', 'E5', 'A5', 'Bb5']]),
      sec('Chorus 3', [['A5', 'Bb5'], ['A5', 'Bb5'], ['A5', 'C5'], ['A5', 'Bb5'], ['A5', 'Bb5'], ['A5', 'C5']]),
      sec('Tag', [['E5', 'Bb5', 'E5'], ['E5'], ['E5'], ['E5', 'Bb5', 'E5'], ['E5'], ['E5']]),
      sec('Outro', [['A5', 'E5']], { repeat: 16 })
    ]
  },
  'the-four-horsemen': {
    bpm: 102,
    sections: [
      sec('Intro', [['C5', 'G5', 'D5', 'C5'], ['E5'], ['E5'], ['E5']], { repeat: 2 }),
      sec('Verse 1', [...r(6, ['E5']), ['C5', 'G5', 'D5', 'C5'], ['E5']]),
      sec('Chorus 1', [['E5'], ['E5'], ['A5'], ['A5'], ['C5'], ['C5', 'B5'], ['E5'], ['E5'], ['D5'], ['D5', 'C5'], ['B5'], ['C5', 'B5', 'G5']]),
      sec('Bridge 1', [['E5'], ['Em'], ['E5'], ['E5'], ['E5'], ['Em'], ['C5', 'G5', 'D5', 'C5'], ['E5'], ['Em'], ['E5'], ['E5'], ['E5']]),
      sec('Verse 2', [...r(6, ['E5']), ['C5', 'G5', 'D5', 'C5'], ['E5']]),
      sec('Chorus 2', [['E5'], ['E5'], ['A5'], ['A5'], ['C5'], ['C5', 'B5'], ['E5'], ['E5'], ['D5'], ['D5', 'C5'], ['B5'], ['C5', 'B5', 'G5']]),
      sec('Bridge 2', [['E5'], ['Em'], ['E5'], ['E5'], ['E5'], ['Em'], ['C5', 'G5', 'D5', 'C5'], ['E5'], ['Em'], ['E5'], ['E5'], ['E5']]),
      sec('Breakdown', [['E5', 'E5', 'E5', 'E5'], ['E5', 'E5', 'E5', 'E5'], ['E5', 'E5', 'E5', 'E5'], ['E5', 'E5', 'E5', 'E5']], { repeat: 4 }),
      sec('Verse 3', [...r(6, ['E5']), ['C5', 'G5', 'D5', 'C5'], ['E5']]),
      sec('Bridge 3', [['E5'], ['Em'], ['E5'], ['E5'], ['E5'], ['Em'], ['C5', 'G5', 'D5', 'C5'], ['E5'], ['Em'], ['E5'], ['E5'], ['E5']]),
      sec('Solo', [['E5', 'D5', 'C5', 'B5']], { repeat: 16 }),
      sec('Outro', [['E5', 'D5', 'C5', 'B5']], { repeat: 16 })
    ]
  },
  'king-nothing': {
    bpm: 112,
    sections: [
      sec('Intro', r(4, ['Eb5', 'Db5'], ['Eb5', 'D5'])),
      sec('Riff', [['Eb5', 'D5'], ['Eb5', 'Db5'], ['Eb5', 'D5'], ['Eb5', 'Db5']], { repeat: 2 }),
      sec('Verse 1', [['Eb5', 'Eb5', 'Ab5', 'Eb5'], ['Eb5', 'Eb5', 'Ab5', 'Eb5'], ['Eb5', 'Eb5', 'Ab5', 'Eb5'], ['Eb5', 'Eb5', 'Ab5', 'Eb5']]),
      sec('Pre-Chorus 1', [['Ab5'], ['Ab5'], ['Ab5', 'Bb5'], ['B5']]),
      sec('Chorus 1', [['Eb5'], ['Eb5', 'Ab5'], ['Eb5', 'Ab5'], ['E5'], ['Eb5'], ['Eb5', 'Ab5'], ['Eb5', 'Ab5'], ['E5']]),
      sec('Verse 2', [['Eb5', 'Eb5', 'Ab5', 'Eb5'], ['Eb5', 'Eb5', 'Ab5', 'Eb5'], ['Eb5', 'Eb5', 'Ab5', 'Eb5'], ['Eb5', 'Eb5', 'Ab5', 'Eb5']]),
      sec('Pre-Chorus 2', [['Ab5'], ['Ab5'], ['Ab5', 'Bb5'], ['B5']]),
      sec('Chorus 2', [['Eb5'], ['Eb5', 'Ab5'], ['Eb5', 'Ab5'], ['E5'], ['Eb5'], ['Eb5', 'Ab5'], ['Eb5', 'Ab5'], ['E5']]),
      sec('Solo', [['Eb5'], ['Bb5'], ['Ab5'], ['Eb5']], { repeat: 4 }),
      sec('Bridge', [['Eb5', 'Db5'], ['Eb5', 'D5'], ['Eb5'], ['Eb5', 'E5']], { repeat: 2 }),
      sec('Chorus 3', [['Eb5'], ['Eb5', 'Ab5'], ['Eb5', 'Ab5'], ['E5'], ['Eb5'], ['Eb5', 'Ab5'], ['Eb5', 'Ab5'], ['E5']]),
      sec('Outro', [['Eb5'], ['Eb5', 'E5']], { repeat: 8 })
    ]
  },
  'st-anger': {
    bpm: 92,
    sections: [
      sec('Intro', [['C5', 'Bb5'], ['C5', 'Bb5'], ['C5', 'Bb5'], ['C5', 'Bb5']], { repeat: 6 }),
      sec('Verse 1', [['C5'], ['C5'], ['Bb5'], ['Ab5', 'G5']], { repeat: 4 }),
      sec('Chorus 1', [['C5'], ['C5'], ['Bb5'], ['Ab5', 'G5']], { repeat: 2 }),
      sec('Chorus End', [['C5'], ['C5'], ['Bb5'], ['Ab5', 'G5'], ['C5'], ['C5'], ['Bb5'], ['Ab5', 'G5']]),
      sec('Chorus 2', [['C5'], ['C5'], ['Bb5'], ['Ab5', 'G5']], { repeat: 2 }),
      sec('Chorus End 2', [['C5'], ['C5'], ['Ab5'], ['Ab5']]),
      sec('Intro Riff', [['C5', 'Bb5'], ['C5', 'Bb5'], ['C5', 'Bb5'], ['C5', 'Bb5']], { repeat: 4 }),
      sec('Verse 2', [['C5'], ['C5'], ['Bb5'], ['Ab5', 'G5']], { repeat: 4 }),
      sec('Chorus 3', [['C5'], ['C5'], ['Bb5'], ['Ab5', 'G5']], { repeat: 2 }),
      sec('Intro Riff 2', [['C5', 'Bb5'], ['C5', 'Bb5']], { repeat: 8 }),
      sec('Verse 3', [['C5'], ['C5'], ['Bb5'], ['Ab5', 'G5']], { repeat: 4 }),
      sec('Chorus 4', [['C5'], ['C5'], ['Bb5'], ['Ab5', 'G5']], { repeat: 2 }),
      sec('Outro', [['C5']], { repeat: 16 })
    ]
  },
  'fuel': {
    bpm: 104,
    sections: [
      sec('Intro', [...r(8, ['Eb5']), ['Eb5', 'Gb5'], ['Gb5', 'Ab5'], ['Eb5', 'Gb5'], ['Gb5', 'Ab5'], ['Eb5', 'Gb5'], ['Gb5', 'Ab5']]),
      sec('Verse 1', [['Eb5', 'Gb5', 'Eb5'], ['Eb5', 'Bb5'], ['A5', 'Ab5'], ['Eb5']], { repeat: 3 }),
      sec('Verse 2', [['Eb5', 'Gb5'], ['Eb5', 'Bb5'], ['A5', 'Ab5'], ['Eb5']], { repeat: 3 }),
      sec('Chorus 1', [['Eb5'], ['Ab5'], ['Gb5'], ['Ab5', 'Eb5'], ['Eb5'], ['Ab5'], ['Gb5'], ['Ab5', 'Eb5'], ['Eb5'], ['Ab5'], ['Gb5'], ['Ab5', 'Eb5'], ['Eb5'], ['Ab5'], ['Gb5'], ['Ab5', 'Eb5'], ['B5'], ['Db5'], ['Eb5']]),
      sec('Verse 3', [['Eb5', 'Gb5', 'Eb5'], ['Eb5', 'Bb5'], ['A5', 'Ab5'], ['Eb5']]),
      sec('Interlude', [['Eb5', 'Gb5'], ['Eb5', 'Gb5'], ['Gb5', 'Ab5'], ['Gb5', 'Ab5'], ['Eb5', 'Gb5'], ['Eb5', 'Gb5'], ['Gb5', 'Ab5'], ['Gb5', 'Ab5']]),
      sec('Coda', [['Eb5'], ['Eb5', 'Bb5'], ['Gb5'], ['Ab5'], ['Eb5'], ['Eb5'], ['Eb5', 'Bb5'], ['Gb5'], ['Ab5'], ['Eb5'], ['Eb5', 'Gb5'], ['Eb5', 'Bb5'], ['Eb5'], ['Eb5']]),
      sec('Solo', [['Eb5'], ['Eb5', 'Gb5'], ['Eb5', 'Bb5'], ['Ab5', 'Eb5']], { repeat: 3 }),
      sec('Outro', [['Eb5'], ['Ab5'], ['Gb5'], ['Ab5', 'Eb5']], { repeat: 5 })
    ]
  },
  'moth-into-flame': {
    bpm: 90,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['E5', 'A5'], ['E5']], { repeat: 2 }),
      sec('Intro 2', [['E5', 'A5'], ['A5'], ['A5'], ['E5']]),
      sec('Verse 1', [['E5'], ['E5'], ['E5'], ['F5', 'E5']], { repeat: 2 }),
      sec('Pre-Verse', [['A5'], ['E5'], ['E5'], ['A5']]),
      sec('Chorus 1', [['A5'], ['A5', 'G5'], ['E5'], ['E5', 'A5'], ['A5'], ['A5', 'G5'], ['E5'], ['E5']]),
      sec('Instrumental', [['E5'], ['E5'], ['E5', 'A5'], ['E5']]),
      sec('Verse 2', [['E5'], ['E5'], ['E5'], ['F5', 'E5']], { repeat: 2 }),
      sec('Chorus 2', [['A5'], ['A5', 'G5'], ['E5'], ['E5', 'A5'], ['A5'], ['A5', 'G5'], ['E5'], ['E5']]),
      sec('Bridge', [['E5'], ['G5'], ['A5'], ['E5'], ['G5'], ['A5'], ['E5'], ['G5']]),
      sec('Solo', [['E5', 'G5', 'A5', 'E5']], { repeat: 8 }),
      sec('Outro', [['E5'], ['E5'], ['E5', 'F5'], ['E5']], { repeat: 2 })
    ]
  },
  'blackened': {
    bpm: 92,
    sections: [
      sec('Intro', [['E5', 'F5', 'E5', 'F5', 'E5', 'B5']], { repeat: 8 }),
      sec('Main Riff', [['E5', 'F5', 'E5', 'F5', 'E5', 'B5'], ['E5', 'F5', 'E5', 'F5'], ['E5', 'F5', 'F#5', 'F5'], ['E5', 'F5', 'E5', 'F5', 'E5', 'B5'], ['E5', 'F5', 'E5', 'F5'], ['E5', 'F5', 'F#5', 'F5']], { repeat: 2 }),
      sec('Verse 1', [...r(7, ['E5']), ['G5', 'F#5'], ...r(3, ['E5']), ['G5', 'F#5']]),
      sec('Pre-Chorus', [['E5'], ['E5', 'F5'], ['E5'], ['E5', 'F5']]),
      sec('Chorus 1', [['E5'], ['E5'], ['E5'], ['D5'], ['C5'], ['F#5'], ['F5'], ['E5']]),
      sec('Interlude', [['E5', 'F5'], ['F#5']], { repeat: 4 }),
      sec('Solo 1', [['E5'], ['D5', 'C5', 'B5']], { repeat: 4 }),
      sec('Solo 2', [['E5'], ['D5', 'C5', 'B5']], { repeat: 4 }),
      sec('Main Riff 2', [['E5', 'F5', 'E5', 'F5', 'E5', 'B5']], { repeat: 8 }),
      sec('Verse 2', [...r(7, ['E5']), ['G5', 'F#5'], ...r(3, ['E5']), ['G5', 'F#5']]),
      sec('Chorus 2', [['E5'], ['E5'], ['E5'], ['D5'], ['C5'], ['F#5'], ['F5'], ['E5']], { repeat: 2 }),
      sec('Outro', [['G5', 'F#5', 'G5', 'F#5', 'F5', 'E5']], { repeat: 8 })
    ]
  },
  'the-unforgiven-iii': {
    bpm: 122,
    sections: [
      sec('Intro', [...r(4, ['Em']), ['Em'], ['G'], ['D'], ['C', 'B'], ['Em'], ['G'], ['D'], ['C', 'B']]),
      sec('Riff A', [['E5']], { repeat: 8 }),
      sec('Riff A 2', [['Em', 'Em'], ['C', 'B'], ['Em', 'Em'], ['C', 'B']]),
      sec('Verse 1', [['E5', 'E5'], ['D5', 'B5']], { repeat: 4 }),
      sec('Lift 1', [['E5'], ['C5'], ['D5'], ['G5'], ['E5'], ['E5'], ['C5'], ['D5'], ['G5'], ['E5']]),
      sec('Chorus 1', [['Em'], ['C'], ['B'], ['Em']], { repeat: 4 }),
      sec('Verse 2', [['E5', 'E5'], ['D5', 'B5']], { repeat: 4 }),
      sec('Lift 2', [['E5'], ['C5'], ['D5'], ['G5'], ['E5'], ['E5'], ['C5'], ['D5'], ['G5'], ['E5']]),
      sec('Chorus 2', [['Em'], ['C'], ['B'], ['Em']], { repeat: 4 }),
      sec('Solo', [['Em'], ['C'], ['G'], ['D']], { repeat: 8 }),
      sec('Outro', [['Em'], ['C'], ['G'], ['D']], { repeat: 8 })
    ]
  },
  'sad-but-true': {
    bpm: 86,
    sections: [
      sec('Intro', [['G5'], ['Ab5'], ['G5'], ['Ab5'], ['G5'], ['Ab5'], ['Eb5'], ['D5']]),
      sec('Verse 1', [['D5', 'C5'], ['D5', 'Ab5', 'D5'], ['D5', 'C5'], ['D5', 'Ab5', 'D5']], { repeat: 4 }),
      sec('Chorus 1', [['Eb5', 'C5', 'Eb5', 'D5'], ['Eb5', 'C5', 'G5'], ['Ab5', 'F5', 'G5', 'F5'], ['Bb5', 'Eb5'], ['Eb5', 'C5', 'Eb5', 'D5'], ['Eb5', 'C5', 'G5'], ['Ab5', 'F5', 'G5', 'F5'], ['D5']], { repeat: 2 }),
      sec('Bridge', [['Eb5', 'C5', 'Eb5', 'D5'], ['Eb5', 'C5', 'G5'], ['Ab5', 'F5', 'G5', 'F5'], ['Bb5', 'Eb5']]),
      sec('Interlude', [['G5'], ['Ab5']], { repeat: 4 }),
      sec('Solo', [['D5'], ['G5', 'Ab5', 'F5', 'Ab5'], ['G5', 'Ab5', 'F5', 'Ab5'], ['D5']], { repeat: 2 }),
      sec('Verse 2', [['D5', 'C5'], ['D5', 'Ab5', 'D5'], ['D5', 'C5'], ['D5', 'Ab5', 'D5']], { repeat: 4 }),
      sec('Chorus 2', [['Eb5', 'C5', 'Eb5', 'D5'], ['Eb5', 'C5', 'G5'], ['Ab5', 'F5', 'G5', 'F5'], ['Bb5', 'Eb5'], ['Eb5', 'C5', 'Eb5', 'D5'], ['Eb5', 'C5', 'G5'], ['Ab5', 'F5', 'G5', 'F5'], ['D5']], { repeat: 2 }),
      sec('Outro', [['D5']], { repeat: 16 })
    ]
  },
  'holier-than-thou': {
    bpm: 92,
    sections: [
      sec('Intro', [['E5']], { repeat: 8 }),
      sec('Riff A', [['E5', 'E5', 'E5', 'G5', 'A5', 'E5']], { repeat: 8 }),
      sec('Verse 1', [['E5'], ['E5'], ['G5'], ['E5'], ['Bb5'], ['E5'], ['E5'], ['G5']]),
      sec('Chorus 1', [['E5'], ['E5'], ['E5', 'G5'], ['E5'], ['E5'], ['E5'], ['E5', 'G5'], ['E5']]),
      sec('Bridge', [['E5', 'F5'], ['F#5', 'G5'], ['G#5', 'E5'], ['E5', 'F5'], ['E5', 'F5'], ['F#5', 'G5'], ['G#5', 'E5'], ['E5', 'F5']]),
      sec('Solo', [['E5', 'F5'], ['F#5', 'G5'], ['G#5', 'E5'], ['E5', 'F5'], ['E5', 'F5'], ['F#5', 'G5'], ['G#5', 'E5'], ['E5', 'F5']]),
      sec('Verse 2', [['E5'], ['E5'], ['G5'], ['E5'], ['Bb5'], ['E5'], ['E5'], ['G5']]),
      sec('Chorus 2', [['E5'], ['E5'], ['E5', 'G5'], ['E5'], ['E5'], ['E5'], ['E5', 'G5'], ['E5']]),
      sec('Chorus 3', [['E5'], ['E5'], ['E5', 'G5'], ['E5'], ['E5'], ['E5'], ['E5', 'G5'], ['E5']]),
      sec('Outro', [['E5']], { repeat: 8 })
    ]
  },
  'the-unforgiven': {
    bpm: 70,
    sections: [
      sec('Intro', [...r(4, ['Am']), ['Am'], ['C'], ['G'], ['Em'], ['Am'], ['C'], ['G'], ['E']]),
      sec('Verse 1', r(4, ['Am'], ['Em'], ['D'], ['Am'])),
      sec('Pre-Chorus 1', [['C'], ['G'], ['D'], ['Am'], ['C'], ['G'], ['E'], ['E']]),
      sec('Chorus 1', [['Am'], ['C'], ['G'], ['Em'], ['Am'], ['C'], ['G'], ['E'], ['Am'], ['C'], ['G'], ['Em'], ['Am'], ['C'], ['G'], ['E']]),
      sec('Interlude', r(2, ['Am'], ['C'], ['G'], ['Em'])),
      sec('Solo', r(4, ['Am'], ['C'], ['G'], ['Em'])),
      sec('Verse 2', r(4, ['Am'], ['Em'], ['D'], ['Am'])),
      sec('Pre-Chorus 2', [['C'], ['G'], ['D'], ['Am'], ['C'], ['G'], ['E'], ['E']]),
      sec('Chorus 2', [['Am'], ['C'], ['G'], ['Em'], ['Am'], ['C'], ['G'], ['E'], ['Am'], ['C'], ['G'], ['Em'], ['Am'], ['C'], ['G'], ['E']]),
      sec('Coda', r(2, ['Am'], ['C'], ['G'], ['Em'])),
      sec('Outro', [['Am', 'C'], ['G', 'E']], { repeat: 4 })
    ]
  },
  'creeping-death': {
    bpm: 92,
    sections: [
      sec('Intro', [...r(2, ['E5', 'E5', 'D5']), ['E5'], ['G5', 'G5', 'G5', 'G5'], ['E5', 'B5', 'C#5', 'F#5']], { repeat: 2 }),
      sec('Verse 1', [['E5', 'C5'], ['E5', 'C5'], ['G5', 'F#5'], ['G5', 'F#5'], ['E5', 'C5'], ['E5', 'C5'], ['G5', 'F#5'], ['A5', 'G5', 'F#5']], { repeat: 2 }),
      sec('Riff', [['G5', 'F#5', 'G5', 'F#5']], { repeat: 8 }),
      sec('Chorus 1', [['E5', 'C5', 'D5', 'F5'], ['E5', 'C5', 'D5', 'F5', 'G5'], ['E5', 'C5', 'D5', 'F5'], ['E5', 'C5', 'D5'], ['B5', 'C#5', 'F#5', 'E5']], { repeat: 2 }),
      sec('Solo', [['E5', 'A5', 'C5'], ['E5', 'A5', 'C5'], ['E5'], ['A5', 'C5'], ['E5', 'A5'], ['C5', 'G5'], ['G5'], ['G5'], ['E5', 'C5', 'D5'], ['F5', 'E5', 'C5', 'D5'], ['F5', 'G5', 'E5'], ['C5', 'D5', 'F5'], ['E5', 'C5', 'D5'], ['B5', 'C#5', 'F#5', 'E5']]),
      sec('Bridge', [['E5', 'F5', 'D5', 'E5', 'G5', 'F5']], { repeat: 8 }),
      sec('Verse 2', [['E5', 'C5'], ['E5', 'C5'], ['G5', 'F#5'], ['G5', 'F#5'], ['E5', 'C5'], ['E5', 'C5'], ['G5', 'F#5'], ['A5', 'G5', 'F#5']], { repeat: 2 }),
      sec('Riff 2', [['G5', 'F#5', 'G5', 'F#5']], { repeat: 8 }),
      sec('Chorus 2', [['E5', 'C5', 'D5', 'F5'], ['E5', 'C5', 'D5', 'F5', 'G5'], ['E5', 'C5', 'D5', 'F5'], ['E5', 'C5', 'D5'], ['B5', 'C#5', 'F#5', 'E5']], { repeat: 2 }),
      sec('Bridge 2', [['E5', 'F5', 'D5', 'E5', 'G5', 'F5']], { repeat: 8 }),
      sec('Riff 3', [['G5', 'F#5', 'G5', 'F#5']], { repeat: 8 }),
      sec('Chorus 3', [['E5', 'C5', 'D5', 'F5'], ['E5', 'C5', 'D5', 'F5', 'G5'], ['E5', 'C5', 'D5', 'F5'], ['E5', 'C5', 'D5'], ['B5', 'C#5', 'F#5', 'E5']], { repeat: 2 }),
      sec('Outro', [['E5']], { repeat: 16 })
    ]
  },
  'fight-fire-with-fire': {
    bpm: 82,
    sections: [
      sec('Intro 1', [['G'], ['Am'], ['G', 'Bm'], ['C'], ['G', 'Am'], ['E'], ['D'], ['G'], ['G'], ['Am'], ['G', 'Bm'], ['C'], ['G', 'Am'], ['E'], ['D'], ['G']], { bpm: 82 }),
      sec('Intro 2', [['Em', 'G', 'F#5'], ['Em', 'G', 'F#5', 'F5']], { repeat: 4, bpm: 196 }),
      sec('Bridge 1', [['Em', 'G', 'F#5', 'G'], ['Em', 'G', 'F#5', 'G', 'F#5']], { repeat: 4, bpm: 196 }),
      sec('Verse 1', [['Em', 'G', 'F#5', 'G', 'F#5', 'Em', 'G', 'F#5'], ['Em', 'G', 'F#5', 'F5', 'Em']], { repeat: 16, bpm: 196 }),
      sec('Chorus 1', [['Em', 'G', 'Em', 'Bb5', 'B5', 'Bb5']], { repeat: 8, bpm: 196 }),
      sec('Solo', [['Em', 'Am', 'G', 'F#5'], ['Em', 'Am', 'G', 'F#5'], ['Em', 'F#5', 'Em', 'G']], { repeat: 4, bpm: 196 }),
      sec('Bridge 2', [['Em', 'G', 'F#5', 'G', 'F#5']], { repeat: 16, bpm: 196 }),
      sec('Verse 2', [['Em', 'G', 'F#5', 'G', 'F#5', 'Em', 'G', 'F#5'], ['Em', 'G', 'F#5', 'F5', 'Em']], { repeat: 16, bpm: 196 }),
      sec('Chorus 2', [['Em', 'G', 'Em', 'Bb5', 'B5', 'Bb5']], { repeat: 8, bpm: 196 }),
      sec('Outro', [['Em', 'G', 'Em', 'Bb5', 'B5', 'Bb5']], { repeat: 16, bpm: 196 })
    ]
  },
  'know-your-enemy-ratm': {
    bpm: 116,
    sections: [
      sec('Intro', [['F#5']], { repeat: 4 }),
      sec('Chorus Riff 1', [['F#5', 'A5', 'F#5'], ['F#5', 'C#5', 'B5', 'A5'], ['F#5', 'A5', 'F#5'], ['C#5', 'B5', 'A5', 'E5']], { repeat: 2 }),
      sec('Verse 1', [['F#5', 'F#5', 'F#5', 'A5'], ['F#5', 'F#5', 'C#5', 'B5']], { repeat: 8 }),
      sec('Chorus 1', [['F#5', 'A5', 'F#5'], ['F#5', 'C#5', 'B5', 'A5'], ['F#5', 'A5', 'F#5'], ['C#5', 'B5', 'A5', 'E5']], { repeat: 2 }),
      sec('Verse 2', [['F#5', 'F#5', 'F#5', 'A5'], ['F#5', 'F#5', 'C#5', 'B5']], { repeat: 8 }),
      sec('Breakdown', [['F#5'], ['F#5', 'C#5'], ['F#5'], ['F#5', 'C#5', 'B5', 'F#5']], { repeat: 4 }),
      sec('Instrumental', [['F#5', 'A5', 'F#5'], ['F#5', 'C#5', 'B5', 'A5'], ['F#5', 'A5', 'F#5'], ['C#5', 'B5', 'A5', 'E5']]),
      sec('Solo', [['F#5', 'A5', 'F#5'], ['F#5', 'C#5', 'B5', 'A5'], ['F#5', 'A5', 'F#5'], ['C#5', 'B5', 'A5', 'E5']], { repeat: 4 }),
      sec('Outro', [['F#5', 'F#5', 'F#5', 'A5'], ['F#5', 'F#5', 'C#5', 'B5']], { repeat: 8 }),
      sec('End', [['F#5']], { repeat: 8 })
    ]
  },
  'nutshell': {
    bpm: 68,
    sections: [
      sec('Intro', [['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5'], ['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5'], ['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5'], ['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5']]),
      sec('Verse 1', [['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5'], ['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5']], { repeat: 2 }),
      sec('Break 1', [['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5'], ['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5']]),
      sec('Verse 2', [['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5'], ['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5']], { repeat: 2 }),
      sec('Break 2', [['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5'], ['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5']]),
      sec('Solo', [['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5'], ['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5']], { repeat: 2 }),
      sec('Outro', [['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5'], ['Eb5', 'Gb5'], ['Db5', 'B5'], ['B5'], ['B5', 'Gb5', 'Eb5'], ['Eb5']])
    ]
  },
  'i-stay-away': {
    bpm: 78,
    sections: [
      sec('Intro', [['Db5', 'B5'], ['Gb5', 'Db5']], { repeat: 4 }),
      sec('Verse 1', [['Db5', 'B5', 'Gb5', 'Db5'], ['B5', 'Gb5'], ['Db5', 'B5', 'Gb5', 'Db5'], ['B5', 'Gb5']]),
      sec('Pre-Chorus 1', [['Db5', 'E5', 'Eb5', 'D5']], { repeat: 4 }),
      sec('Instrumental', [['Db5', 'B5', 'Gb5']], { repeat: 4 }),
      sec('Verse 2', [['Db5', 'B5', 'Gb5', 'Db5'], ['B5', 'Gb5'], ['Db5', 'B5', 'Gb5', 'Db5'], ['B5', 'Gb5']]),
      sec('Pre-Chorus 2', [['Db5', 'E5', 'Eb5', 'D5']], { repeat: 4 }),
      sec('Interlude', [['Db5'], ['Db5'], ['A5'], ['A5', 'B5', 'Db5']]),
      sec('Refrain 1', [['Db5'], ['Db5'], ['A5'], ['A5', 'B5', 'Db5']]),
      sec('Solo', [['Db5', 'B5', 'Gb5']], { repeat: 8 }),
      sec('Pre-Chorus 3', [['Db5', 'E5', 'Eb5', 'D5']], { repeat: 4 }),
      sec('Interlude 2', [['Db5'], ['Db5'], ['A5'], ['A5', 'B5', 'Db5']]),
      sec('Refrain 2', [['Db5'], ['Db5'], ['A5'], ['A5', 'B5', 'Db5']], { repeat: 2 }),
      sec('Outro', [['A5']], { repeat: 4 })
    ]
  },
  'them-bones': {
    bpm: 130,
    sections: [
      sec('Intro', [['C#5', 'D5', 'D#5', 'E5']], { repeat: 8 }),
      sec('Verse 1', [['C#5', 'D5', 'D#5', 'E5']], { repeat: 12 }),
      sec('Chorus 1', [['A5'], ['G#5'], ['B5'], ['Bb5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5']]),
      sec('Verse 2', [['C#5', 'D5', 'D#5', 'E5']], { repeat: 12 }),
      sec('Chorus 2', [['A5'], ['G#5'], ['B5'], ['Bb5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5']]),
      sec('Solo', [['C#5', 'D5', 'D#5', 'E5']], { repeat: 12 }),
      sec('Solo Chorus', [['A5'], ['G#5'], ['B5'], ['Bb5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5']]),
      sec('Verse 3', [['C#5', 'D5', 'D#5', 'E5']], { repeat: 12 }),
      sec('Chorus 3', [['A5'], ['G#5'], ['B5'], ['Bb5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5'], ['C#5', 'D5', 'D#5', 'E5']], { repeat: 2 }),
      sec('Outro', [['C#5', 'D5', 'D#5', 'E5']], { repeat: 8 })
    ]
  },
  'no-excuses': {
    bpm: 117,
    sections: [
      sec('Intro', [['Ab5', 'Bb5'], ['Bb5', 'Ab5']], { repeat: 4 }),
      sec('Verse 1', [['Ab5', 'Bb5', 'Ab5']], { repeat: 16 }),
      sec('Chorus 1', [['Gb5', 'Ab5'], ['Bb5', 'Ab5'], ['Gb5', 'Ab5'], ['Eb5', 'Ab5']]),
      sec('Interlude 1', [['Ab5', 'Bb5'], ['Bb5', 'Ab5']], { repeat: 4 }),
      sec('Verse 2', [['Ab5', 'Bb5', 'Ab5']], { repeat: 16 }),
      sec('Chorus 2', [['Gb5', 'Ab5'], ['Bb5', 'Ab5'], ['Gb5', 'Ab5'], ['Eb5', 'Ab5']]),
      sec('Interlude 2', [['Ab5', 'Bb5'], ['Bb5', 'Ab5']], { repeat: 4 }),
      sec('Solo', [['Gb5', 'Ab5'], ['Ab5'], ['Bb5'], ['Bb5', 'Ab5'], ['Gb5', 'Ab5'], ['Ab5'], ['Eb5'], ['Eb5', 'Ab5']]),
      sec('Verse 3', [['Ab5', 'Bb5', 'Ab5']], { repeat: 16 }),
      sec('Chorus 3', [['Gb5', 'Ab5'], ['Bb5', 'Ab5'], ['Gb5', 'Ab5'], ['Eb5', 'Ab5']]),
      sec('Outro', [['Ab5', 'Bb5'], ['Bb5', 'Ab5']], { repeat: 8 }),
      sec('Outro End', [['Ab5', 'Bb5']])
    ]
  },
  'got-me-wrong': {
    bpm: 83,
    sections: [
      sec('Intro', [['Ab5', 'Ab5', 'Eb5', 'F5']], { repeat: 4 }),
      sec('Verse 1', [['Ab5', 'Ab5', 'Eb5', 'F5']], { repeat: 12 }),
      sec('Chorus 1', [['Db5', 'E5'], ['C5', 'Ab5'], ['Ab5', 'Ab5', 'Eb5', 'F5'], ['Ab5', 'Ab5', 'Eb5', 'F5'], ['Db5', 'E5'], ['C5', 'Ab5'], ['Ab5', 'Ab5', 'Eb5', 'F5'], ['Ab5', 'Ab5', 'Eb5', 'F5']]),
      sec('Instrumental 1', [['Ab5', 'Ab5', 'Eb5', 'F5']], { repeat: 4 }),
      sec('Verse 2', [['Ab5', 'Ab5', 'Eb5', 'F5']], { repeat: 12 }),
      sec('Chorus 2', [['Db5', 'E5'], ['C5', 'Ab5'], ['Ab5', 'Ab5', 'Eb5', 'F5'], ['Ab5', 'Ab5', 'Eb5', 'F5'], ['Db5', 'E5'], ['C5', 'Ab5'], ['Ab5', 'Ab5', 'Eb5', 'F5'], ['Ab5', 'Ab5', 'Eb5', 'F5']]),
      sec('Bridge', [['Eb5', 'F5'], ['Ab5']], { repeat: 4 }),
      sec('Instrumental 2', [['Ab5', 'Ab5', 'Eb5', 'F5']], { repeat: 4 }),
      sec('Verse 3', [['Ab5', 'Ab5', 'Eb5', 'F5']], { repeat: 12 }),
      sec('Chorus 3', [['Db5', 'E5'], ['C5', 'Ab5'], ['Ab5', 'Ab5', 'Eb5', 'F5'], ['Ab5', 'Ab5', 'Eb5', 'F5'], ['Db5', 'E5'], ['C5', 'Ab5'], ['Ab5', 'Ab5', 'Eb5', 'F5'], ['Ab5', 'Ab5', 'Eb5', 'F5']]),
      sec('Outro', [['Ab5', 'Ab5', 'Eb5', 'F5']], { repeat: 4 }),
      sec('Outro End', [['Ab5']], { repeat: 4 })
    ]
  },
  'hunger-strike': {
    bpm: 139,
    sections: [
      sec('Intro', [['G5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['G5'], ['A5']], { repeat: 8 }),
      sec('Pre-Chorus', [['G5', 'A5'], ['G5', 'C5']], { repeat: 4 }),
      sec('Chorus 1', [['G5', 'A5'], ['G5', 'C5']], { repeat: 4 }),
      sec('Verse 2', [['G5'], ['A5']], { repeat: 8 }),
      sec('Pre-Chorus 2', [['G5', 'A5'], ['G5', 'C5']], { repeat: 4 }),
      sec('Chorus 2', [['G5', 'A5'], ['G5', 'C5']], { repeat: 4 }),
      sec('Bridge 1', [['D5', 'E5'], ['D5', 'E5']], { repeat: 4 }),
      sec('Chorus 3', [['G5', 'A5'], ['G5', 'C5']], { repeat: 4 }),
      sec('Bridge 2', [['D5', 'E5'], ['D5', 'E5']], { repeat: 4 }),
      sec('Chorus 4', [['G5', 'A5'], ['G5', 'C5']], { repeat: 4 }),
      sec('Outro', [['D5', 'E5'], ['D5', 'E5']], { repeat: 4 })
    ]
  },
  'better-man': {
    bpm: 125,
    sections: [
      sec('Intro', [['D', 'E'], ['D', 'E']], { repeat: 2 }),
      sec('Verse 1', [['D'], ['E'], ['D'], ['E'], ['F'], ['G'], ['F'], ['G'], ['D'], ['E'], ['D'], ['E'], ['F'], ['G'], ['F'], ['G']]),
      sec('Chorus 1', [['D', 'A'], ['G', 'D'], ['A', 'G'], ['D'], ['D', 'A'], ['G', 'D'], ['A', 'G'], ['D'], ['D', 'A'], ['G', 'D'], ['A', 'G'], ['D']]),
      sec('Instrumental', [['D'], ['E'], ['D'], ['E'], ['D'], ['E'], ['D'], ['E']]),
      sec('Verse 2', [['D'], ['E'], ['D'], ['E'], ['F'], ['G'], ['F'], ['G'], ['D'], ['E'], ['D'], ['E'], ['F'], ['G'], ['F'], ['G']]),
      sec('Chorus 2', [['D', 'A'], ['G', 'D'], ['A', 'G'], ['D'], ['D', 'A'], ['G', 'D'], ['A', 'G'], ['D'], ['D', 'A'], ['G', 'D'], ['A', 'G'], ['D'], ['D', 'A'], ['G', 'D'], ['A', 'G'], ['D']]),
      sec('Outro', [['D', 'A'], ['G'], ['D', 'A'], ['G']], { repeat: 20 }),
      sec('Ending', [['D']])
    ]
  },
  'yellow-ledbetter': {
    bpm: 70,
    sections: [
      sec('Intro', [['E'], ['B'], ['A'], ['E']], { repeat: 2 }),
      sec('Verse 1', [['E'], ['B'], ['A'], ['E']], { repeat: 4 }),
      sec('Verse 2', [['E'], ['B'], ['A'], ['E']], { repeat: 4 }),
      sec('Chorus 1', [['E', 'B'], ['A', 'E']], { repeat: 4 }),
      sec('Bridge 1', [['E'], ['B'], ['A'], ['E']], { repeat: 2 }),
      sec('Bridge 2', [['B'], ['E'], ['B'], ['A']], { repeat: 2 }),
      sec('Solo', [['E'], ['B'], ['A'], ['E']], { repeat: 4 }),
      sec('Chorus 2', [['E', 'B'], ['A', 'E']], { repeat: 4 }),
      sec('Tag', [['E', 'B'], ['A', 'E']], { repeat: 4 })
    ]
  },
  'just-breathe': {
    bpm: 100,
    sections: [
      sec('Intro', [['C'], ['G'], ['C'], ['G']]),
      sec('Verse 1', [['C'], ['G'], ['C'], ['G'], ['C'], ['G'], ['C'], ['G']]),
      sec('Hook 1', [['Am'], ['Am'], ['F'], ['F']]),
      sec('Interlude', [['C'], ['G']]),
      sec('Verse 2', [['C'], ['G'], ['C'], ['G'], ['C'], ['G']]),
      sec('Hook 2', [['Am'], ['Am'], ['F'], ['F']]),
      sec('Bridge 1', [['G'], ['Dm'], ['G'], ['Dm'], ['G'], ['Dm'], ['G'], ['Dm'], ['F'], ['Am'], ['Dm'], ['C'], ['G'], ['Dm'], ['G'], ['G']]),
      sec('Verse 3', [['C'], ['G'], ['C'], ['G'], ['Am'], ['F'], ['Am'], ['F']]),
      sec('Bridge 2', [['G'], ['Dm'], ['G'], ['Dm'], ['G'], ['Dm'], ['G'], ['Dm'], ['F'], ['Am'], ['Dm'], ['C'], ['G'], ['Dm'], ['G'], ['G']]),
      sec('Interlude 2', [['C'], ['G'], ['C'], ['G']]),
      sec('Outro', [['Am'], ['F'], ['Am'], ['F'], ['Am'], ['F'], ['Am'], ['F']])
    ]
  },
  'corduroy': {
    bpm: 110,
    sections: [
      sec('Intro', [['Em'], ['Em'], ['A'], ['C']], { repeat: 4 }),
      sec('Verse 1', [['F', 'E'], ['G'], ['F', 'E'], ['G'], ['F', 'E'], ['G'], ['F', 'E'], ['G']]),
      sec('Chorus 1', [['C', 'G'], ['Am', 'G'], ['C', 'G'], ['Am', 'G'], ['C', 'G'], ['Am', 'G'], ['C', 'G'], ['Am', 'G']]),
      sec('Bridge', [['G'], ['C'], ['G'], ['C']]),
      sec('Solo Return', [['Em'], ['Em'], ['A'], ['C']]),
      sec('Verse 2', [['F', 'E'], ['G'], ['F', 'E'], ['G'], ['F', 'E'], ['G'], ['F', 'E'], ['G']]),
      sec('Chorus 2', [['C', 'G'], ['Am', 'G'], ['C', 'G'], ['Am', 'G'], ['C', 'G'], ['Am', 'G'], ['C', 'G'], ['Am', 'G']], { repeat: 2 }),
      sec('Bridge 2', [['G'], ['C']], { repeat: 7 }),
      sec('Chorus 3', [['C', 'G'], ['Am', 'G']], { repeat: 6 }),
      sec('Verse 3', [['F', 'E'], ['G'], ['F', 'E'], ['G'], ['F', 'E'], ['G'], ['F', 'E'], ['G']]),
      sec('Breakdown', [['Em'], ['Em'], ['A'], ['C'], ['Em'], ['Em'], ['A'], ['C']]),
      sec('Interlude', [['G'], ['C']], { repeat: 4 }),
      sec('Outro', [['Em'], ['Em'], ['A'], ['C']], { repeat: 8 })
    ]
  },
  'release': {
    bpm: 81,
    sections: [
      sec('Intro', [['D']], { repeat: 12 }),
      sec('Verse 1', [['D', 'Bm'], ['C']], { repeat: 8 }),
      sec('Chorus 1', [['D', 'Bm'], ['C']], { repeat: 4 }),
      sec('Verse 2', [['D', 'Bm'], ['C']], { repeat: 8 }),
      sec('Chorus 2', [['D', 'Bm'], ['C']], { repeat: 4 }),
      sec('Verse 3', [['D', 'Bm'], ['C']], { repeat: 8 }),
      sec('Chorus 3', [['D', 'Bm'], ['C']], { repeat: 6 }),
      sec('Outro', [['D', 'Bm'], ['C']], { repeat: 8 })
    ]
  },
  'superunknown': {
    bpm: 134,
    note: "Original uses an open tuning (D G D G B E). This chart is a 6-string version in standard tuning. Use the power chords below.",
    sections: [
      sec('Intro', [['G5', 'F5'], ['G5', 'F5']], { repeat: 12 }),
      sec('Pre-Chorus', [['C5', 'Bb5'], ['G5', 'F5']], { repeat: 8 }),
      sec('Chorus 1', [['G5', 'F5'], ['G5', 'F5'], ['G5', 'F5'], ['C5', 'Bb5'], ['C5', 'Bb5'], ['C5', 'Bb5', 'C5', 'D5'], ['G5', 'F5'], ['C5', 'Bb5']], { repeat: 2 }),
      sec('Verse 2', [['G5', 'F5']], { repeat: 20 }),
      sec('Chorus 2', [['G5', 'F5'], ['G5', 'F5'], ['G5', 'F5'], ['C5', 'Bb5'], ['C5', 'Bb5'], ['C5', 'Bb5', 'C5', 'D5'], ['G5', 'F5'], ['C5', 'Bb5'], ['C5', 'Bb5'], ['G5', 'F5'], ['C5', 'Bb5'], ['G5', 'F5']]),
      sec('Extended Chorus', [['G5', 'F5']], { repeat: 20 }),
      sec('Coda', [['C5', 'Bb5', 'C5', 'D5']], { repeat: 12 }),
      sec('Outro', [['G5', 'F5']], { repeat: 16 }),
      sec('Outro End', [['G5']], { repeat: 4 })
    ]
  },
  'outshined': {
    bpm: 94,
    sections: [
      sec('Intro', [['D5', 'D5', 'F5', 'G5', 'F5', 'D5', 'F5'], ['Ab5', 'G5', 'F5']], { repeat: 3 }),
      sec('Verse 1', [['D5', 'D5', 'F5', 'G5', 'F5', 'D5', 'F5'], ['Ab5', 'G5', 'F5']], { repeat: 8 }),
      sec('Pre-Chorus 1', [['D5', 'G5', 'D5'], ['E5', 'D5']], { repeat: 4 }),
      sec('Chorus 1', [['A5'], ['G5'], ['D5'], ['F5'], ['G5'], ['D5', 'G5'], ['F5'], ['D5'], ['F5', 'Ab5', 'G5', 'F5', 'D5', 'C5', 'D5']]),
      sec('Solo', [['D5', 'D5', 'F5', 'G5', 'F5', 'D5', 'F5'], ['Ab5', 'G5', 'F5']], { repeat: 2 }),
      sec('Verse 2', [['D5', 'D5', 'F5', 'G5', 'F5', 'D5', 'F5'], ['Ab5', 'G5', 'F5']], { repeat: 8 }),
      sec('Pre-Chorus 2', [['D5', 'G5', 'D5'], ['E5', 'D5']], { repeat: 4 }),
      sec('Chorus 2', [['A5'], ['G5'], ['D5'], ['F5'], ['G5'], ['D5', 'G5'], ['F5'], ['D5'], ['F5', 'Ab5', 'G5', 'F5', 'D5', 'C5', 'D5']]),
      sec('Bridge', [['D5'], ['C5']], { repeat: 6 }),
      sec('Pre-Chorus 3', [['D5', 'G5', 'D5'], ['E5', 'D5']], { repeat: 4 }),
      sec('Chorus 3', [['A5'], ['G5'], ['D5'], ['F5'], ['G5'], ['D5', 'G5'], ['F5'], ['D5'], ['F5', 'Ab5', 'G5', 'F5', 'D5', 'C5', 'D5']], { repeat: 2 }),
      sec('Outro', [['C5']], { repeat: 8 })
    ]
  },
  'plush': {
    bpm: 76,
    sections: [
      sec('Intro', [['G5', 'Bb5'], ['C5', 'G'], ['G5', 'Bb5'], ['C5', 'G']]),
      sec('Verse 1', [['G5', 'D'], ['F', 'C'], ['Eb5', 'Bb5'], ['G5', 'D'], ['G5', 'D'], ['F', 'C'], ['Eb5', 'Bb5'], ['G5', 'D']]),
      sec('Pre-Chorus 1', [['D5', 'G5'], ['Em', 'C'], ['D5', 'G5'], ['Em', 'C'], ['D5', 'G5'], ['Em', 'C'], ['D5', 'G5'], ['Em', 'C']]),
      sec('Chorus 1', [['Eb5', 'F5']], { repeat: 8 }),
      sec('Interlude', [['G5', 'Bb5'], ['C5', 'G'], ['G5', 'Bb5'], ['C5', 'G']]),
      sec('Verse 2', [['G5', 'D'], ['F', 'C'], ['Eb5', 'Bb5'], ['G5', 'D'], ['G5', 'D'], ['F', 'C'], ['Eb5', 'Bb5'], ['G5', 'D']]),
      sec('Pre-Chorus 2', [['D5', 'G5'], ['Em', 'C'], ['D5', 'G5'], ['Em', 'C'], ['D5', 'G5'], ['Em', 'C'], ['D5', 'G5'], ['Em', 'C']]),
      sec('Chorus 2', [['Eb5', 'F5']], { repeat: 8 }),
      sec('Chorus 3', [['Eb5', 'F5']], { repeat: 8 }),
      sec('Bridge', [['G5', 'F5'], ['C', 'D5'], ['Eb5', 'D5'], ['D5', 'G5'], ['G5', 'F5'], ['C', 'D5'], ['Eb5', 'D5'], ['D5', 'G5']]),
      sec('Interlude 2', [['G5', 'Bb5'], ['C5', 'G'], ['G5', 'Bb5'], ['C5', 'G']]),
      sec('Chorus 4', [['Eb5', 'F5']], { repeat: 8 }),
      sec('Bridge 2', [['G5', 'F5'], ['C', 'D5'], ['Eb5', 'D5'], ['D5', 'G5'], ['G5', 'F5'], ['C', 'D5'], ['Eb5', 'D5'], ['D5', 'G5']]),
      sec('Outro', [['G5', 'Bb5'], ['C5', 'G'], ['G5', 'Bb5'], ['C5', 'G']], { repeat: 2 })
    ]
  },
  'interstate-love-song': {
    bpm: 85,
    sections: [
      sec('Intro', [['C#m', 'E'], ['A'], ['G#5'], ['A', 'E'], ['C#m', 'E'], ['A'], ['G#5'], ['A', 'E']]),
      sec('Interlude 1', [['E'], ['F#m'], ['E'], ['E'], ['E'], ['F#m'], ['E'], ['E']]),
      sec('Verse 1', [['C#m'], ['G#5'], ['C#m', 'B'], ['A5'], ['C#m'], ['G#5'], ['C#m', 'B'], ['A5'], ['C#m'], ['G#5'], ['C#m', 'B'], ['A5'], ['C#m'], ['G#5'], ['C#m', 'B'], ['A5']]),
      sec('Interlude 2', [['E'], ['F#m'], ['E'], ['E'], ['E'], ['F#m'], ['E'], ['E']]),
      sec('Chorus 1', [['C#m', 'E'], ['A'], ['G#5'], ['A', 'E'], ['A'], ['G#5'], ['A'], ['E'], ['C#m', 'E'], ['A'], ['G#5'], ['A', 'E'], ['A'], ['G#5'], ['A'], ['E']]),
      sec('Interlude 3', [['E'], ['F#m'], ['E'], ['E'], ['E'], ['F#m'], ['E'], ['E']]),
      sec('Verse 2', [['C#m'], ['G#5'], ['C#m', 'B'], ['A5'], ['C#m'], ['G#5'], ['C#m', 'B'], ['A5'], ['C#m'], ['G#5'], ['C#m', 'B'], ['A5'], ['C#m'], ['G#5'], ['C#m', 'B'], ['A5']]),
      sec('Chorus 2', [['C#m', 'E'], ['A'], ['G#5'], ['A', 'E'], ['A'], ['G#5'], ['A'], ['E'], ['C#m', 'E'], ['A'], ['G#5'], ['A', 'E'], ['A'], ['G#5'], ['A'], ['E']]),
      sec('Outro', [['E'], ['F#m'], ['E'], ['E'], ['E'], ['F#m'], ['E'], ['E']], { repeat: 2 })
    ]
  },
  'creep-stp': {
    bpm: 108,
    sections: [
      sec('Intro', [['C'], ['B7'], ['Em7'], ['Em']], { repeat: 2 }),
      sec('Verse 1', [['Em7'], ['C'], ['B7'], ['Em']], { repeat: 4 }),
      sec('Pre-Chorus 1', [['G'], ['A'], ['Em'], ['Em'], ['G'], ['A'], ['Em'], ['Em'], ['G'], ['A'], ['C'], ['D']]),
      sec('Chorus 1', [['Em'], ['D'], ['G'], ['A']], { repeat: 4 }),
      sec('Turn', [['Em7']], { repeat: 4 }),
      sec('Verse 2', [['Em7'], ['C'], ['B7'], ['Em']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['G'], ['A'], ['Em'], ['Em'], ['G'], ['A'], ['Em'], ['Em'], ['G'], ['A'], ['C'], ['D']]),
      sec('Chorus 2', [['Em'], ['D'], ['G'], ['A']], { repeat: 4 }),
      sec('Interlude', [['Em']], { repeat: 4 }),
      sec('Pre-Chorus 3', [['G'], ['A'], ['Em'], ['Em'], ['G'], ['A'], ['Em'], ['Em'], ['G'], ['A'], ['C'], ['D']]),
      sec('Chorus 3', [['Em'], ['D'], ['G'], ['A']], { repeat: 4 }),
      sec('Tag', [['Em'], ['D'], ['G'], ['A']], { repeat: 2 })
    ]
  },
  'breed': {
    bpm: 160,
    sections: [
      sec('Intro Riff', [['F#5', 'E5', 'F#5', 'A5']], { repeat: 8 }),
      sec('Verse 1', [['F#5']], { repeat: 16 }),
      sec('Chorus 1', [['D5'], ['A5'], ['C5'], ['B5'], ['D5'], ['A5'], ['C5'], ['B5']]),
      sec('Bridge 1', [['F#5', 'E5', 'F#5', 'A5']], { repeat: 8 }),
      sec('Verse 2', [['F#5']], { repeat: 16 }),
      sec('Chorus 2', [['D5'], ['A5'], ['C5'], ['B5'], ['D5'], ['A5'], ['C5'], ['B5']]),
      sec('Bridge 2', [['F#5', 'E5', 'F#5', 'A5']], { repeat: 8 }),
      sec('Solo', [['F#5']], { repeat: 16 }),
      sec('Chorus 3', [['D5'], ['A5'], ['C5'], ['B5'], ['D5'], ['A5'], ['C5'], ['B5']]),
      sec('Bridge 3', [['F#5', 'E5', 'F#5', 'A5']], { repeat: 16 }),
      sec('End', [['E5', 'F#5'], ['E5', 'F#5'], ['E5', 'F#5'], ['E5', 'F#5']])
    ]
  },
  'all-apologies': {
    bpm: 113,
    sections: [
      sec('Intro', [['Db5']], { repeat: 8 }),
      sec('Verse 1', [['Db5']], { repeat: 16 }),
      sec('Chorus 1', [...r(2, ['Gb5'], ['Gb5'], ['Gb5'], ['Gb5'], ['Ab5'], ['Ab5'], ['Ab5'], ['Ab5'])]),
      sec('Verse 2', [['Db5']], { repeat: 16 }),
      sec('Chorus 2', [...r(2, ['Gb5'], ['Gb5'], ['Gb5'], ['Gb5'], ['Ab5'], ['Ab5'], ['Ab5'], ['Ab5'])]),
      sec('Outro', [['Db5']], { repeat: 32 })
    ]
  },
  'the-man-who-sold-the-world': {
    bpm: 115,
    sections: [
      sec('Intro', [['Ab5']], { repeat: 12 }),
      sec('Verse 1', [['Ab5'], ['Ab5'], ['C#5'], ['C#5'], ['Ab5'], ['Ab5'], ['E5'], ['E5'], ['B5'], ['B5'], ['Ab5'], ['Ab5'], ['C#5'], ['C#5'], ['B5'], ['B5']]),
      sec('Chorus 1', [['B5'], ['B5'], ['E5'], ['E5'], ['C5'], ['C5'], ['E5'], ['E5']]),
      sec('Interlude 1', [['Ab5']], { repeat: 8 }),
      sec('Verse 2', [['Ab5'], ['Ab5'], ['C#5'], ['C#5'], ['Ab5'], ['Ab5'], ['E5'], ['E5'], ['B5'], ['B5'], ['Ab5'], ['Ab5'], ['C#5'], ['C#5'], ['B5'], ['B5']]),
      sec('Chorus 2', [['B5'], ['B5'], ['E5'], ['E5'], ['C5'], ['C5'], ['E5'], ['E5']]),
      sec('Interlude 2', [['Ab5']], { repeat: 8 }),
      sec('Chorus 3', [['B5'], ['B5'], ['E5'], ['E5'], ['C5'], ['C5'], ['E5'], ['E5']]),
      sec('Interlude 3', [['Ab5']], { repeat: 16 }),
      sec('Solo', [['Ab5'], ['Ab5'], ['C#5'], ['C#5'], ['E5'], ['E5'], ['C#5'], ['C#5']], { repeat: 2 }),
      sec('Outro', [['Ab5']], { repeat: 16 })
    ]
  },
  'you-know-youre-right': {
    bpm: 84,
    sections: [
      sec('Intro', [['F5']], { repeat: 8 }),
      sec('Verse 1', [['F5']], { repeat: 8 }),
      sec('Pre-Chorus 1', [['Db5'], ['Db5'], ['Eb5'], ['Eb5']]),
      sec('Verse 2', [['F5']], { repeat: 8 }),
      sec('Pre-Chorus 2', [['Db5'], ['Db5'], ['Eb5'], ['Eb5']]),
      sec('Chorus 1', [['F5'], ['F5'], ['Db5'], ['Db5'], ['Eb5'], ['F5'], ['F5'], ['F5']]),
      sec('Verse 3', [['F5']], { repeat: 8 }),
      sec('Pre-Chorus 3', [['Db5'], ['Db5'], ['Eb5'], ['Eb5']]),
      sec('Chorus 2', [['F5'], ['F5'], ['Db5'], ['Db5'], ['Eb5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['Db5'], ['Db5'], ['Eb5'], ['F5']]),
      sec('Outro', [['F5']], { repeat: 8 })
    ]
  },
  'in-the-end': {
    bpm: 105,
    sections: [
      sec('Intro', [['D#5', 'C#5'], ['B5', 'C#5']], { repeat: 4 }),
      sec('Verse 1', [['D#5'], ['C#5'], ['B5'], ['C#5']], { repeat: 4 }),
      sec('Chorus 1', [['D#5', 'F#5'], ['C#5', 'B5'], ['D#5', 'F#5'], ['C#5', 'B5']], { repeat: 2 }),
      sec('Verse 2', [['D#5'], ['C#5'], ['B5'], ['C#5']], { repeat: 4 }),
      sec('Chorus 2', [['D#5', 'F#5'], ['C#5', 'B5'], ['D#5', 'F#5'], ['C#5', 'B5']], { repeat: 2 }),
      sec('Bridge', [['D#5', 'C#5'], ['B5', 'C#5'], ['D#5'], ['C#5', 'B5', 'C#5'], ['D#5', 'C#5'], ['B5', 'C#5'], ['D#5'], ['C#5', 'B5', 'C#5'], ['D#5', 'F#5'], ['C#5', 'B5'], ['D#5'], ['F#5', 'C#5', 'B5'], ['D#5', 'F#5'], ['C#5', 'B5'], ['D#5'], ['F#5', 'C#5', 'B5']]),
      sec('Chorus 3', [['D#5', 'F#5'], ['C#5', 'B5'], ['D#5', 'F#5'], ['C#5', 'B5']], { repeat: 2 }),
      sec('Outro', [['D#5', 'C#5'], ['B5', 'C#5']], { repeat: 4 })
    ]
  },
  'last-resort': {
    bpm: 91,
    sections: [
      sec('Intro', [['E5', 'E5', 'D5', 'D5'], ['C5', 'C5', 'B5', 'B5'], ['E5', 'E5', 'D5', 'D5'], ['C5', 'B5', 'A5', 'B5']]),
      sec('Interlude 1', [['E5', 'D5', 'C5', 'B5']], { repeat: 4 }),
      sec('Verse 1', [['E5', 'D5'], ['C5'], ['B5', 'D5'], ['E5']], { repeat: 3 }),
      sec('Chorus 1', [['E5'], ['C5'], ['D5'], ['E5'], ['C5'], ['D5'], ['E5', 'D5', 'C5', 'B5'], ['D5']]),
      sec('Interlude 2', [['E5', 'D5', 'C5', 'B5']], { repeat: 4 }),
      sec('Verse 2', [['E5', 'D5'], ['C5'], ['B5', 'D5'], ['E5']], { repeat: 3 }),
      sec('Chorus 2', [['E5'], ['C5'], ['D5'], ['E5'], ['C5'], ['D5'], ['E5', 'C5', 'G5', 'B5'], ['E5', 'C5', 'G5', 'B5']]),
      sec('Bridge', [['E5', 'D5', 'C5', 'B5', 'D5']], { repeat: 4 }),
      sec('Verse 3', [['E5', 'D5'], ['C5'], ['B5', 'D5'], ['E5']], { repeat: 2 }),
      sec('Chorus 3', [['E5'], ['C5'], ['D5'], ['E5'], ['C5'], ['D5'], ['E5', 'C5', 'G5', 'B5'], ['E5', 'C5', 'G5', 'B5']]),
      sec('Outro', [['E5', 'C5', 'D5']], { repeat: 8 })
    ]
  },
  'i-hate-everything-about-you': {
    bpm: 89,
    sections: [
      sec('Intro', [['F#5'], ['F#5'], ['D5'], ['D5']]),
      sec('Verse 1', [['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['E5'], ['E5']]),
      sec('Pre-Chorus 1', [['B5', 'A5', 'D5']], { repeat: 4 }),
      sec('Chorus 1', [['F#5', 'D5'], ['A5', 'E5'], ['F#5', 'D5'], ['E5', 'A5'], ['F#5', 'D5'], ['A5', 'E5'], ['F#5', 'D5'], ['E5', 'A5']]),
      sec('Interlude 1', [['F#5', 'D5']], { repeat: 4 }),
      sec('Verse 2', [['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['E5'], ['E5']]),
      sec('Pre-Chorus 2', [['B5', 'A5', 'D5']], { repeat: 4 }),
      sec('Chorus 2', [['F#5', 'D5'], ['A5', 'E5'], ['F#5', 'D5'], ['E5', 'A5'], ['F#5', 'D5'], ['A5', 'E5'], ['F#5', 'D5'], ['E5', 'A5']]),
      sec('Bridge', [['D5', 'E5', 'F#5']], { repeat: 8 }),
      sec('Interlude 2', [['F#5', 'D5']], { repeat: 4 }),
      sec('Chorus 3', [['F#5', 'D5'], ['A5', 'E5'], ['F#5', 'D5'], ['E5', 'A5'], ['F#5', 'D5'], ['A5', 'E5'], ['F#5', 'D5'], ['E5', 'A5']]),
      sec('Final Chorus', [['F#5', 'D5'], ['A5', 'E5'], ['F#5', 'D5'], ['E5', 'A5']], { repeat: 2 })
    ]
  },
  'land-of-confusion': {
    bpm: 115,
    sections: [
      sec('Intro', [['G#5', 'B5'], ['G#5', 'C#5']], { repeat: 4 }),
      sec('Verse 1', [['C#5'], ['D#5'], ['D#5'], ['G#5']], { repeat: 4 }),
      sec('Pre-Chorus 1', [['C#5'], ['D#5'], ['F#5'], ['G#5']], { repeat: 2 }),
      sec('Chorus 1', [['D#5'], ['B5'], ['C#5'], ['Bb5']], { repeat: 2 }),
      sec('Interlude 1', [['G#5', 'B5'], ['G#5', 'C#5']], { repeat: 2 }),
      sec('Verse 2', [['C#5'], ['D#5'], ['D#5'], ['G#5']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['C#5'], ['D#5'], ['F#5'], ['G#5']], { repeat: 2 }),
      sec('Chorus 2', [['D#5'], ['B5'], ['C#5'], ['Bb5']], { repeat: 2 }),
      sec('Interlude 2', [['G#5', 'B5'], ['G#5', 'C#5']], { repeat: 2 }),
      sec('Bridge', [['F#5', 'Ab5', 'Bb5']], { repeat: 8 }),
      sec('Solo', [['G#5', 'B5'], ['C#5', 'D#5']], { repeat: 4 }),
      sec('Verse 4', [['C#5'], ['D#5'], ['D#5'], ['G#5']], { repeat: 4 }),
      sec('Chorus 3', [['D#5'], ['B5'], ['C#5'], ['Bb5']], { repeat: 4 }),
      sec('Outro', [['G#5', 'B5'], ['G#5', 'C#5']], { repeat: 4 })
    ]
  },
  'i-stand-alone': {
    bpm: 92,
    sections: [
      sec('Intro', [['C5', 'Ab5'], ['C5', 'Ab5']], { repeat: 4 }),
      sec('Verse 1', [['C5'], ['F5'], ['C5'], ['C5']], { repeat: 4 }),
      sec('Chorus 1', [['C5', 'Ab5'], ['C5', 'Ab5']], { repeat: 4 }),
      sec('Verse 2', [['C5'], ['F5'], ['C5'], ['C5']], { repeat: 4 }),
      sec('Chorus 2', [['C5', 'Ab5'], ['C5'], ['Ab5', 'F5'], ['Ab5'], ['C5', 'Ab5'], ['C5'], ['Ab5', 'F5'], ['Ab5', 'Db5']], { repeat: 2 }),
      sec('Bridge', [['C5'], ['Eb5'], ['Db5', 'C5'], ['Eb5'], ['Db5', 'C5'], ['Eb5'], ['Db5', 'C5'], ['Eb5']]),
      sec('Interlude', [['C5'], ['F5'], ['C5'], ['F5']]),
      sec('Chorus 3', [['C5', 'Ab5'], ['C5', 'Ab5']], { repeat: 4 }),
      sec('Tag', [['C5', 'Ab5'], ['C5', 'Ab5']], { repeat: 4 }),
      sec('End', [['C5']], { repeat: 4 })
    ]
  },
  'dream-on': {
    bpm: 79,
    sections: [
      sec('Intro', [['Fm', 'Cm'], ['Fm', 'Bb5'], ['Fm', 'C'], ['Fm']]),
      sec('Verse 1', [['Fm', 'Fm'], ['Fm', 'Bb5']], { repeat: 4 }),
      sec('Verse Tag', [['Fm', 'C'], ['Fm', 'C'], ['Fm', 'C'], ['Db5', 'C']]),
      sec('Bridge 1', [['Fm', 'Eb'], ['Db5', 'Eb'], ['Fm', 'Eb'], ['Db5', 'Eb']]),
      sec('Interlude', [['Fm'], ['Bb5', 'Fm'], ['C'], ['Fm']]),
      sec('Verse 2', [['Fm', 'Fm'], ['Fm', 'Bb5']], { repeat: 4 }),
      sec('Bridge 2', [['Fm', 'Eb'], ['Db5', 'Eb'], ['Fm', 'Eb'], ['Fm', 'D']]),
      sec('Instrumental', [['C']], { repeat: 8 }),
      sec('Bridge 3', [['Fm', 'Eb'], ['Db5', 'Eb'], ['Fm', 'Eb'], ['Fm', 'D']]),
      sec('Chorus', [['Bb5', 'C'], ['Db5', 'Eb'], ['Fm'], ['Fm'], ['Bb5', 'C'], ['Db5', 'Eb'], ['Fm'], ['Fm'], ['Bb5', 'C'], ['Db5', 'Eb'], ['Fm', 'G5'], ['Ab5', 'Bb5'], ['C'], ['C'], ['C'], ['C']]),
      sec('Bridge 4', [['Fm', 'Eb'], ['Db5', 'Eb'], ['Fm', 'Eb'], ['Fm', 'D'], ['Fm', 'Eb'], ['Db5', 'Eb'], ['Fm', 'Eb'], ['Fm', 'D']]),
      sec('Outro', [['C']], { repeat: 12 })
    ]
  },
  'walk-this-way': {
    bpm: 109,
    sections: [
      sec('Intro', [['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5']]),
      sec('Verse 1', [['C'], ['C'], ['C'], ['C'], ['C'], ['C'], ['C'], ['C']]),
      sec('Link 1', [['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5']]),
      sec('Verse 2', [['C'], ['C'], ['C'], ['C'], ['C'], ['C'], ['C'], ['C']]),
      sec('Chorus 1', [['C'], ['F'], ['C'], ['F'], ['C'], ['F'], ['C'], ['F'], ['C'], ['C'], ['C'], ['C']]),
      sec('Link 2', [['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5']]),
      sec('Verse 3', [['C'], ['C'], ['C'], ['C'], ['C'], ['C'], ['C'], ['C']]),
      sec('Link 3', [['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5'], ['C5', 'Bb5', 'B5', 'E5']]),
      sec('Verse 4', [['C'], ['C'], ['C'], ['C'], ['C'], ['C'], ['C'], ['C']]),
      sec('Chorus 2', [['C'], ['F'], ['C'], ['F'], ['C'], ['F'], ['C'], ['F'], ['C'], ['C'], ['C'], ['C']]),
      sec('Outro Riff', [['E5', 'G5', 'G#5', 'E5', 'A5', 'Bb5', 'B5', 'E5'], ['E5', 'G5', 'G#5', 'E5', 'A5', 'Bb5', 'B5', 'A5']], { repeat: 4 }),
      sec('Solo', [['E5', 'G5', 'G#5', 'E5', 'A5', 'Bb5', 'B5', 'E5'], ['E5', 'G5', 'G#5', 'E5', 'A5', 'Bb5', 'B5', 'A5']], { repeat: 4 })
    ]
  },
  'stairway-to-heaven': {
    bpm: 72,
    sections: [
      sec('Intro', [['Am'], ['C'], ['G', 'D'], ['F', 'G', 'Am'], ['Am'], ['C'], ['G', 'D'], ['F', 'G', 'Am'], ['C', 'D'], ['F', 'Am'], ['C', 'G'], ['D'], ['C', 'D'], ['F', 'Am'], ['C', 'D'], ['F']]),
      sec('Verse 1', [['Am'], ['C'], ['G', 'D'], ['F', 'G', 'Am'], ['Am'], ['C'], ['G', 'D'], ['F', 'G', 'Am'], ['C', 'D'], ['F', 'Am'], ['C', 'G'], ['D']]),
      sec('Verse 2', [['C', 'D'], ['F', 'Am'], ['C', 'D'], ['F', 'Am'], ['Am'], ['C'], ['G', 'D'], ['F', 'G', 'Am'], ['Am'], ['C'], ['G', 'D'], ['F', 'G', 'Am']]),
      sec('Bridge 1', [['Am'], ['D'], ['Am', 'D'], ['C', 'D'], ['Am'], ['D'], ['Am', 'D'], ['C', 'D']], { bpm: 78 }),
      sec('Verse 3', [['C', 'G'], ['Am'], ['C', 'G', 'F'], ['Am'], ['C', 'G'], ['Am'], ['C', 'G', 'F'], ['Am']], { bpm: 80 }),
      sec('Bridge 2', [['Am'], ['D'], ['Am', 'D'], ['C', 'D'], ['Am'], ['D'], ['Am', 'D'], ['C', 'D']], { bpm: 80 }),
      sec('Verse 4', [['C', 'G'], ['Am'], ['C', 'G', 'F'], ['Am'], ['C', 'G'], ['Am'], ['C', 'G', 'F'], ['Am']], { bpm: 84 }),
      sec('Bridge 3', [['Am'], ['D'], ['Am', 'D'], ['C', 'D'], ['Am'], ['D'], ['Am', 'D'], ['C', 'D']], { bpm: 84 }),
      sec('Verse 5', [['C', 'G'], ['Am'], ['C', 'G', 'F'], ['Am'], ['C', 'G'], ['Am'], ['C', 'G', 'F'], ['Am']], { bpm: 88 }),
      sec('Bridge 4', [['Am'], ['D'], ['Am', 'D'], ['C', 'D'], ['Am'], ['D'], ['Am', 'D'], ['C', 'D']], { bpm: 92 }),
      sec('Verse 6', [['C', 'G'], ['Am'], ['C', 'G', 'F'], ['Am'], ['C', 'G'], ['Am'], ['C', 'G'], ['D']], { bpm: 94 }),
      sec('Build', [['D'], ['D'], ['D'], ['D'], ['C'], ['C'], ['D'], ['D'], ['D'], ['D'], ['C'], ['G']], { bpm: 96 }),
      sec('Solo', [['Am'], ['C'], ['G'], ['D'], ['F'], ['Am'], ['C'], ['G'], ['D']], { repeat: 4, bpm: 98 }),
      sec('Final Verse', [['Am', 'G'], ['F'], ['Am', 'G'], ['F'], ['Am', 'G'], ['F'], ['Am', 'G'], ['F'], ['Am', 'G'], ['F'], ['Am', 'G'], ['F'], ['Am', 'G'], ['F'], ['Am', 'G'], ['F']], { bpm: 100 }),
      sec('Outro', [['Am', 'G'], ['F'], ['Am', 'G'], ['F'], ['Am', 'G'], ['F'], ['Am', 'G'], ['F']], { bpm: 92 }),
      sec('Ending', [['F']])
    ]
  },
  'island-in-the-sun': {
    bpm: 115,
    sections: [
      sec('Intro', [['Em', 'Am'], ['D', 'G']], { repeat: 4 }),
      sec('Verse 1', [['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['D', 'G']]),
      sec('Chorus 1', [['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['Am', 'D'], ['G']]),
      sec('Interlude 1', [['Em', 'Am'], ['D', 'G']], { repeat: 2 }),
      sec('Verse 2', [['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['D', 'G']]),
      sec('Chorus 2', [['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['Am', 'D'], ['G']]),
      sec('Bridge 1', [['D'], ['G'], ['D'], ['G'], ['C'], ['Am'], ['D']]),
      sec('Interlude 2', [['Em', 'Am'], ['D', 'G']], { repeat: 2 }),
      sec('Solo', [['Em', 'Am'], ['D', 'G']], { repeat: 4 }),
      sec('Chorus 3', [['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['D', 'G'], ['Em', 'Am'], ['Am', 'D'], ['G']]),
      sec('Bridge 2', [['D'], ['G'], ['D'], ['G'], ['C'], ['Am'], ['D']]),
      sec('Outro', [['Em', 'Am'], ['D', 'G']], { repeat: 8 })
    ]
  },
  'champagne-supernova': {
    bpm: 75,
    sections: [
      sec('Intro', [['A'], ['G'], ['F#m'], ['E']], { repeat: 2 }),
      sec('Verse 1', [['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F#m'], ['E']]),
      sec('Chorus 1', [['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F'], ['E'], ['A'], ['G'], ['F'], ['E']]),
      sec('Interlude 1', [['A'], ['G'], ['F#m'], ['E']]),
      sec('Verse 2', [['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F#m'], ['E']]),
      sec('Chorus 2', [['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F'], ['E'], ['A'], ['G'], ['F'], ['E']]),
      sec('Bridge 1', [['G'], ['A'], ['G'], ['D'], ['E'], ['A'], ['G'], ['F#m'], ['E']]),
      sec('Interlude 2', [['A'], ['G'], ['F#m'], ['E']]),
      sec('Verse 3', [['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F#m'], ['E']]),
      sec('Chorus 3', [['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F'], ['E'], ['A'], ['G'], ['F'], ['E']]),
      sec('Bridge 2', [['G'], ['A'], ['G'], ['D'], ['E']]),
      sec('Na Na Interlude', [['A'], ['G'], ['F#m'], ['F'], ['G'], ['A'], ['G'], ['F#m'], ['F'], ['E']], { repeat: 4 }),
      sec('Verse 4', [['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F#m'], ['E']]),
      sec('Final Outro', [['A'], ['G'], ['F#m'], ['E'], ['A'], ['G'], ['F#m'], ['E'], ['F'], ['G'], ['A'], ['F'], ['G'], ['A']], { repeat: 2 })
    ]
  },
  'father-of-mine': {
    bpm: 97,
    note: "Original is in Eb standard, half a step down. This chart is written in standard tuning, so it sounds one half step higher. Tune down half a step and use the same shapes to match the record.",
    sections: [
      sec('Verse 1', [['D', 'F#m'], ['G', 'E'], ['D', 'F#m'], ['G', 'E'], ['D', 'F#m'], ['G', 'E'], ['D', 'F#m'], ['G', 'F#m', 'E']]),
      sec('Instrumental 1', [['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A']]),
      sec('Verse 2', [['D', 'F#m'], ['G', 'E'], ['D', 'F#m'], ['G', 'E'], ['D', 'F#m'], ['G', 'E'], ['D', 'F#m'], ['G', 'F#m', 'E']]),
      sec('Chorus 1', [['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A']]),
      sec('Instrumental 2', [['D', 'F#m'], ['G', 'F#m', 'E'], ['D', 'F#m'], ['G', 'F#m', 'E']]),
      sec('Chorus 2', [['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D'], ['D']]),
      sec('Verse 3', [['D', 'F#m'], ['G', 'E'], ['D', 'F#m'], ['G', 'E'], ['D', 'F#m'], ['G', 'E'], ['D', 'F#m'], ['G', 'F#m', 'E']]),
      sec('Instrumental 3', [['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A']]),
      sec('Chorus 3', [['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A'], ['D', 'A'], ['G', 'F#m'], ['G', 'A']]),
      sec('Outro', [['D'], ['D'], ['D']])
    ]
  },
  'hypnotize-audioslave': {
    bpm: 120,
    sections: [
      sec('Intro', r(2, ['E5'], ['E5'], ['E5'], ['E5'])),
      sec('Verse 1', r(2, ['E5'], ['E5'], ['E5'], ['E5'])),
      sec('Pre-Chorus', [['E5'], ['E5'], ['E5'], ['E5'], ['B5'], ['B5'], ['B5'], ['B5']]),
      sec('Chorus 1', r(2, ['A5'], ['B5'])),
      sec('Verse 2', r(2, ['E5'], ['E5'], ['E5'], ['E5'])),
      sec('Chorus 2', r(2, ['A5'], ['B5'])),
      sec('Solo', r(2, ['E5'], ['E5'], ['E5'], ['E5'])),
      sec('Bridge', r(2, ['A5'], ['B5'])),
      sec('Verse 3', r(2, ['E5'], ['E5'], ['E5'], ['E5'])),
      sec('Chorus 3', r(2, ['A5'], ['B5'])),
      sec('Outro', [...r(2, ['A5'], ['B5']), ...r(2, ['E5'])])
    ]
  },
  'my-own-prison': {
    bpm: 70,
    sections: [
      sec('Intro', r(3, ['D5'], ['Bb5'], ['F5'])),
      sec('Verse 1', r(3, ['D5'], ['Bb5'], ['F5'])),
      sec('Chorus 1', [['F5'], ['E5'], ['Eb5'], ['D5'], ['A5']]),
      sec('Verse 2', [...r(2, ['F5'], ['D5'], ['Bb5']), ...r(3, ['D5'], ['A5'], ['F5']), ['E5'], ['D5'], ['D5'], ['F5'], ['E5'], ['D5'], ['D5']]),
      sec('Bridge', r(3, ['F5'], ['C5'], ['D5'], ['A5'])),
      sec('Solo', r(3, ['F5'], ['C5'], ['D5'], ['A5'])),
      sec('Ending', [...r(2, ['E5'], ['D5'], ['D5'], ['F5']), ['E5'], ['D5'], ['D5']])
    ]
  },
  'fade-staind': {
    bpm: 117,
    sections: [
      sec('Intro', r(4, ['D#5'], ['C#5'])),
      sec('Verse 1', r(4, ['D#5'], ['D#5'], ['C#5'], ['C#5'])),
      sec('Pre-Chorus', [...r(2, ['D#5'], ['D#5'], ['D#5'], ['D#5']), ...r(2, ['C#5'], ['C#5'], ['C#5'], ['C#5'])]),
      sec('Chorus 1', r(4, ['F#5'], ['F#5'], ['E5'], ['C#5'])),
      sec('Post-Chorus', [['D#5'], ['C#5'], ['D#5'], ['C#5']]),
      sec('Verse 2', r(4, ['D#5'], ['D#5'], ['C#5'], ['C#5'])),
      sec('Chorus 2', r(4, ['F#5'], ['F#5'], ['E5'], ['C#5'])),
      sec('Bridge', [['D#5'], ['F#5'], ['C#5'], ['D#5'], ['F#5'], ['C#5'], ['D#5'], ['C#5']]),
      sec('Chorus 3', r(4, ['F#5'], ['F#5'], ['E5'], ['C#5'])),
      sec('Outro', [['D#5'], ['C#5'], ['D#5'], ['C#5']])
    ]
  },
  'spit-it-out': {
    bpm: 140,
    sections: [
      sec('Intro', r(2, ['B5'], ['B5'], ['C5'], ['B5'])),
      sec('Verse 1', r(4, ['B5'], ['B5'], ['B5'], ['C5'])),
      sec('Chorus 1', [['D5'], ['C#5'], ['C#5'], ['D5'], ['D5'], ['C5'], ['C5'], ['C5']]),
      sec('Verse 2', r(4, ['B5'], ['B5'], ['B5'], ['C5'])),
      sec('Chorus 2', [['D5'], ['C#5'], ['C#5'], ['D5'], ['D5'], ['C5'], ['C5'], ['C5']]),
      sec('Bridge', [['E5'], ['E5'], ['F5'], ['E5'], ['E5'], ['E5'], ['F5'], ['E5']]),
      sec('Break', [['B5'], ['C5'], ['B5'], ['C5']]),
      sec('Chorus 3', [['D5'], ['C#5'], ['C#5'], ['D5'], ['D5'], ['C5'], ['C5'], ['C5']]),
      sec('Outro', r(4, ['D5'], ['C#5'], ['D5'], ['C5']))
    ]
  },
  'bombtrack': {
    bpm: 76,
    sections: [
      sec('Intro', r(4, ['E5'], ['E5'], ['E5'], ['B5'])),
      sec('Verse 1', r(4, ['E5'], ['E5'], ['E5'], ['B5'])),
      sec('Chorus 1', r(2, ['E5'], ['E5'], ['C#5'], ['C5'], ['B5'], ['E5'], ['E5'], ['E5'])),
      sec('Verse 2', r(4, ['E5'], ['E5'], ['E5'], ['B5'])),
      sec('Chorus 2', r(2, ['E5'], ['E5'], ['C#5'], ['C5'], ['B5'], ['E5'], ['E5'], ['E5'])),
      sec('Bridge', r(4, ['E5'], ['E5'])),
      sec('Solo', r(4, ['E5'], ['E5'])),
      sec('Chorus 3', r(2, ['E5'], ['E5'], ['C#5'], ['C5'], ['B5'], ['E5'], ['E5'], ['E5'])),
      sec('Outro', r(4, ['E5']))
    ]
  },
  'testify': {
    bpm: 116,
    sections: [
      sec('Intro', r(4, ['D5'], ['D5'])),
      sec('Pre-Verse', r(2, ['D5'], ['C5'])),
      sec('Verse 1', r(4, ['D5'], ['D5'], ['D5'], ['C5'])),
      sec('Chorus 1', r(2, ['D5'], ['C5'], ['F5'], ['C5'])),
      sec('Verse 2', r(4, ['D5'], ['D5'], ['D5'], ['C5'])),
      sec('Chorus 2', r(2, ['D5'], ['C5'], ['F5'], ['C5'])),
      sec('Bridge', r(4, ['F5'], ['G5'])),
      sec('Outro', r(4, ['F5'], ['G5']))
    ]
  },
  'wherever-i-may-roam': {
    bpm: 66,
    sections: [
      sec('Intro', [...r(2, ['E5'], ['A5'], ['Bb5'], ['B5']), ['E5'], ['F5']]),
      sec('Verse 1', r(4, ['E5'], ['F5'], ['E5'], ['Bb5'], ['A5'], ['G5'])),
      sec('Chorus 1', r(2, ['F5'], ['E5'], ['Bb5'], ['A5'], ['G5'])),
      sec('Verse 2', r(4, ['E5'], ['F5'], ['E5'], ['Bb5'], ['A5'], ['G5'])),
      sec('Chorus 2', r(2, ['F5'], ['E5'], ['Bb5'], ['A5'], ['G5'])),
      sec('Bridge', r(2, ['E5'], ['A5'], ['Bb5'], ['B5'])),
      sec('Solo', r(2, ['E5'], ['F5'], ['E5'], ['Bb5'], ['A5'], ['G5'])),
      sec('Chorus 3', r(2, ['F5'], ['E5'], ['Bb5'], ['A5'], ['G5'])),
      sec('Outro', r(3, ['E5'], ['A5'], ['Bb5'], ['B5']))
    ]
  },
  'rollin': {
    bpm: 96,
    sections: [
      sec('Intro', r(2, ['C#5'], ['C#5'], ['C#5'], ['C#5'])),
      sec('Pre-Chorus', r(2, ['C#5'], ['C#5'], ['C#5'], ['C#5'])),
      sec('Chorus 1', r(4, ['C#5'], ['G#5'], ['F#5'], ['E5'], ['D#5'])),
      sec('Verse 1', r(4, ['C#5'], ['G#5'], ['F#5'], ['E5'])),
      sec('Chorus 2', r(4, ['C#5'], ['G#5'], ['F#5'], ['E5'], ['D#5'])),
      sec('Bridge', r(2, ['C#5'], ['G#5'], ['F#5'], ['E5'])),
      sec('Final Chorus', r(4, ['C#5'], ['G#5'], ['F#5'], ['E5'], ['D#5'])),
      sec('Outro', r(2, ['C#5'], ['C#5'], ['C#5'], ['C#5']))
    ]
  },
  'cant-stop': {
    bpm: 92,
    sections: [
      sec('Intro', r(2, ['Em'], ['D'], ['Bm'], ['C'])),
      sec('Verse 1', r(4, ['Em'], ['D'], ['Bm'], ['C'])),
      sec('Chorus 1', r(4, ['G', 'D'], ['Bm', 'C'])),
      sec('Verse 2', r(4, ['Em'], ['D'], ['Bm'], ['C'])),
      sec('Chorus 2', r(4, ['G', 'D'], ['Bm', 'C'])),
      sec('Bridge', r(2, ['Em'], ['D'], ['Bm'], ['C'])),
      sec('Solo', r(2, ['Em'], ['D'], ['Bm'], ['C'])),
      sec('Verse 3', r(4, ['Em'], ['D'], ['Bm'], ['C'])),
      sec('Chorus 3', r(2, ['G', 'D'], ['Bm', 'C'])),
      sec('Outro', r(2, ['Em'], ['D'], ['Bm'], ['C']))
    ]
  },
  'dig': {
    bpm: 136,
    sections: [
      sec('Intro', [...r(2, ['B5'], ['A5'], ['B5'], ['A5']), ...r(2, ['B5'], ['C5'], ['B5'], ['C5'])]),
      sec('Verse 1', r(8, ['C#5'], ['D5'], ['C#5'], ['B5'])),
      sec('Chorus 1', r(3, ['C#5'], ['D5'], ['C#5'], ['B5'], ['C#5'], ['D5'], ['C#5'], ['A5'], ['B5'])),
      sec('Verse 2', r(8, ['C#5'], ['D5'], ['C#5'], ['B5'])),
      sec('Bridge', r(2, ['B5'], ['C5'], ['C#5'], ['F5'], ['E5'], ['D#5'])),
      sec('Outro', r(4, ['C#5'], ['D5'], ['C#5'], ['B5'])),
      sec('Ending', [['B5'], ['A5']])
    ]
  },
  'the-diary-of-jane': {
    bpm: 83,
    sections: [
      sec('Intro', r(4, ['Bb5'], ['Bb5'])),
      sec('Verse 1', r(2, ['Bb5'], ['Bb5'], ['Gb5'], ['Gb5'])),
      sec('Chorus 1', [...r(2, ['Bb5', 'Gb5'], ['Db5', 'Ab5']), ['Gb5'], ['Ab5']]),
      sec('Interlude', [['Bb5'], ['Bb5']]),
      sec('Verse 2', r(2, ['Bb5'], ['Bb5'], ['Gb5'], ['Gb5'])),
      sec('Chorus 2', [...r(2, ['Bb5', 'Gb5'], ['Db5', 'Ab5']), ['Gb5'], ['Ab5']]),
      sec('Interlude 2', r(2, ['Bb5'], ['Bb5'])),
      sec('Bridge', [['Bb5'], ['Db5'], ['Bb5'], ['B5'], ['Bb5']]),
      sec('Chorus 3', [...r(2, ['Bb5', 'Gb5'], ['Db5', 'Ab5']), ['Gb5'], ['Ab5']]),
      sec('Outro', r(4, ['Bb5'], ['Bb5']))
    ]
  },
  'bad-company-ffdp': {
    bpm: 114,
    sections: [
      sec('Intro', r(2, ['F#5'], ['A5'], ['B5'])),
      sec('Verse 1', r(2, ['F#5'], ['A5'], ['B5'], ['D5'], ['A5'], ['B5'])),
      sec('Chorus 1', [['A5'], ['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['B5'], ['B5']]),
      sec('Main Riff', [['F#5'], ['A5'], ['B5'], ['D5']]),
      sec('Verse 2', r(2, ['F#5'], ['A5'], ['B5'], ['D5'], ['A5'], ['B5'])),
      sec('Chorus 2', [['A5'], ['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['B5'], ['B5']]),
      sec('Bridge', r(2, ['B5'], ['A5'], ['G5'], ['F#5'])),
      sec('Solo', [...r(3, ['G5'], ['B5']), ['F#5']]),
      sec('Break', r(2, ['F#5'], ['A5'], ['B5'])),
      sec('Chorus 3', [['A5'], ['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['B5'], ['B5']]),
      sec('Outro', [['F#5'], ['A5'], ['B5'], ['F#5'], ['A5'], ['B5'], ['B5'], ['A5'], ['G5'], ['F#5'], ['B5']])
    ]
  },
  'stricken': {
    bpm: 87,
    sections: [
      sec('Intro', [...r(6, ['C5']), ['Eb5'], ['G5']]),
      sec('Verse 1', r(4, ['C5'], ['C5'], ['C5'], ['C5'])),
      sec('Chorus 1', [...r(2, ['C5'], ['Eb5'], ['G5'], ['Ab5'], ['Bb5']), ['C5'], ['C5']]),
      sec('Bridge', r(2, ['C5'], ['C5'], ['C5'], ['C5'])),
      sec('Solo', r(4, ['C5'], ['C5'], ['C5'], ['C5'])),
      sec('Verse 2', r(4, ['C5'], ['C5'], ['C5'], ['C5'])),
      sec('Chorus 2', [...r(2, ['C5'], ['Eb5'], ['G5'], ['Ab5'], ['Bb5']), ['C5'], ['C5']]),
      sec('Outro', r(2, ['C5'], ['C5'], ['C5'], ['C5']))
    ]
  },
  'remedy': {
    bpm: 128,
    sections: [
      sec('Intro', r(2, ['Eb5'], ['Db5'], ['Eb5'], ['Gb5'])),
      sec('Verse 1', r(2, ['Eb5'], ['Db5'], ['Eb5'], ['Gb5'])),
      sec('Verse 2', r(2, ['Eb5'], ['Db5'], ['Eb5'], ['Gb5'])),
      sec('Chorus 1', r(2, ['Eb5'], ['Db5'], ['Eb5'], ['Gb5'], ['Ab5'], ['Eb5'], ['Ab5'], ['Gb5'])),
      sec('Verse 3', r(2, ['Eb5'], ['Db5'], ['Eb5'], ['Gb5'])),
      sec('Verse 4', r(2, ['Eb5'], ['Db5'], ['Eb5'], ['Gb5'])),
      sec('Chorus 2', r(2, ['Eb5'], ['Db5'], ['Eb5'], ['Gb5'], ['Ab5'], ['Eb5'], ['Ab5'], ['Gb5'])),
      sec('Bridge', [['B5'], ['Ab5'], ['B5'], ['Ab5'], ['C5'], ['Ab5'], ['C5'], ['Ab5']]),
      sec('Instrumental', r(2, ['Eb5'], ['Db5'], ['Eb5'], ['Gb5'])),
      sec('Final Chorus', r(2, ['Eb5'], ['Db5'], ['Eb5'], ['Gb5'], ['Ab5'], ['Eb5'], ['Ab5'], ['Gb5']))
    ]
  },
  'garden': {
    bpm: 76,
    sections: [
      sec('Intro', r(4, ['Am'])),
      sec('Verse 1', r(8, ['Am'])),
      sec('Pre-Chorus', r(4, ['Am'])),
      sec('Chorus 1', [...r(4, ['Am'], ['G'], ['D']), ['Am'], ['G'], ['D'], ['Am']]),
      sec('Verse 2', r(8, ['Am'])),
      sec('Chorus 2', [...r(4, ['Am'], ['G'], ['D']), ['Am'], ['G'], ['D'], ['Am']]),
      sec('Bridge', r(2, ['Am'], ['G'], ['D'], ['F'])),
      sec('Solo', r(8, ['Am'])),
      sec('Chorus 3', [...r(4, ['Am'], ['G'], ['D']), ['Am'], ['G'], ['D'], ['Am']]),
      sec('Outro', r(2, ['Am'], ['G'], ['D'], ['Am']))
    ]
  },
  'indifference': {
    bpm: 102,
    sections: [
      sec('Intro', r(4, ['Em'], ['D'])),
      sec('Verse 1', r(4, ['Em'], ['D'], ['Em'], ['D'])),
      sec('Chorus 1', r(4, ['G'], ['D'], ['Em'])),
      sec('Riff', r(4, ['Em'], ['D'])),
      sec('Verse 2', r(4, ['Em'], ['D'], ['Em'], ['D'])),
      sec('Chorus 2', r(4, ['G'], ['D'], ['Em'])),
      sec('Riff 2', r(4, ['Em'], ['D'])),
      sec('Bridge', r(4, ['Em'], ['D'])),
      sec('Verse 3', r(4, ['Em'], ['D'], ['Em'], ['D'])),
      sec('Chorus 3', r(4, ['G'], ['D'], ['Em'])),
      sec('Outro', r(4, ['Em'], ['D']))
    ]
  },
  'why-go': {
    bpm: 116,
    sections: [
      sec('Intro', [...r(2, ['E5'], ['D5'], ['E5'], ['D5']), ['E5'], ['E5']]),
      sec('Verse 1', [...r(2, ['E5'], ['D5'], ['E5'], ['D5'], ['E5'], ['E5'])]),
      sec('Hook 1', [['E5'], ['D5'], ['E5'], ['D5'], ['E5']]),
      sec('Chorus 1', [['Em'], ['Bm'], ['G'], ['D']]),
      sec('Verse 2', [...r(2, ['E5'], ['D5'], ['E5'], ['D5'], ['E5'], ['E5'])]),
      sec('Hook 2', [['E5'], ['D5'], ['E5'], ['D5'], ['E5']]),
      sec('Chorus 2', r(3, ['Em'], ['Bm'], ['G'], ['D'])),
      sec('Solo', [...r(3, ['E5'], ['D5'], ['E5'], ['D5']), ['E5'], ['D5']]),
      sec('Final Chorus', [...r(2, ['Em'], ['Bm'], ['G'], ['D']), ['Em']]),
      sec('Outro', r(4, ['E5']))
    ]
  },
  'immortality': {
    bpm: 84,
    sections: [
      sec('Intro', [...r(4, ['C']), ...r(4, ['Em'], ['D'])]),
      sec('Verse 1', r(5, ['Em'], ['D'])),
      sec('Chorus 1', [['C'], ['Em'], ['C'], ['Em'], ['C'], ['Em'], ['A'], ['A']]),
      sec('Interlude', [['Em'], ['D'], ['Em'], ['D'], ['Em'], ['D'], ['Em']]),
      sec('Verse 2', r(5, ['Em'], ['D'])),
      sec('Chorus 2', [['C'], ['Em'], ['C'], ['Em'], ['C'], ['Em'], ['A'], ['A']]),
      sec('Bridge', [...r(8, ['Em'], ['D']), ...r(4, ['Em'], ['D'], ['Em'], ['C'])]),
      sec('Verse 3', r(6, ['Em'], ['D'])),
      sec('Final Chorus', [['C'], ['Em'], ['C'], ['Em'], ['C'], ['Em'], ['A'], ['A']])
    ]
  },
  'last-exit': {
    bpm: 146,
    sections: [
      sec('Intro', r(2, ['C'], ['D'])),
      sec('Verse 1', r(8, ['C'], ['D'])),
      sec('Chorus 1', [['F'], ['C'], ['E'], ['C'], ['F'], ['C'], ['E'], ['F'], ['C'], ['E']]),
      sec('Verse 2', r(8, ['C'], ['D'])),
      sec('Chorus 2', [['F'], ['C'], ['E'], ['C'], ['F'], ['C'], ['E'], ['F'], ['C'], ['E']]),
      sec('Chorus 3', [['F'], ['C'], ['E'], ['C'], ['F'], ['C'], ['E'], ['F'], ['C'], ['E']]),
      sec('Instrumental', r(4, ['C'], ['D'])),
      sec('Outro', [['C'], ['D'], ['C'], ['D'], ['C'], ['D'], ['C']])
    ]
  },
  'welcome-to-paradise': {
    bpm: 176,
    sections: [
      sec('Intro', r(3, ['Eb5'], ['Eb5'], ['Db5'], ['Ab5'])),
      sec('Verse 1', r(5, ['Eb5'], ['Db5'], ['Eb5'], ['Eb5'], ['Eb5'], ['Db5'], ['Gb5'], ['Bb5'])),
      sec('Chorus 1', [['Eb5'], ['Gb5'], ['Ab5'], ['B5'], ['Eb5'], ['Gb5'], ['Bb5'], ['Bb5'], ['Eb5'], ['Gb5'], ['Ab5'], ['B5'], ['Eb5'], ['Bb5'], ['Bb5'], ['Bb5']]),
      sec('Intro Riff 1', r(2, ['Eb5'], ['Eb5'], ['Db5'], ['Ab5'])),
      sec('Verse 2', r(5, ['Eb5'], ['Db5'], ['Eb5'], ['Eb5'], ['Eb5'], ['Db5'], ['Gb5'], ['Bb5'])),
      sec('Chorus 2', [['Eb5'], ['Gb5'], ['Ab5'], ['B5'], ['Eb5'], ['Gb5'], ['Bb5'], ['Bb5'], ['Eb5'], ['Gb5'], ['Ab5'], ['B5'], ['Eb5'], ['Bb5'], ['Bb5'], ['Bb5']]),
      sec('Intro Riff 2', r(3, ['Eb5'], ['Eb5'], ['Db5'], ['Ab5'])),
      sec('Breakdown', r(2, ['Eb5'], ['Db5'], ['Gb5'], ['Bb5'])),
      sec('Chorus 3', r(2, ['Eb5'], ['Gb5'], ['Ab5'], ['B5'], ['Eb5'], ['Gb5'], ['Bb5'], ['Bb5'], ['Eb5'], ['Gb5'], ['Ab5'], ['B5'], ['Eb5'], ['Bb5'], ['Bb5'], ['Bb5'])),
      sec('Intro Riff 3', r(3, ['Eb5'], ['Eb5'], ['Db5'], ['Ab5'])),
      sec('Ending', [['Eb5']])
    ]
  },
  '21-guns': {
    bpm: 80,
    sections: [
      sec('Intro', r(2, ['Dm'], ['Bb'], ['F'], ['C'])),
      sec('Verse 1', r(4, ['Dm'], ['Bb'], ['F'], ['C'])),
      sec('Chorus 1', [['F'], ['C'], ['Dm'], ['C'], ['Bb'], ['F'], ['C'], ['F'], ['C'], ['Dm'], ['C'], ['Bb'], ['F'], ['C'], ['Bb'], ['F'], ['C']]),
      sec('Verse 2', r(4, ['Dm'], ['Bb'], ['F'], ['C'])),
      sec('Chorus 2', [['F'], ['C'], ['Dm'], ['C'], ['Bb'], ['F'], ['C'], ['F'], ['C'], ['Dm'], ['C'], ['Bb'], ['F'], ['C'], ['Bb'], ['F'], ['C']]),
      sec('Bridge', [['Dm'], ['Bb'], ['F'], ['C'], ['Dm'], ['Bb'], ['F'], ['A'], ['Dm'], ['Bb'], ['F'], ['A'], ['Bb'], ['C']]),
      sec('Solo', [['F'], ['C'], ['Dm'], ['C'], ['Bb'], ['F'], ['C'], ['F'], ['C'], ['Dm'], ['C'], ['Bb'], ['F'], ['C'], ['Bb'], ['F'], ['A']]),
      sec('Bridge 2', r(2, ['Dm'], ['Bb'], ['F'], ['C'])),
      sec('Verse 3', r(2, ['Dm'], ['Bb'], ['F'], ['C'])),
      sec('Final Chorus', [['F'], ['C'], ['Dm'], ['C'], ['Bb'], ['F'], ['C'], ['F'], ['C'], ['Dm'], ['C'], ['Bb'], ['F'], ['C'], ['Bb'], ['F'], ['C']])
    ]
  },
  'minority': {
    bpm: 138,
    sections: [
      sec('Intro', [['C'], ['G'], ['F'], ['C'], ['C'], ['G'], ['F'], ['G']]),
      sec('Chorus 1', r(2, ['C5'], ['F5'], ['G5'], ['F5'])),
      sec('Verse 1', [['C'], ['G'], ['F'], ['C'], ['C'], ['G'], ['F'], ['G'], ['C'], ['G'], ['F'], ['C'], ['C'], ['F'], ['G'], ['C']]),
      sec('Chorus 2', r(2, ['C5'], ['F5'], ['G5'], ['F5'])),
      sec('Bridge', [['A5'], ['E5'], ['F5'], ['C5'], ['A5'], ['E5'], ['F5'], ['G5'], ['A5'], ['E5'], ['F5'], ['C5'], ['A5'], ['F5'], ['G5'], ['B5']]),
      sec('Verse 2', [['C'], ['G'], ['F'], ['C'], ['C'], ['G'], ['F'], ['G'], ['C'], ['G'], ['F'], ['C'], ['C'], ['F'], ['G'], ['C']]),
      sec('Chorus 3', r(2, ['C5'], ['F5'], ['G5'], ['F5'])),
      sec('Bridge 2', [['C'], ['G'], ['F'], ['C'], ['C'], ['G'], ['F'], ['G']]),
      sec('Verse 3', [['C'], ['G'], ['F'], ['C'], ['C'], ['G'], ['F'], ['G'], ['C'], ['G'], ['F'], ['C'], ['C'], ['F'], ['G'], ['C']]),
      sec('Final Chorus', r(4, ['C5'], ['F5'], ['G5'], ['F5'])),
      sec('Outro', [['C'], ['G'], ['F'], ['C'], ['C'], ['G'], ['F'], ['G']])
    ]
  },
  'she': {
    bpm: 184,
    sections: [
      sec('Intro', r(2, ['F#5'], ['F#5'], ['F#5'], ['F#5'])),
      sec('Verse 1', [['F#5'], ['C#5'], ['B5', 'F#5'], ['C#5'], ['B5', 'F#5'], ['F#5'], ['C#5'], ['B5']]),
      sec('Chorus 1', [['C#5'], ['B5', 'F#5'], ['C#5'], ['B5', 'F#5'], ['B5', 'F#5'], ['B5', 'F#5'], ['B5', 'F#5'], ['B5', 'F#5', 'C#5']]),
      sec('Verse 2', [['F#5'], ['C#5'], ['B5', 'F#5'], ['C#5'], ['B5', 'F#5'], ['F#5'], ['C#5'], ['B5'], ['B5', 'F#5'], ['F#5']]),
      sec('Chorus 2', [['C#5'], ['B5', 'F#5'], ['C#5'], ['B5', 'F#5'], ['B5', 'F#5'], ['B5', 'F#5'], ['B5', 'F#5'], ['B5', 'F#5', 'C#5']]),
      sec('Bridge', r(2, ['F#5'], ['C#5'], ['B5'], ['F#5'], ['B5'], ['F#5'])),
      sec('Chorus 3', [['C#5'], ['B5', 'F#5'], ['C#5'], ['B5', 'F#5'], ['B5', 'F#5'], ['B5', 'F#5'], ['B5', 'F#5'], ['B5', 'F#5', 'C#5']]),
      sec('Outro', r(2, ['F#5'], ['C#5'], ['B5']).slice(0, 6))
    ]
  },
  'hitchin-a-ride': {
    bpm: 163,
    sections: [
      sec('Intro', r(2, ['B5'], ['A5'], ['Ab5'], ['G5'])),
      sec('Verse 1', r(2, ['B5', 'A5'], ['Ab5', 'G5'], ['B5', 'A5'], ['Ab5', 'G5'])),
      sec('Bridge 1', [...r(3, ['B5'], ['A5'], ['Ab5'], ['G5']), ['B5'], ['A5'], ['Ab5']]),
      sec('Verse 2', r(2, ['B5', 'A5'], ['Ab5', 'G5'], ['B5', 'A5'], ['Ab5', 'G5'])),
      sec('Riff', r(2, ['B5'], ['A5'], ['Ab5'], ['G5'])),
      sec('Chorus 1', [['E5'], ['F#5'], ['B5'], ['A5'], ['Ab5'], ['G5'], ['E5'], ['F#5']]),
      sec('Bridge 2', r(2, ['B5'], ['A5'], ['Ab5'], ['G5'])),
      sec('Verse 3', r(2, ['B5', 'A5'], ['Ab5', 'G5'], ['B5', 'A5'], ['Ab5', 'G5'])),
      sec('Solo', r(3, ['B5', 'D5', 'G5', 'F#5'])),
      sec('Chorus 2', [['E5'], ['F#5'], ['B5'], ['A5'], ['Ab5'], ['G5'], ['E5'], ['F#5']]),
      sec('Tag', r(2, ['B5', 'D5', 'G5', 'F#5'])),
      sec('Outro', r(4, ['F#5']))
    ]
  },
  'sic': {
    bpm: 96,
    sections: [
      sec('Intro', r(2, ['B5'], ['B5'], ['C5'], ['B5'])),
      sec('Break', r(2, ['B5'], ['C5'], ['B5'], ['C5'])),
      sec('Pre-Verse', r(2, ['D5'], ['C5'], ['D5'], ['C5'])),
      sec('Verse', r(2, ['C5'], ['B5'], ['C5'], ['B5'], ['C5'], ['D#5'], ['D5'], ['B5'], ['F5'])),
      sec('Chorus', r(2, ['E5'], ['C#5'], ['D#5'], ['C5'])),
      sec('Interlude', r(2, ['E5'], ['F#5'])),
      sec('Bridge', [['B5'], ['C5'], ['B5'], ['C5'], ['B5'], ['A5'], ['G5'], ['F5'], ['E5']]),
      sec('Outro', r(4, ['E5'], ['C#5'], ['C5'], ['B5'])),
      sec('Ending', [['B5']])
    ]
  },
  'the-devil-in-i': {
    bpm: 92,
    sections: [
      sec('Intro', r(4, ['A5'], ['A5'], ['A5'], ['A5'])),
      sec('Verse 1', [...r(4, ['A5']), ...r(2, ['E5'], ['G5'], ['A5'], ['B5'])]),
      sec('Chorus 1', r(2, ['A5'], ['A5'], ['E5'], ['G5'], ['A5'])),
      sec('Verse 2', [...r(4, ['A5']), ...r(2, ['E5'], ['G5'], ['A5'], ['B5'])]),
      sec('Chorus 2', r(2, ['A5'], ['A5'], ['E5'], ['G5'], ['A5'])),
      sec('Interlude', r(4, ['A5'], ['E5'])),
      sec('Break', r(4, ['G5'], ['A5'], ['E5'], ['A5'])),
      sec('Chorus 3', r(2, ['A5'], ['A5'], ['E5'], ['G5'], ['A5'])),
      sec('Outro', r(4, ['A5'], ['A5'], ['A5']))
    ]
  },
  'surfacing': {
    bpm: 107,
    sections: [
      sec('Intro', r(2, ['B5'], ['C5'], ['B5'], ['C5'])),
      sec('Verse 1', r(2, ['B5'], ['C5'], ['B5'], ['C5'])),
      sec('Chorus 1', r(2, ['D5'], ['C5'], ['B5'], ['C5'])),
      sec('Verse 2', r(2, ['B5'], ['C5'], ['B5'], ['C5'])),
      sec('Chorus 2', r(2, ['D5'], ['C5'], ['B5'], ['C5'])),
      sec('Interlude', r(3, ['D5'], ['C5'], ['B5'], ['C5'])),
      sec('Bridge', r(4, ['D5'], ['C5'], ['G5'], ['F#5'])),
      sec('Chorus 3', r(2, ['D5'], ['C5'], ['B5'], ['C5'])),
      sec('Outro', [...r(4, ['D5'], ['C5'], ['B5'], ['C5']), ['D5']])
    ]
  },
  'vermilion-pt-2': {
    bpm: 122,
    sections: [
      sec('Intro', r(2, ['G#5'], ['B5'])),
      sec('Verse 1', r(2, ['G#5'], ['B5'], ['G#5'], ['B5'], ['G#5'], ['B5'], ['A5'], ['B5'])),
      sec('Interlude', [['A5'], ['A5'], ['G5'], ['F#5'], ['B5']]),
      sec('Chorus 1', [...r(3, ['G5'], ['F#5'], ['B5'], ['D5']), ['G5'], ['F#5'], ['B5']]),
      sec('Verse 2', r(2, ['G#5'], ['B5'], ['G#5'], ['B5'], ['G#5'], ['B5'], ['A5'], ['B5'])),
      sec('Chorus 2', [...r(3, ['G5'], ['F#5'], ['B5'], ['D5']), ['G5'], ['F#5'], ['B5']]),
      sec('Bridge', [['E5'], ['B5'], ['G5'], ['F#5'], ['B5'], ['G5'], ['F#5']]),
      sec('Solo', r(2, ['G5'], ['F#5'], ['B5'], ['D5'])),
      sec('Chorus 3', [...r(3, ['G5'], ['F#5'], ['B5'], ['D5']), ['G5'], ['F#5'], ['B5']]),
      sec('Outro', r(2, ['G#5'], ['B5'])),
      sec('Ending', [['G#5']])
    ]
  },
  'snuff': {
    bpm: 62,
    sections: [
      sec('Intro', r(2, ['F#5'], ['C#5'], ['D5'], ['A5'])),
      sec('Verse 1', r(2, ['F#5'], ['C#5'], ['D5'], ['A5'])),
      sec('Pre-Chorus', r(2, ['F#5'], ['C#5'], ['D5'], ['A5'])),
      sec('Chorus 1', [['E5'], ['E5'], ['F#5'], ['F#5'], ['E5'], ['E5'], ['F#5'], ['F#5'], ['E5'], ['E5'], ['F#5'], ['F#5'], ['D5'], ['F#5']]),
      sec('Verse 2', r(2, ['F#5'], ['C#5'], ['D5'], ['A5'])),
      sec('Chorus 2', [['E5'], ['E5'], ['F#5'], ['F#5'], ['E5'], ['E5'], ['F#5'], ['F#5'], ['E5'], ['E5'], ['F#5'], ['F#5'], ['D5'], ['F#5']]),
      sec('Solo', [...r(2, ['F#5'], ['C#5'], ['D5'], ['A5']), ['F#5'], ['C#5'], ['D5']]),
      sec('Outro', [['D5'], ...r(2, ['F#5'], ['C#5'], ['D5'], ['A5']), ['F#5']])
    ]
  },
  'guerrilla-radio': {
    bpm: 104,
    sections: [
      sec('Intro', r(2, ['F#5'], ['F#5'], ['F#5'], ['F#5'])),
      sec('Verse 1', r(4, ['F#5'], ['F#5'], ['F#5'], ['B5'])),
      sec('Chorus 1', r(7, ['F#5'], ['F#5'], ['A5'], ['B5'])),
      sec('Verse 2', r(4, ['F#5'], ['F#5'], ['F#5'], ['B5'])),
      sec('Chorus 2', r(7, ['F#5'], ['F#5'], ['A5'], ['B5'])),
      sec('Solo', r(2, ['F#5'], ['A5'], ['B5'], ['F#5'])),
      sec('Chorus 3', r(4, ['F#5'], ['F#5'], ['A5'], ['B5'])),
      sec('Outro', r(6, ['F#5']))
    ]
  },
  'happy-birthday': {
    bpm: 100,
    sections: [
      sec('Verse', [['C'], ['C'], ['G'], ['C'], ['F'], ['F'], ['C'], ['G'], ['C'], ['C'], ['G'], ['C']]),
      sec('Final', [['C'], ['G'], ['C']])
    ]
  },
  'three-little-birds': {
    bpm: 74,
    sections: [
      sec('Intro', r(2, ['A'], ['A'])),
      sec('Chorus 1', r(2, ['A'], ['A'], ['D'], ['A'])),
      sec('Verse 1', [['A'], ['E'], ['A'], ['D'], ['A'], ['E'], ['D'], ['A']]),
      sec('Chorus 2', r(2, ['A'], ['A'], ['D'], ['A'])),
      sec('Verse 2', [['A'], ['E'], ['A'], ['D'], ['A'], ['E'], ['D'], ['A']]),
      sec('Chorus 3', r(2, ['A'], ['A'], ['D'], ['A'])),
      sec('Outro', r(2, ['A'], ['A'], ['D'], ['A']))
    ]
  },
  'ring-of-fire': {
    bpm: 104,
    sections: [
      sec('Intro', [['G'], ['C'], ['G'], ['G'], ['D'], ['G']]),
      sec('Verse 1', [['G'], ['C'], ['G'], ['G'], ['D'], ['G']]),
      sec('Chorus', [['D'], ['C'], ['G'], ['D'], ['C'], ['G'], ['G'], ['D'], ['G'], ['G'], ['G']]),
      sec('Verse 2', [['G'], ['C'], ['G'], ['G'], ['D'], ['G']]),
      sec('Chorus 2', [['D'], ['C'], ['G'], ['D'], ['C'], ['G'], ['G'], ['D'], ['G'], ['G'], ['G']]),
      sec('Verse 3', [['G'], ['C'], ['G'], ['G'], ['D'], ['G']]),
      sec('Outro', [['D'], ['C'], ['G'], ['G'], ['D'], ['G']])
    ]
  },
  'stand-by-me': {
    bpm: 118,
    sections: [
      sec('Intro', r(2, ['A'], ['F#m'], ['D'], ['E'])),
      sec('Verse 1', r(2, ['A'], ['F#m'], ['D'], ['E'], ['A'], ['A'])),
      sec('Chorus 1', [['A'], ['F#m'], ['D'], ['E'], ['A'], ['A']]),
      sec('Verse 2', r(2, ['A'], ['F#m'], ['D'], ['E'], ['A'], ['A'])),
      sec('Chorus 2', [['A'], ['F#m'], ['D'], ['E'], ['A'], ['A']]),
      sec('Bridge', [['A'], ['F#m'], ['D'], ['E'], ['A'], ['A'], ['A'], ['F#m'], ['D'], ['E'], ['A'], ['A']]),
      sec('Chorus 3', [['A'], ['F#m'], ['D'], ['E'], ['A'], ['A']]),
      sec('Outro', r(2, ['A'], ['F#m'], ['D'], ['E'], ['A'], ['A']))
    ]
  },
  'twist-and-shout': {
    bpm: 125,
    sections: [
      sec('Intro', r(2, ['D'], ['G'], ['A'], ['A'])),
      sec('Verse 1', r(2, ['D'], ['G'], ['A'], ['A'])),
      sec('Chorus 1', r(2, ['D'], ['G'], ['A'], ['A'])),
      sec('Verse 2', r(2, ['D'], ['G'], ['A'], ['A'])),
      sec('Chorus 2', r(2, ['D'], ['G'], ['A'], ['A'])),
      sec('Guitar Break', r(2, ['D'], ['G'], ['A'], ['A'])),
      sec('Verse 3', r(2, ['D'], ['G'], ['A'], ['A'])),
      sec('Outro', r(4, ['D'], ['G'], ['A'], ['A']))
    ]
  },
  'exploder': {
    bpm: 82,
    sections: [
      sec('Intro', r(2, ['F#5'], ['F#5'])),
      sec('Verse 1', r(2, ['F#5'], ['F#5'], ['E5'], ['E5'])),
      sec('Chorus 1', [...r(2, ['F#5'], ['E5'], ['F#5'], ['E5']), ...r(2, ['G5'], ['G5'], ['G5'], ['G5'])]),
      sec('Verse 2', r(2, ['F#5'], ['F#5'], ['E5'], ['E5'])),
      sec('Chorus 2', [...r(2, ['F#5'], ['E5'], ['F#5'], ['E5']), ...r(2, ['G5'], ['G5'], ['G5'], ['G5'])]),
      sec('Solo', r(2, ['F#5'], ['E5'], ['G5'], ['E5'])),
      sec('Chorus 3', [...r(2, ['F#5'], ['E5'], ['F#5'], ['E5']), ...r(2, ['G5'], ['G5'], ['G5'], ['G5'])]),
      sec('Outro', r(2, ['F#5'], ['E5']))
    ]
  },
  'screaming-suicide': {
    bpm: 101,
    sections: [
      sec('Intro', [['A5'], ['B5'], ['F#5'], ['E5']], { repeat: 2 }),
      sec('Verse 1', [['F#5'], ['A5'], ['E5'], ['F#5']], { repeat: 4 }),
      sec('Break', [['D5'], ['C5'], ['D5'], ['E5']], { repeat: 2 }),
      sec('Chorus 1', [['A5'], ['E5'], ['A5'], ['B5']], { repeat: 4 }),
      sec('Verse 2', [['F#5'], ['A5'], ['E5'], ['F#5']], { repeat: 4 }),
      sec('Break 2', [['D5'], ['C5'], ['D5'], ['E5']], { repeat: 2 }),
      sec('Chorus 2', [['A5'], ['E5'], ['A5'], ['B5']], { repeat: 4 }),
      sec('Bridge', [['B5'], ['F#5'], ['A5'], ['E5']], { repeat: 4 }),
      sec('Chorus 3', [['A5'], ['E5'], ['A5'], ['B5']], { repeat: 4 }),
      sec('Outro', [['B5'], ['F#5'], ['A5'], ['E5']], { repeat: 4 })
    ]
  },
  'faithful': {
    bpm: 109,
    note: 'Original is in open G tuning (D G D G B D). This chart is written in standard tuning with power chords and a suggested open-G section.',
    sections: [
      sec('Intro', [['G5'], ['G5'], ['Bb5'], ['C5'], ['D5'], ['F5'], ['G5'], ['G5']], { repeat: 2 }),
      sec('Verse 1', [['G5'], ['G5'], ['F5'], ['F5'], ['G5'], ['Bb5'], ['C5'], ['D5']], { repeat: 2 }),
      sec('Pre-Chorus', [['G5'], ['A#5'], ['C5'], ['D5']], { repeat: 2 }),
      sec('Chorus 1', [['C5'], ['G5'], ['C5'], ['G5'], ['D#5'], ['C5'], ['G5'], ['Bb5']], { repeat: 2 }),
      sec('Verse 2', [['G5'], ['G5'], ['F5'], ['F5'], ['G5'], ['Bb5'], ['C5'], ['D5']], { repeat: 2 }),
      sec('Chorus 2', [['C5'], ['G5'], ['C5'], ['G5'], ['D#5'], ['C5'], ['G5'], ['Bb5']], { repeat: 2 }),
      sec('Bridge', [['G5'], ['A#5'], ['C5'], ['D#5'], ['F5'], ['G5'], ['F5'], ['D#5']], { repeat: 2 }),
      sec('Chorus 3', [['C5'], ['G5'], ['C5'], ['G5'], ['D#5'], ['C5'], ['G5'], ['Bb5']], { repeat: 2 }),
      sec('Outro', [['G5'], ['G5'], ['F5'], ['G5']], { repeat: 2 })
    ]
  },
  'i-am-mine': {
    bpm: 110,
    sections: [
      sec('Intro', [['D'], ['D'], ['C'], ['C'], ['D'], ['D'], ['C'], ['C'], ['D'], ['D'], ['C'], ['C'], ['F'], ['G'], ['D'], ['D']]),
      sec('Verse 1', [['D'], ['F'], ['C'], ['G'], ['D'], ['F'], ['C'], ['G'], ['D'], ['F'], ['C'], ['G'], ['F'], ['G'], ['D'], ['D']]),
      sec('Chorus 1', [['G'], ['Am'], ['D'], ['D'], ['G'], ['Am'], ['D'], ['D'], ['G'], ['Am'], ['D'], ['D'], ['C']]),
      sec('Verse 2', [['D'], ['F'], ['C'], ['G'], ['D'], ['F'], ['C'], ['G'], ['D'], ['F'], ['C'], ['G'], ['F'], ['G'], ['D'], ['D']]),
      sec('Chorus 2', [['G'], ['Am'], ['D'], ['D'], ['G'], ['Am'], ['D'], ['D'], ['G'], ['Am'], ['D'], ['D'], ['C']]),
      sec('Extended Chorus', [['G'], ['Am'], ['D'], ['D']], { repeat: 4 }),
      sec('Finale', [['G'], ['Am'], ['D'], ['G'], ['Am'], ['D'], ['G'], ['Am'], ['D'], ['C']])
    ]
  },
  'lux-aeterna': {
    bpm: 130,
    sections: [
      sec('Intro', [...r(2, ['D5'], ['C#5'], ['C5'], ['B5'], ['A5']), ['Am'], ['Am']]),
      sec('Riff', r(2, ['Am'], ['D5'], ['D#5'], ['D5'])),
      sec('Verse 1', [...r(2, ['Am'], ['C5'], ['D5'], ['C5'], ['G5'], ['C5'], ['B5']), ['Am'], ['C5'], ['D5'], ['C5'], ['G5'], ['C5'], ['B5']]),
      sec('Pre-Chorus', [['F'], ['E'], ['Am'], ['Am']]),
      sec('Chorus 1', r(2, ['Am'], ['D5'], ['D#5'], ['Am'], ['D5'], ['D#5'])),
      sec('Bridge', [['A5'], ['G5'], ['F5'], ['A5'], ['G5'], ['F5'], ['E5'], ['E5']]),
      sec('Solo', [...r(2, ['E5'], ['A5'], ['Bb5'], ['E5'], ['A5'], ['Bb5']), ['Bb5'], ['C5'], ['Bb5'], ['C5']]),
      sec('Chorus 2', r(2, ['Am'], ['D5'], ['D#5'], ['Am'], ['D5'], ['D#5'])),
      sec('Outro', [...r(2, ['D5'], ['C#5'], ['C5'], ['B5'], ['A5']), ['Am']])
    ]
  },
  'bullet-with-butterfly-wings': {
    bpm: 122,
    note: 'Original is in Eb standard. This chart is written in standard tuning, so it sounds one half step higher.',
    sections: [
      sec('Intro', r(4, ['Bb5'], ['Ab5'], ['Bb5'], ['Gb5'])),
      sec('Verse 1', r(4, ['Bb5'], ['Ab5'], ['Bb5'], ['Gb5'], ['Eb5'], ['Ab5'])),
      sec('Pre-Chorus', r(2, ['Ab5'], ['Bb5'], ['Eb5'], ['Gb5'])),
      sec('Chorus 1', r(2, ['Bb5'], ['Gb5'], ['Db5'], ['Ab5'], ['Eb5'], ['Gb5'])),
      sec('Verse 2', r(4, ['Bb5'], ['Ab5'], ['Bb5'], ['Gb5'], ['Eb5'], ['Ab5'])),
      sec('Pre-Chorus 2', r(2, ['Ab5'], ['Bb5'], ['Eb5'], ['Gb5'])),
      sec('Chorus 2', r(2, ['Bb5'], ['Gb5'], ['Db5'], ['Ab5'], ['Eb5'], ['Gb5'])),
      sec('Interlude', r(2, ['Bb5'], ['Ab5'], ['Bb5'], ['Gb5'])),
      sec('Bridge', r(2, ['Eb5'], ['Gb5'], ['F5'], ['Ab5'])),
      sec('Chorus 3', r(2, ['Bb5'], ['Gb5'], ['Db5'], ['Ab5'], ['Eb5'], ['Gb5'])),
      sec('Outro', r(4, ['Bb5'], ['Ab5'], ['Bb5'], ['Gb5']))
    ]
  },
  'and-justice-for-all': {
    bpm: 89,
    sections: [
      sec('Clean Intro', r(2, ['E5'], ['D5'], ['C5'], ['B5'], ['Bb5'])),
      sec('Intro Riff', r(2, ['E5'], ['A5'], ['E5'], ['A5'])),
      sec('Verse 1', r(4, ['E5'], ['F5'], ['E5'], ['A5'], ['E5'], ['F5'], ['E5'], ['A5'])),
      sec('Pre-Chorus', r(4, ['F#5'], ['G5'], ['F#5'], ['G5'])),
      sec('Chorus 1', [['F5'], ['A5'], ['B5'], ['C5'], ['E5'], ['F5'], ['A5'], ['B5'], ['E5'], ['F5'], ['A5'], ['B5'], ['G5'], ['C5'], ['F5']]),
      sec('Interlude', r(2, ['E5'], ['A5'], ['E5'], ['A5'])),
      sec('Verse 2', r(4, ['E5'], ['F5'], ['E5'], ['A5'], ['E5'], ['F5'], ['E5'], ['A5'])),
      sec('Solo 1', r(4, ['E5'], ['F5'])),
      sec('Breakdown', r(2, ['E5'], ['A5'], ['E5'], ['D5'], ['B5'], ['A5'])),
      sec('Clean Bridge', r(2, ['E5'], ['D5'], ['C5'], ['B5'], ['Bb5'])),
      sec('Verse 3', r(2, ['E5'], ['F5'], ['E5'], ['A5'], ['E5'], ['F5'], ['E5'], ['A5'])),
      sec('Chorus 2', [['F5'], ['A5'], ['B5'], ['C5'], ['E5'], ['F5'], ['A5'], ['B5'], ['E5'], ['F5'], ['A5'], ['B5'], ['G5'], ['C5'], ['F5']]),
      sec('Outro', r(4, ['E5'], ['A5'], ['E5'], ['D5'], ['B5'], ['A5'], ['E5'], ['E5']))
    ]
  },
  'the-day-that-never-comes': {
    bpm: 120,
    sections: [
      sec('Intro', [['Am'], ['Em'], ['D'], ['G']], { repeat: 5 }),
      sec('Verse 1', [['Am'], ['G'], ['Em'], ['C']], { repeat: 8 }),
      sec('Chorus 1', [['Am'], ['G'], ['Em'], ['C']], { repeat: 4 }),
      sec('Heavy Intro', [['E5'], ['G5'], ['A5'], ['C5'], ['B5'], ['E5']], { repeat: 2 }),
      sec('Heavy Verse', [['E5'], ['E5'], ['C5'], ['E5'], ['B5'], ['E5']], { repeat: 4 }),
      sec('Heavy Chorus', [['E5'], ['G5'], ['A5'], ['C5'], ['B5'], ['E5']], { repeat: 4 }),
      sec('Bridge', [['E5'], ['B5'], ['Bb5'], ['E5']], { repeat: 4 }),
      sec('Solo', [['E5'], ['G5'], ['A5'], ['C5'], ['B5'], ['E5']], { repeat: 4 }),
      sec('Outro', [['E5'], ['G5'], ['A5'], ['C5'], ['B5'], ['E5']], { repeat: 4 })
    ]
  },
  'hail-hail': {
    bpm: 140,
    sections: [
      sec('Intro', [['D'], ['F'], ['A'], ['D'], ['G'], ['A'], ['C'], ['Bb']]),
      sec('Verse 1', [['Bb'], ['G'], ['Bb'], ['G'], ['Bb'], ['G'], ['Bb'], ['C'], ['Bb'], ['G'], ['Bb'], ['C']], { repeat: 2 }),
      sec('Chorus 1', [['F'], ['A'], ['D'], ['G'], ['A'], ['C'], ['Bb'], ['D'], ['F'], ['A'], ['D'], ['G'], ['A'], ['C'], ['Bb'], ['G']]),
      sec('Verse 2', [['Bb'], ['G'], ['Bb'], ['G'], ['Bb'], ['G'], ['Bb'], ['C'], ['Bb'], ['G'], ['Bb'], ['C']], { repeat: 2 }),
      sec('Chorus 2', [['F'], ['A'], ['D'], ['G'], ['A'], ['C'], ['Bb'], ['D'], ['F'], ['A'], ['D'], ['G'], ['A'], ['C'], ['Bb'], ['G']]),
      sec('Interlude', [['D'], ['F'], ['A'], ['D'], ['G'], ['A'], ['C'], ['Bb']]),
      sec('Bridge', [['Bb'], ['C'], ['Bb'], ['C'], ['Bb'], ['C'], ['G'], ['G']]),
      sec('Chorus 3', [['F'], ['A'], ['D'], ['G'], ['A'], ['C'], ['Bb'], ['D'], ['F'], ['A'], ['D'], ['G'], ['A'], ['C'], ['Bb'], ['G']]),
      sec('Outro', [['D'], ['F'], ['A'], ['D'], ['G'], ['A'], ['C'], ['Bb'], ['D']])
    ]
  },
  'not-for-you': {
    bpm: 120,
    sections: [
      sec('Intro', [['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5'], ['E5'], ['F#5']], { repeat: 2 }),
      sec('Verse 1', [['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5'], ['E5'], ['F#5']], { repeat: 2 }),
      sec('Chorus 1', [['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5']], { repeat: 2 }),
      sec('Verse 2', [['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5'], ['E5'], ['F#5']], { repeat: 2 }),
      sec('Bridge', [['F'], ['Am'], ['F'], ['Am'], ['F'], ['Am'], ['F'], ['Am']]),
      sec('Solo', [['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5']], { repeat: 2 }),
      sec('Verse 3', [['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5'], ['E5'], ['F#5']], { repeat: 2 }),
      sec('Chorus 2', [['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5'], ['E5'], ['F#5'], ['G5']], { repeat: 2 }),
      sec('Outro', [['E5'], ['F#5'], ['G5']], { repeat: 8 })
    ]
  },
  'spin-the-black-circle': {
    bpm: 108,
    sections: [
      sec('Intro', [['F5'], ['E5'], ['Eb5'], ['D5'], ['C5'], ['C5'], ['C5'], ['C5']], { repeat: 2 }),
      sec('Verse 1', [['B5'], ['B5'], ['B5'], ['B5'], ['B5'], ['B5'], ['A5'], ['B5'], ['D5'], ['D5'], ['C5'], ['D5'], ['D5']], { repeat: 2 }),
      sec('Chorus 1', [['F5'], ['E5'], ['Eb5'], ['D5'], ['C5'], ['C5'], ['C5'], ['C5']], { repeat: 2 }),
      sec('Verse 2', [['B5'], ['B5'], ['B5'], ['B5'], ['B5'], ['B5'], ['A5'], ['B5'], ['D5'], ['D5'], ['C5'], ['D5'], ['D5']]),
      sec('Bridge', [['C#5'], ['C5'], ['B5'], ['A5'], ['Bb5'], ['A5']]),
      sec('Chorus 2', [['F5'], ['E5'], ['Eb5'], ['D5'], ['C5'], ['C5'], ['C5'], ['C5']], { repeat: 2 }),
      sec('Outro', [['F5'], ['E5'], ['Eb5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Ending', [['C5']])
    ]
  },
  'tear-away': {
    bpm: 133,
    sections: [
      sec('Intro', r(4, ['C#5'], ['C5'])),
      sec('Intro 2', r(2, ['G5'], ['F5'], ['E5'])),
      sec('Verse 1', r(4, ['C5'], ['C#5'], ['C5'], ['C#5'])),
      sec('Chorus 1', r(3, ['C5'], ['Ab5'], ['Ab5'], ['F5'])),
      sec('Verse 2', r(4, ['C5'], ['C#5'], ['C5'], ['C#5'])),
      sec('Chorus 2', r(5, ['C5'], ['Ab5'], ['Ab5'], ['F5'])),
      sec('Bridge', r(4, ['C#5'], ['C5'])),
      sec('Solo', r(4, ['C5'], ['C#5'], ['C5'], ['A5'])),
      sec('Chorus 3', r(4, ['C5'], ['Ab5'], ['Ab5'], ['F5'])),
      sec('Outro', [...r(4, ['C5'], ['A5'], ['C5'], ['A5']), ['C5']])
    ]
  },
  'know-your-enemy-green-day': {
    bpm: 130,
    sections: [
      sec('Intro', r(3, ['B5'], ['E5'], ['B5'], ['B5'], ['E5'], ['B5']).slice(0, 6)),
      sec('Chorus 1', r(3, ['B5'], ['E5'], ['B5'], ['B5'], ['E5'], ['B5'], ['A5'], ['B5'], ['E5'], ['B5'], ['F#5'])),
      sec('Verse 1', r(2, ['B5'], ['E5'], ['B5'], ['B5'], ['E5'], ['B5'], ['A5'], ['B5'], ['E5'], ['B5'], ['F#5'])),
      sec('Chorus 2', r(2, ['B5'], ['E5'], ['B5'], ['B5'], ['E5'], ['B5'], ['A5'], ['B5'], ['E5'], ['B5'], ['F#5'])),
      sec('Bridge', r(4, ['E5'], ['B5'])),
      sec('Solo', [...r(2, ['B5'], ['E5'], ['B5'], ['B5'], ['E5'], ['B5']), ...r(3, ['E5'], ['B5'])]),
      sec('Bridge 2', r(2, ['F#5'], ['B5'], ['F#5'])),
      sec('Verse 2', [['B5'], ['E5'], ['B5'], ['B5'], ['E5'], ['B5'], ['A5'], ['B5'], ['E5'], ['B5'], ['F#5']]),
      sec('Chorus 3', r(2, ['B5'], ['E5'], ['B5'], ['B5'], ['E5'], ['B5'], ['A5'], ['B5'], ['E5'], ['B5'], ['F#5'])),
      sec('Outro', [['B5'], ['B5'], ['B5'], ['B5']])
    ]
  },
  'one-eyed-bastard': {
    bpm: 130,
    sections: [
      sec('Intro', r(2, ['Em'], ['Bm'], ['A'], ['Em'])),
      sec('Verse 1', r(2, ['Em', 'D'], ['G', 'Em'])),
      sec('Pre-Chorus', r(4, ['Em'], ['C'], ['G'], ['D'])),
      sec('Chorus 1', r(2, ['Em'], ['Bm'], ['C'], ['G'])),
      sec('Instrumental', r(2, ['Em'], ['Bm'], ['A'], ['Em'])),
      sec('Verse 2', r(2, ['Em'], ['Bm'], ['C'], ['G'])),
      sec('Pre-Chorus 2', r(4, ['Em'], ['C'], ['G'], ['D'])),
      sec('Chorus 2', r(2, ['Em'], ['Bm'], ['C'], ['G'])),
      sec('Break', [...r(2, ['Em'], ['Bm'], ['A'], ['Em']), ...r(2, ['Em'], ['G'], ['Em'], ['C'], ['Bm'])]),
      sec('Bridge', r(2, ['Em', 'D'], ['G', 'Em'])),
      sec('Final Chorus', r(4, ['Em'], ['Bm'], ['C'], ['G'])),
      sec('Outro', r(2, ['Em'], ['G'], ['Em'], ['C'], ['Bm']).slice(0, 10))
    ]
  },
  'bobby-sox': {
    bpm: 106,
    sections: [
      sec('Intro', r(2, ['E'], ['G#m'], ['C#m'], ['A'])),
      sec('Verse 1', r(2, ['E'], ['G#m'], ['C#m'], ['A'])),
      sec('Break 1', [...r(2, ['E5'], ['G#5'], ['C#5'], ['A5']), ['A5']]),
      sec('Chorus 1', r(2, ['E5'], ['G#5'], ['C#5'], ['A5'])),
      sec('Verse 2', r(2, ['E'], ['G#m'], ['C#m'], ['A'])),
      sec('Chorus 2', r(4, ['E5'], ['G#5'], ['C#5'], ['A5'])),
      sec('Bridge', [['G#5'], ['E5'], ['G#5'], ['A5'], ['B5']]),
      sec('Solo', r(4, ['E5'], ['G#5'], ['C#5'], ['A5'])),
      sec('Chorus 3', r(4, ['E5'], ['G#5'], ['C#5'], ['A5'])),
      sec('Outro', [...r(4, ['E5'], ['G#5'], ['C#5'], ['A5']), ['E5']])
    ]
  },
  'whatsername': {
    bpm: 120,
    sections: [
      sec('Intro', r(2, ['D5'], ['B5'])),
      sec('Verse 1', [...r(2, ['D5'], ['B5'], ['D5'], ['B5'], ['G5'], ['D5'], ['F#5'], ['B5'], ['A5'], ['G5'], ['A5'])]),
      sec('Break', r(2, ['D5'], ['B5'])),
      sec('Verse 2', [...r(2, ['D5'], ['B5'], ['D5'], ['B5'], ['G5'], ['D5'], ['F#5'], ['B5'], ['A5'], ['G5'], ['A5'])]),
      sec('Chorus 1', r(2, ['G5'], ['D5'], ['A5'], ['D5'], ['G5'], ['D5'], ['A5'], ['D5'], ['G5'], ['D5'], ['F#5'], ['B5'], ['A5'])),
      sec('Verse 3', [...r(2, ['D5'], ['B5'], ['D5'], ['B5'], ['G5'], ['D5'], ['F#5'], ['B5'], ['A5'], ['G5'], ['A5'])]),
      sec('Chorus 2', r(2, ['G5'], ['D5'], ['A5'], ['D5'], ['G5'], ['D5'], ['A5'], ['D5'], ['G5'], ['D5'], ['F#5'], ['B5'], ['A5'])),
      sec('Bridge', r(2, ['G5'], ['D5'], ['F#5'], ['B5'], ['A5'])),
      sec('Outro', [...r(3, ['G5'], ['A5'], ['D5']), ['G5'], ['A5'], ['D5'], ['B5'], ['D5']])
    ]
  },
  'burnout': {
    bpm: 183,
    sections: [
      sec('Verse 1', [['F#5'], ['B5'], ['F#5'], ['B5'], ['E5'], ['F#5'], ['B5'], ['E5'], ['C#5']], { repeat: 2 }),
      sec('Chorus 1', [['B5'], ['F#5'], ['B5'], ['E5'], ['F#5'], ['B5'], ['E5'], ['C#5']], { repeat: 2 }),
      sec('Verse 2', [['F#5'], ['B5'], ['F#5'], ['B5'], ['E5'], ['F#5'], ['B5'], ['E5'], ['C#5']], { repeat: 2 }),
      sec('Chorus 2', [['B5'], ['F#5'], ['B5'], ['E5'], ['F#5'], ['B5'], ['E5'], ['C#5']], { repeat: 2 }),
      sec('Instrumental', r(2, ['F#5'], ['E5'], ['F#5'], ['F#5'], ['E5'], ['F#5'])),
      sec('Chorus 3', [['B5'], ['F#5'], ['B5'], ['E5'], ['F#5'], ['B5'], ['E5'], ['C#5']], { repeat: 2 }),
      sec('Outro', [['F#5'], ['E5'], ['F#5'], ['B5']])
    ]
  },
  'having-a-blast': {
    bpm: 180,
    sections: [
      sec('Intro', r(4, ['Ab5'], ['Gb5'])),
      sec('Verse 1', r(2, ['Ab5'], ['F5'], ['Gb5'], ['Eb5'])),
      sec('Chorus 1', r(2, ['Db5'], ['Ab5'], ['Bb5'], ['Gb5'])),
      sec('Post-Chorus', r(4, ['Ab5'], ['Gb5'])),
      sec('Verse 2', r(2, ['Ab5'], ['F5'], ['Gb5'], ['Eb5'])),
      sec('Chorus 2', r(2, ['Db5'], ['Ab5'], ['Bb5'], ['Gb5'])),
      sec('Post-Chorus 2', r(4, ['Ab5'], ['Gb5'])),
      sec('Bridge', [['Ab5'], ['F5'], ['Bb5'], ['Eb5'], ['Ab5'], ['F5'], ['Db5'], ['Ab5'], ['Eb5']]),
      sec('Outro', r(4, ['Ab5'], ['Gb5']))
    ]
  },
  'chump': {
    bpm: 181,
    sections: [
      sec('Intro', r(2, ['Bb5'], ['F5'], ['Eb5']), { repeat: 2 }),
      sec('Verse 1', [['Bb5'], ['Eb5', 'Bb5'], ['Eb5', 'F5'], ['Bb5'], ['Eb5'], ['Bb5'], ['Eb5', 'F5']], { repeat: 2 }),
      sec('Chorus 1', [['Ab5', 'Eb5', 'Bb5'], ['Ab5', 'Eb5', 'Bb5'], ['Ab5', 'Eb5', 'Bb5'], ['Ab5', 'Eb5']], { repeat: 2 }),
      sec('Intro 2', r(2, ['Bb5'], ['F5'], ['Eb5']), { repeat: 2 }),
      sec('Verse 2', [['Bb5'], ['Eb5', 'Bb5'], ['Eb5', 'F5'], ['Bb5'], ['Eb5'], ['Bb5'], ['Eb5', 'F5']], { repeat: 2 }),
      sec('Chorus 2', [['Ab5', 'Eb5', 'Bb5'], ['Ab5', 'Eb5', 'Bb5'], ['Ab5', 'Eb5', 'Bb5'], ['Ab5', 'Eb5']], { repeat: 2 }),
      sec('Bridge', [...r(2, ['F5'], ['F5'], ['F5'], ['F5']), ['F5'], ['E5'], ['F5'], ['E5'], ['F5'], ['E5'], ['F5'], ['E5']], { repeat: 4 })
    ]
  },
  'pulling-teeth': {
    bpm: 128,
    sections: [
      sec('Intro', r(3, ['Bb5'], ['Ab5'], ['Eb5'])),
      sec('Verse 1', [['Eb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5']]),
      sec('Chorus 1', [['C5'], ['C5'], ['Eb5'], ['C5'], ['Bb5']]),
      sec('Verse 2', [['Eb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5']]),
      sec('Solo', [['Eb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5']]),
      sec('Chorus 2', [['C5'], ['C5'], ['Eb5'], ['C5'], ['Bb5']]),
      sec('Bridge', [['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5'], ['Bb5']]),
      sec('Verse 3', [['Eb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5']])
    ]
  },
  'sassafras-roots': {
    bpm: 180,
    sections: [
      sec('Intro', r(2, ['Db5'], ['Ab5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5']), { repeat: 3 }),
      sec('Verse 1', r(4, ['Ab5'], ['Db5', 'Eb5']), { repeat: 2 }),
      sec('Chorus 1', [['Db5', 'Eb5'], ['Db5', 'Eb5'], ['Db5', 'Ab5'], ['Eb5']], { repeat: 3 }),
      sec('Verse 2', r(4, ['Ab5'], ['Db5', 'Eb5']), { repeat: 2 }),
      sec('Chorus 2', [['Db5', 'Eb5'], ['Db5', 'Eb5'], ['Db5', 'Ab5'], ['Eb5']], { repeat: 3 }),
      sec('Bridge', [['F5'], ['F5'], ['F5'], ['Db5'], ['Eb5']], { repeat: 3 }),
      sec('Verse 3', r(2, ['Ab5'], ['Db5', 'Eb5']), { repeat: 2 }),
      sec('Chorus 3', [['Db5', 'Eb5'], ['Db5', 'Eb5'], ['Db5', 'Ab5'], ['Eb5']], { repeat: 3 }),
      sec('Outro', [['F5'], ['F5'], ['Db5'], ['Eb5'], ['Db5'], ['Ab5']], { repeat: 3 })
    ]
  },
  'coming-clean': {
    bpm: 171,
    sections: [
      sec('Intro', r(2, ['A5'], ['G5'])),
      sec('Verse 1', [['A5'], ['G5'], ['A5'], ['G5'], ['F5'], ['Eb5'], ['F5'], ['Eb5'], ['A5'], ['G5'], ['A5'], ['G5'], ['F5'], ['Eb5'], ['F5'], ['Eb5']]),
      sec('Tag', r(2, ['A5'], ['G5'], ['A5'], ['G5'])),
      sec('Solo', [['A5'], ['G5'], ['A5'], ['G5'], ['F5'], ['Eb5'], ['F5'], ['Eb5']]),
      sec('Verse 2', [['A5'], ['G5'], ['A5'], ['G5'], ['F5'], ['Eb5'], ['F5'], ['Eb5'], ['A5'], ['G5'], ['A5'], ['G5'], ['F5'], ['Eb5'], ['F5'], ['Eb5']]),
      sec('Ending', [['A5'], ['A5'], ['A5'], ['A5']])
    ]
  },
  'in-the-end-green-day': {
    bpm: 137,
    sections: [
      sec('Intro', r(2, ['Ab5'], ['Gb5'])),
      sec('Verse 1', [['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5']]),
      sec('Chorus 1', [['Db5'], ['Eb5'], ['Ab5'], ['F5'], ['Db5'], ['Eb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5']]),
      sec('Verse 2', [['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5']]),
      sec('Chorus 2', [['Db5'], ['Eb5'], ['Ab5'], ['F5'], ['Db5'], ['Eb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5']]),
      sec('Chorus 3', [['Db5'], ['Eb5'], ['Ab5'], ['F5'], ['Db5'], ['Eb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5']]),
      sec('Ending', [['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5'], ['Gb5'], ['Ab5']])
    ]
  },
  'fod': {
    bpm: 170,
    sections: [
      sec('Verse 1', [['Ab5'], ['Gb5'], ['Ab5'], ['Ab5'], ['Gb5'], ['Ab5']]),
      sec('Pre-Chorus 1', [['Eb5'], ['Gb5'], ['Db5'], ['Ab5'], ['Eb5'], ['Gb5'], ['Db5']]),
      sec('Verse 2', [['Ab5'], ['Gb5'], ['Ab5'], ['Ab5'], ['Gb5'], ['Ab5']]),
      sec('Pre-Chorus 2', [['Eb5'], ['Gb5'], ['Db5'], ['Ab5'], ['Eb5'], ['Gb5'], ['Db5']]),
      sec('Chorus 1', [['Db5'], ['C5'], ['Ab5'], ['Db5'], ['C5'], ['Gb5']]),
      sec('Pre-Chorus 3', [['Eb5'], ['Gb5'], ['Db5'], ['Ab5'], ['Eb5'], ['Gb5'], ['Db5']]),
      sec('Chorus 2', [['Db5'], ['C5'], ['Ab5'], ['Db5'], ['C5'], ['Gb5']]),
      sec('Vamp', [['Db5'], ['C5'], ['Ab5'], ['Db5'], ['C5'], ['Gb5']], { repeat: 5 })
    ]
  },
  'are-we-the-waiting': {
    bpm: 69,
    sections: [
      sec('Intro', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']]),
      sec('Verse 1', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']], { repeat: 3 }),
      sec('Pre-Chorus', [['F5'], ['Eb5'], ['Db5']], { repeat: 2 }),
      sec('Chorus 1', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']], { repeat: 2 }),
      sec('Verse 2', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']], { repeat: 3 }),
      sec('Pre-Chorus 2', [['F5'], ['Eb5'], ['Db5']], { repeat: 2 }),
      sec('Outro', [['Ab5'], ['Ab5'], ['Db5'], ['Db5']], { repeat: 5 })
    ]
  },
  'st-jimmy': {
    bpm: 137,
    sections: [
      sec('Intro', [['Ab5'], ['Ab5'], ['Ab5'], ['Ab5']]),
      sec('Verse 1', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Eb5'], ['Db5']]),
      sec('Bridge 1', [['Ab5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 2', [['Ab5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 1', [['Db5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 2 }),
      sec('Bridge 2', [['Ab5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 2 }),
      sec('Verse 3', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Eb5'], ['Db5']]),
      sec('Chorus 2', [['Db5'], ['Ab5'], ['Db5'], ['Eb5']], { repeat: 2 }),
      sec('Bridge 3', [['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['Eb5'], ['Ab5'], ['Eb5'], ['B5'], ['D5']], { repeat: 2 }),
      sec('Solo', [['Ab5'], ['Db5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 2 }),
      sec('Outro', [['Db5'], ['Ab5'], ['Db5'], ['Eb5'], ['Ab5']], { repeat: 2 })
    ]
  },
  'give-me-novacaine': {
    bpm: 77,
    sections: [
      sec('Intro', [['Ab5'], ['F5'], ['Bb5'], ['Eb5']]),
      sec('Verse 1', [['Ab5'], ['F5'], ['Bb5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 1', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['F5'], ['B5'], ['Eb5']]),
      sec('Bridge', [['Ab5'], ['F5'], ['Bb5'], ['Eb5']]),
      sec('Verse 2', [['Ab5'], ['F5'], ['Bb5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 2', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['F5'], ['B5'], ['Eb5']]),
      sec('Solo', [['F5'], ['Ab5'], ['F5'], ['Ab5'], ['F5'], ['Ab5'], ['B5'], ['Eb5']]),
      sec('Chorus 3', [['Db5'], ['Ab5'], ['Db5'], ['Ab5'], ['Db5'], ['F5'], ['B5'], ['Eb5']]),
      sec('Outro', [['Ab5'], ['F5'], ['Bb5'], ['Eb5'], ['Ab5']])
    ]
  },
  'shes-a-rebel': {
    bpm: 154,
    sections: [
      sec('Chorus 1', r(2, ['Gb5'], ['Gb5'], ['Gb5'], ['Db5'], ['B5'], ['Gb5'], ['Gb5'], ['Gb5'], ['Db5'], ['B5'])),
      sec('Verse 1', r(2, ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5'])),
      sec('Verse 2', r(2, ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5'])),
      sec('Bridge', [['Eb5'], ['Bb5'], ['B5'], ['Gb5'], ['B5'], ['Bb5'], ['Eb5'], ['E5'], ['Db5'], ['Bb5'], ['Ab5'], ['B5'], ['Gb5'], ['Db5']]),
      sec('Solo', [['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5']], { repeat: 2 }),
      sec('Bridge 2', [['Eb5'], ['Bb5'], ['B5'], ['Gb5'], ['B5'], ['Bb5'], ['Eb5'], ['E5'], ['Db5'], ['Bb5'], ['Ab5'], ['B5'], ['Gb5'], ['Db5']]),
      sec('Chorus 2', [['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5']], { repeat: 4 }),
      sec('Outro', [['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Gb5'], ['B5'], ['Db5'], ['B5'], ['Gb5']])
    ]
  },
  'extraordinary-girl': {
    bpm: 138,
    sections: [
      sec('Intro', r(2, ['A'], ['Dm'])),
      sec('Verse 1', [['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['G'], ['A'], ['A'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['G'], ['A'], ['A']]),
      sec('Chorus 1', [['F#m'], ['E'], ['D'], ['E'], ['F#m'], ['E'], ['D'], ['E'], ['D'], ['E'], ['D'], ['Dm']]),
      sec('Interlude', r(2, ['A'], ['Dm'])),
      sec('Verse 2', [['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['G'], ['A'], ['A'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['G'], ['A'], ['A']]),
      sec('Chorus 2', [['F#m'], ['E'], ['D'], ['E'], ['F#m'], ['E'], ['D'], ['E'], ['D'], ['E'], ['D'], ['Dm']]),
      sec('Bridge', [...r(2, ['A'], ['Dm'], ['A'], ['Dm']), ['A'], ['G'], ['A'], ['A']]),
      sec('Chorus 3', [...r(3, ['D'], ['E']), ['D'], ['Dm']]),
      sec('Outro', r(2, ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm'], ['A'], ['Dm']))
    ]
  },
  'letterbomb': {
    bpm: 179,
    sections: [
      sec('Intro', [['E5'], ['G#5'], ['C#5'], ['A5']]),
      sec('Verse 1', [['E5'], ['A5'], ['F#5'], ['A5'], ['E5'], ['G#5'], ['C#5'], ['G#5'], ['C#5'], ['A5'], ['F#5'], ['B5'], ['A5'], ['B5']]),
      sec('Verse 2', [['E5'], ['A5'], ['F#5'], ['A5'], ['E5'], ['G#5'], ['C#5'], ['G#5'], ['C#5'], ['A5'], ['F#5'], ['B5'], ['A5'], ['B5']]),
      sec('Pre-Chorus', [['A5'], ['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['A5'], ['B5'], ['B5'], ['E5'], ['B5'], ['E5'], ['B5']]),
      sec('Chorus 1', [['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['A5'], ['C5'], ['E5'], ['B5'], ['A5'], ['F#5'], ['A5']]),
      sec('Bridge', [['E5'], ['D#5'], ['E5'], ['D#5'], ['B5'], ['D#5'], ['E5'], ['D#5'], ['B5'], ['E5'], ['G#5'], ['C#5'], ['A5']]),
      sec('Solo', [['E5'], ['G#5'], ['C#5'], ['A5']], { repeat: 2 }),
      sec('Pre-Chorus 2', [['A5'], ['A5'], ['B5'], ['B5'], ['E5'], ['B5'], ['E5'], ['B5']]),
      sec('Chorus 2', [['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['E5'], ['B5'], ['A5'], ['A5'], ['C5'], ['E5'], ['B5'], ['A5'], ['F#5'], ['A5']]),
      sec('Outro', [...r(3, ['E5'], ['G#5'], ['C#5'], ['A5']), ...r(4, ['E5'])])
    ]
  },
  'homecoming': {
    bpm: 123,
    sections: [
      sec('Part I Intro', [['A'], ['E'], ['D'], ['A']], { repeat: 2 }),
      sec('Part I Verse 1', [['A'], ['E'], ['D'], ['A']], { repeat: 4 }),
      sec('Part I Pre-Chorus', [['E'], ['A'], ['D'], ['A'], ['E']]),
      sec('Part I Chorus 1', [['F#5'], ['E5'], ['A5']], { repeat: 4 }),
      sec('Part II Intro', [['A5'], ['D5'], ['A5'], ['G5'], ['D5']], { repeat: 4 }),
      sec('Part II Chorus', [['A5'], ['D5'], ['A5'], ['G5'], ['A5']]),
      sec('Part II Verse', [['D'], ['G'], ['D'], ['G'], ['A']], { repeat: 2 }),
      sec('Part II Bridge', [['D'], ['A'], ['G'], ['A'], ['D']], { repeat: 4 }),
      sec('Part II Verse 2', [['C5'], ['A5']], { repeat: 4 }),
      sec('Part III', [['D'], ['A'], ['G'], ['A']], { repeat: 4 }),
      sec('Part IV Intro', [['D'], ['E']], { repeat: 2 }),
      sec('Part IV', [['A'], ['D'], ['A'], ['E']], { repeat: 3 }),
      sec('Part IV Tag', [['G'], ['A']], { repeat: 3 }),
      sec('Part V Intro', [['D'], ['E'], ['G'], ['A'], ['D']]),
      sec('Part V Verse', [['D'], ['A'], ['G'], ['D']], { repeat: 4 }),
      sec('Part V Outro', [['D'], ['A'], ['G'], ['D']], { repeat: 4 })
    ]
  },
  'on-a-plain': {
    bpm: 133,
    sections: [
      sec('Intro', r(2, ['D5'], ['G5'], ['F5'], ['E5'])),
      sec('Verse 1', [...r(2, ['D5'], ['G5'], ['F5'], ['E5'], ['F5'], ['E5'], ['D5'], ['D5']), ['D5'], ['C5'], ['B5'], ['A5'], ...r(2, ['D5'], ['G5'], ['F5'], ['E5'], ['F5'], ['E5'], ['D5'], ['D5'])]),
      sec('Chorus 1', r(2, ['D5'], ['G5'], ['Bb5'], ['D5'])),
      sec('Verse 2', [...r(2, ['D5'], ['G5'], ['F5'], ['E5'], ['F5'], ['E5'], ['D5'], ['D5']), ['F5'], ['E5'], ['A5'], ['G5']]),
      sec('Chorus 2', r(2, ['D5'], ['G5'], ['Bb5'], ['D5'])),
      sec('Outro', r(2, ['D5'], ['G5'], ['F5'], ['E5']))
    ]
  },
  'polly': {
    bpm: 120,
    sections: [
      sec('Intro', r(2, ['Em'], ['G'], ['D'], ['C'])),
      sec('Verse 1', r(4, ['Em'], ['G'], ['D'], ['C'])),
      sec('Chorus 1', r(4, ['D'], ['C'], ['G'], ['Bb'])),
      sec('Interlude', r(2, ['Em'], ['G'], ['D'], ['C'])),
      sec('Verse 2', r(4, ['Em'], ['G'], ['D'], ['C'])),
      sec('Chorus 2', r(4, ['D'], ['C'], ['G'], ['Bb'])),
      sec('Outro', r(2, ['Em'], ['G'], ['D'], ['C']))
    ]
  },
  'pennyroyal-tea': {
    bpm: 113,
    sections: [
      sec('Intro', [['Ab5'], ['Ab5'], ['Gb5'], ['Gb5']]),
      sec('Verse 1', r(2, ['Ab5'], ['Ab5'], ['Gb5'], ['Gb5'])),
      sec('Chorus 1', [['B5'], ['Db5'], ['A5'], ['A5']], { repeat: 4 }),
      sec('Verse 2', r(2, ['Ab5'], ['Ab5'], ['Gb5'], ['Gb5'])),
      sec('Chorus 2', [['B5'], ['Db5'], ['A5'], ['A5']], { repeat: 4 }),
      sec('Solo', [['B5'], ['Db5'], ['A5'], ['A5']], { repeat: 4 }),
      sec('Verse 3', r(2, ['Ab5'], ['Ab5'], ['Gb5'], ['Gb5'])),
      sec('Chorus 3', [['B5'], ['Db5'], ['A5'], ['A5']], { repeat: 4 }),
      sec('Outro', [['Ab5'], ['Ab5'], ['Gb5'], ['Gb5']])
    ]
  },
  'dumb': {
    bpm: 114,
    sections: [
      sec('Verse 1', r(2, ['Eb5'], ['Ab5'], ['Gb5'], ['B5'])),
      sec('Chorus 1', [['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5']]),
      sec('Verse 2', r(2, ['Eb5'], ['Ab5'], ['Gb5'], ['B5'])),
      sec('Chorus 2', [['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5']]),
      sec('Bridge', [['Bb5'], ['Bb5'], ['B5'], ['B5'], ['Bb5'], ['Bb5'], ['B5'], ['B5']]),
      sec('Verse 3', r(2, ['Eb5'], ['Ab5'], ['Gb5'], ['B5'])),
      sec('Chorus 3', [['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5'], ['Eb5'], ['Gb5']]),
      sec('Coda', [['Gb5'], ['B5'], ['Eb5'], ['Eb5']])
    ]
  },
  'something-in-the-way': {
    bpm: 80,
    sections: [
      sec('Intro', [['F5'], ['F5'], ['Db5'], ['Db5']]),
      sec('Verse 1', r(8, ['F5'], ['Db5'])),
      sec('Chorus 1', r(4, ['F5'], ['Db5'], ['F5'], ['Db5'])),
      sec('Verse 2', r(8, ['F5'], ['Db5'])),
      sec('Chorus 2', r(8, ['F5'], ['Db5'], ['F5'], ['Db5'])),
      sec('Coda', [['F5'], ['Db5'], ['F5'], ['Db5'], ['F5']])
    ]
  },
  'lake-of-fire': {
    bpm: 74,
    note: 'The Nirvana Unplugged recording is in Eb tuning. This chart is written in standard tuning.',
    sections: [
      sec('Intro', [['F#m'], ['E'], ['A'], ['F#m'], ['B'], ['A'], ['F#m'], ['E'], ['A'], ['B'], ['E'], ['A']]),
      sec('Chorus 1', [['F#m'], ['E'], ['A'], ['F#m'], ['B'], ['A'], ['F#m'], ['E'], ['A'], ['B'], ['E'], ['A'], ['F#m'], ['E'], ['A'], ['F#m']]),
      sec('Verse 1', [['C#m'], ['A'], ['C#m'], ['G#m'], ['C#m'], ['A'], ['B'], ['C#m']], { repeat: 2 }),
      sec('Chorus 2', [['F#m'], ['E'], ['A'], ['F#m'], ['B'], ['A'], ['F#m'], ['E'], ['A'], ['B'], ['E'], ['A'], ['F#m'], ['E'], ['A'], ['F#m']]),
      sec('Verse 2', [['C#m'], ['A'], ['C#m'], ['G#m'], ['C#m'], ['A'], ['B'], ['C#m']], { repeat: 2 }),
      sec('Chorus 3', [['F#m'], ['E'], ['A'], ['F#m'], ['B'], ['A'], ['F#m'], ['E'], ['A'], ['B'], ['E'], ['A'], ['F#m'], ['E'], ['A'], ['F#m']])
    ]
  },
  'plateau': {
    bpm: 86,
    note: 'The Nirvana Unplugged recording is in Eb tuning. This chart is written in standard tuning.',
    sections: [
      sec('Intro', [['F#'], ['A'], ['E'], ['F#'], ['A'], ['E'], ['F#'], ['A'], ['E'], ['F#'], ['A'], ['E']]),
      sec('Verse 1', [['F#'], ['A'], ['E'], ['F#'], ['A'], ['E'], ['F#'], ['A'], ['E']], { repeat: 2 }),
      sec('Chorus 1', [['F#'], ['A'], ['E'], ['F#'], ['A'], ['F#'], ['A'], ['E'], ['F#'], ['A'], ['E']]),
      sec('Bridge', [['F#'], ['A'], ['E'], ['F#'], ['A'], ['E']]),
      sec('Verse 2', [['F#'], ['A'], ['E'], ['F#'], ['A'], ['E'], ['F#'], ['A'], ['E']], { repeat: 2 }),
      sec('Chorus 2', [['F#'], ['A'], ['E'], ['F#'], ['A'], ['F#'], ['A'], ['E'], ['F#'], ['A'], ['E']]),
      sec('Outro', [['A'], ['D'], ['C'], ['A'], ['F'], ['C']], { repeat: 2 })
    ]
  },
  'where-did-you-sleep-last-night': {
    bpm: 72,
    note: 'The Nirvana Unplugged recording is in Eb tuning. This chart is written in standard tuning.',
    sections: [
      sec('Intro', [['Em'], ['A'], ['G'], ['B7'], ['Em'], ['A'], ['G'], ['B7']]),
      sec('Verse 1', [['Em'], ['A'], ['G'], ['B7'], ['Em'], ['Em'], ['A'], ['G'], ['B7'], ['Em']], { repeat: 2 }),
      sec('Chorus 1', [['Em'], ['A'], ['G'], ['B7'], ['Em']]),
      sec('Verse 2', [['Em'], ['A'], ['G'], ['B7'], ['Em'], ['Em'], ['A'], ['G'], ['B7'], ['Em']], { repeat: 2 }),
      sec('Chorus 2', [['Em'], ['A'], ['G'], ['B7'], ['Em']]),
      sec('Interlude', [['Em'], ['A'], ['G'], ['B7'], ['Em'], ['A'], ['G'], ['B7']]),
      sec('Verse 3', [['Em'], ['A'], ['G'], ['B7'], ['Em'], ['Em'], ['A'], ['G'], ['B7'], ['Em']], { repeat: 2 }),
      sec('Outro', [['Em'], ['A'], ['G'], ['B7'], ['Em'], ['Em'], ['A'], ['G'], ['B7'], ['Em'], ['Em']], { repeat: 2 })
    ]
  },
  'dont-tread-on-me': {
    bpm: 104,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5']]),
      sec('Riff', [['E5'], ['G5'], ['E5'], ['F5'], ['F#5'], ['G5'], ['G#5'], ['A5']]),
      sec('Verse 1', [['E5'], ['E5'], ['E5'], ['F5'], ['F#5'], ['G5'], ['G#5'], ['A5'], ['Bb5'], ['Bb5']], { repeat: 2 }),
      sec('Chorus 1', [['E5'], ['G5'], ['A5'], ['Bb5']], { repeat: 2 }),
      sec('Solo', [['E5'], ['G5'], ['E5'], ['F5'], ['F#5'], ['G5'], ['G#5'], ['A5']], { repeat: 2 }),
      sec('Verse 2', [['E5'], ['E5'], ['E5'], ['F5'], ['F#5'], ['G5'], ['G#5'], ['A5'], ['Bb5'], ['Bb5']], { repeat: 2 }),
      sec('Chorus 2', [['E5'], ['G5'], ['A5'], ['Bb5']], { repeat: 2 }),
      sec('Outro', [['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5']])
    ]
  },
  'through-the-never': {
    bpm: 188,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['A5'], ['Bb5'], ['E5'], ['E5'], ['F#5'], ['G5'], ['A5'], ['Bb5'], ['A5'], ['G5'], ['F5'], ['E5'], ['D5'], ['F5']], { repeat: 2 }),
      sec('Verse 1', [['E5'], ['A5'], ['Bb5'], ['E5']], { repeat: 8 }),
      sec('Chorus 1', [['E5'], ['F#5']], { repeat: 8 }),
      sec('Verse 2', [['E5'], ['A5'], ['Bb5'], ['E5']], { repeat: 8 }),
      sec('Chorus 2', [['E5'], ['F#5']], { repeat: 8 }),
      sec('Solo', [['C5'], ['G5'], ['Bb5']], { repeat: 8 }),
      sec('Bridge', [['E5'], ['F5'], ['F#5'], ['G5'], ['G#5']], { repeat: 4 }),
      sec('Coda', [['E5'], ['F5'], ['F#5'], ['G5'], ['G#5']], { repeat: 2 }),
      sec('Outro', [['E5'], ['E5'], ['A5'], ['Bb5']], { repeat: 4 })
    ]
  },
  'of-wolf-and-man': {
    bpm: 116,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['E5'], ['E5']], { repeat: 2 }),
      sec('Riff', [['F5'], ['E5'], ['B5'], ['Bb5']], { repeat: 2 }),
      sec('Verse 1', [['F5'], ['E5'], ['B5'], ['Bb5']], { repeat: 4 }),
      sec('Chorus 1', [['E5', 'F5', 'F#5', 'G5'], ['E5', 'F5', 'F#5', 'G#5']], { repeat: 4 }),
      sec('Verse 2', [['F5'], ['E5'], ['B5'], ['Bb5']], { repeat: 4 }),
      sec('Chorus 2', [['E5', 'F5', 'F#5', 'G5'], ['E5', 'F5', 'F#5', 'G#5']], { repeat: 4 }),
      sec('Interlude', [['E5', 'F5', 'F#5', 'G5'], ['E5'], ['F5']], { repeat: 4 }),
      sec('Solo', [['F5'], ['E5'], ['B5'], ['Bb5']], { repeat: 4 }),
      sec('Chorus 3', [['E5', 'F5', 'F#5', 'G5'], ['E5', 'F5', 'F#5', 'G#5']], { repeat: 4 }),
      sec('Outro', [['F5'], ['E5'], ['B5'], ['Bb5']])
    ]
  },
  'cyanide': {
    bpm: 132,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['F5'], ['E5']], { repeat: 4 }),
      sec('Verse 1', [['E5'], ['E5'], ['F5'], ['E5']], { repeat: 6 }),
      sec('Pre-Chorus 1', [['G5'], ['Bb5'], ['F#5'], ['A5']], { repeat: 2 }),
      sec('Chorus 1', [['E5'], ['A5'], ['E5'], ['B5']], { repeat: 4 }),
      sec('Verse 2', [['E5'], ['E5'], ['F5'], ['E5']], { repeat: 6 }),
      sec('Pre-Chorus 2', [['G5'], ['Bb5'], ['F#5'], ['A5']], { repeat: 2 }),
      sec('Chorus 2', [['E5'], ['A5'], ['E5'], ['B5']], { repeat: 4 }),
      sec('Bridge', [['E5'], ['D5'], ['A5'], ['E5']], { repeat: 4 }),
      sec('Solo', [['E5'], ['A5'], ['G5'], ['D5']], { repeat: 4 }),
      sec('Harmony', [['E5'], ['B5'], ['A5'], ['G5']], { repeat: 2 }),
      sec('Chorus 3', [['E5'], ['A5'], ['E5'], ['B5']], { repeat: 4 }),
      sec('Outro', [['E5'], ['E5'], ['F5'], ['E5']], { repeat: 4 })
    ]
  },
  'people-of-the-sun': {
    bpm: 94,
    sections: [
      sec('Intro', [['A5'], ['C5'], ['D5'], ['A5'], ['C5'], ['D5']]),
      sec('Verse 1', [['A5'], ['C5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Chorus 1', [['G5'], ['G5'], ['G5'], ['F5']], { repeat: 3 }),
      sec('Verse 2', [['A5'], ['C5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Interlude', [['A5'], ['C5'], ['D5'], ['A5'], ['C5'], ['D5']]),
      sec('Chorus 2', [['G5'], ['G5'], ['G5'], ['F5']], { repeat: 3 }),
      sec('Outro', [['A5'], ['C5'], ['D5'], ['C5']], { repeat: 4 })
    ]
  },
  'vietnow': {
    bpm: 108,
    sections: [
      sec('Intro', [['F#5'], ['A5'], ['E5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['F#5'], ['A5'], ['E5'], ['A5']], { repeat: 4 }),
      sec('Chorus 1', [['F#5'], ['A5'], ['E5'], ['B5']], { repeat: 4 }),
      sec('Verse 2', [['F#5'], ['A5'], ['E5'], ['A5']], { repeat: 4 }),
      sec('Chorus 2', [['F#5'], ['A5'], ['E5'], ['B5']], { repeat: 4 }),
      sec('Bridge', [['B5'], ['B5'], ['B5'], ['B5'], ['B5'], ['B5'], ['E5'], ['E5']]),
      sec('Interlude', [['E5'], ['A5'], ['E5'], ['A5'], ['E5'], ['A5'], ['E5'], ['A5']]),
      sec('Outro', [['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5']])
    ]
  },
  'bullet-in-the-head': {
    bpm: 84,
    sections: [
      sec('Intro', [['E5'], ['E5'], ['E5'], ['E5']], { repeat: 2 }),
      sec('Verse 1', [['E5'], ['E5'], ['E5'], ['E5']], { repeat: 4 }),
      sec('Chorus 1', [['E5'], ['A5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Solo', [['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5'], ['E5']]),
      sec('Chorus 2', [['E5'], ['A5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Verse 2', [['E5'], ['E5'], ['E5'], ['E5']], { repeat: 4 }),
      sec('Chorus 3', [['E5'], ['A5'], ['G5'], ['A5']], { repeat: 4 }),
      sec('Outro', [['E5'], ['E5'], ['E5'], ['E5']], { repeat: 2 })
    ]
  },
  'take-the-power-back': {
    bpm: 106,
    sections: [
      sec('Intro', [['F#5'], ['F5'], ['E5'], ['Eb5'], ['F#5'], ['F5'], ['E5'], ['Eb5']]),
      sec('Riff', [['D5'], ['C5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['C5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Chorus 1', [['D5'], ['C5'], ['C#5'], ['D5']], { repeat: 4 }),
      sec('Verse 2', [['D5'], ['C5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Solo', [['D5'], ['C5'], ['C#5'], ['D5']], { repeat: 4 }),
      sec('Breakdown', [['C5'], ['C#5'], ['D5'], ['Eb5']], { repeat: 4 }),
      sec('Bridge', [['D5'], ['D5'], ['D5'], ['D5']], { repeat: 2 }),
      sec('Outro', [['D5'], ['C5'], ['D5'], ['C5']], { repeat: 4 }),
      sec('Ending', [['D5']])
    ]
  },
  'renegades-of-funk': {
    bpm: 124,
    sections: [
      sec('Intro', [['D5'], ['F5'], ['G5'], ['D5'], ['F5'], ['G5'], ['D5'], ['F5'], ['G5'], ['D5'], ['F5'], ['G5']]),
      sec('Verse 1', [['D5'], ['G5'], ['D5'], ['G5']], { repeat: 4 }),
      sec('Chorus 1', [['D5'], ['G5'], ['D5'], ['G5']], { repeat: 3 }),
      sec('Verse 2', [['D5'], ['G5'], ['D5'], ['G5']], { repeat: 4 }),
      sec('Chant', [['D5'], ['D5'], ['D5'], ['D5']]),
      sec('Verse 3', [['D5'], ['G5'], ['D5'], ['G5']], { repeat: 4 }),
      sec('Chorus 2', [['D5'], ['G5'], ['D5'], ['G5']], { repeat: 3 }),
      sec('Special', [['G5'], ['A5']], { repeat: 3 }),
      sec('Break', [['D5'], ['D5'], ['D5'], ['D5']]),
      sec('Chorus 3', [['D5'], ['G5'], ['D5'], ['G5']], { repeat: 4 })
    ]
  },
  'how-i-could-just-kill-a-man': {
    bpm: 96,
    sections: [
      sec('Intro', [['D5'], ['F5'], ['G5'], ['F5'], ['D5'], ['F5'], ['G5'], ['F5']]),
      sec('Verse 1', [['D5'], ['D5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('Chorus 1', [['D5'], ['F5'], ['G5'], ['F5']], { repeat: 4 }),
      sec('Verse 2', [['D5'], ['D5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('Chorus 2', [['D5'], ['F5'], ['G5'], ['F5']], { repeat: 4 }),
      sec('Interlude', [['D5'], ['A5'], ['D5'], ['A5'], ['D5'], ['A5'], ['D5'], ['A5']]),
      sec('Verse 3', [['D5'], ['D5'], ['D5'], ['D5']], { repeat: 4 }),
      sec('Outro', [['D5'], ['F5'], ['G5'], ['F5']], { repeat: 3 })
    ]
  },
  'microphone-fiend': {
    bpm: 90,
    sections: [
      sec('Intro', [['F#5'], ['F#5'], ['E5'], ['F#5'], ['F#5'], ['E5']]),
      sec('Verse 1', [['F#5'], ['F#5'], ['E5'], ['F#5']], { repeat: 4 }),
      sec('Pre-Chorus 1', [['E5'], ['E5'], ['E5'], ['E5']]),
      sec('Chorus 1', [['E5'], ['E5'], ['E5'], ['E5']], { repeat: 2 }),
      sec('Verse 2', [['F#5'], ['F#5'], ['E5'], ['F#5']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['E5'], ['E5'], ['E5'], ['E5']]),
      sec('Chorus 2', [['E5'], ['E5'], ['E5'], ['E5']], { repeat: 2 }),
      sec('Solo', [['F#5'], ['F#5'], ['E5'], ['F#5']], { repeat: 3 }),
      sec('Outro', [['E5'], ['E5'], ['E5'], ['E5']])
    ]
  },
  'check-my-brain': {
    bpm: 114,
    sections: [
      sec('Intro', [['F5'], ['Eb5'], ['F5'], ['Eb5']], { repeat: 3 }),
      sec('Verse 1', [['F5'], ['Eb5'], ['F5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 1', [['F5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Bb5'], ['C5']], { repeat: 3 }),
      sec('Verse 2', [['F5'], ['Eb5'], ['F5'], ['Eb5']], { repeat: 4 }),
      sec('Chorus 2', [['F5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Bb5'], ['C5']], { repeat: 3 }),
      sec('Bridge', [['Db5'], ['G5'], ['Gb5'], ['F5']], { repeat: 4 }),
      sec('Chorus 3', [['F5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Bb5'], ['C5']], { repeat: 3 }),
      sec('Outro', [['F5'], ['Eb5'], ['F5'], ['Eb5']], { repeat: 2 })
    ]
  },
  'angry-chair': {
    bpm: 107,
    sections: [
      sec('Intro', [['Eb5'], ['D5'], ['G5'], ['Eb5']], { repeat: 4 }),
      sec('Verse 1', [['Eb5'], ['D5'], ['G5'], ['Eb5']], { repeat: 4 }),
      sec('Pre-Chorus 1', [['E5'], ['E5'], ['E5'], ['E5'], ['D#5'], ['G#5']], { repeat: 2 }),
      sec('Chorus 1', [['A5'], ['B5'], ['F#5'], ['G5'], ['A5'], ['B5'], ['Eb5'], ['E5']], { repeat: 2 }),
      sec('Verse 2', [['Eb5'], ['D5'], ['G5'], ['Eb5']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['E5'], ['E5'], ['E5'], ['E5'], ['D#5'], ['G#5']], { repeat: 2 }),
      sec('Chorus 2', [['A5'], ['B5'], ['F#5'], ['G5'], ['A5'], ['B5'], ['Eb5'], ['E5']], { repeat: 2 }),
      sec('Verse 3', [['Eb5'], ['D5'], ['G5'], ['Eb5']], { repeat: 3 }),
      sec('Outro', [['E5'], ['E5'], ['E5'], ['E5'], ['D#5'], ['G#5']], { repeat: 2 })
    ]
  },
  'rotten-apple': {
    bpm: 72,
    sections: [
      sec('Intro', [['D5'], ['E5'], ['D5'], ['D5'], ['E5'], ['D5'], ['B5'], ['A5'], ['E5'], ['Ab5'], ['A5'], ['B5']]),
      sec('Verse 1', [['D5'], ['E5'], ['D5'], ['B5'], ['A5'], ['E5'], ['Ab5'], ['A5'], ['B5']], { repeat: 4 }),
      sec('Chorus 1', [['B5'], ['Db5'], ['D5'], ['D5'], ['C5'], ['B5'], ['Db5'], ['D5']], { repeat: 2 }),
      sec('Verse 2', [['D5'], ['E5'], ['D5'], ['B5'], ['A5'], ['E5'], ['Ab5'], ['A5'], ['B5']], { repeat: 4 }),
      sec('Chorus 2', [['B5'], ['Db5'], ['D5'], ['D5'], ['C5'], ['B5'], ['Db5'], ['D5']], { repeat: 2 }),
      sec('Outro', [['D5'], ['E5'], ['D5'], ['B5'], ['A5'], ['E5'], ['Ab5'], ['A5'], ['B5']], { repeat: 2 })
    ]
  },
  'i-e-a-i-a-i-o': {
    bpm: 133,
    sections: [
      sec('Intro', [['C5'], ['C5'], ['C5'], ['C5']]),
      sec('Interlude', [['C5'], ['C5'], ['Eb5'], ['D5']]),
      sec('Verse 1', [['C5'], ['C5'], ['C5'], ['C5']], { repeat: 2 }),
      sec('Chorus 1', [['C5'], ['C5'], ['Eb5'], ['D5'], ['F5'], ['Eb5'], ['D5']], { repeat: 2 }),
      sec('Verse 2', [['C5'], ['C5'], ['C5'], ['C5']], { repeat: 2 }),
      sec('Bridge', [['C5'], ['C5'], ['Eb5'], ['F5']], { repeat: 2 }),
      sec('Chorus 2', [['C5'], ['C5'], ['Eb5'], ['D5'], ['F5'], ['Eb5'], ['D5']], { repeat: 2 }),
      sec('Outro', [['C5'], ['C5'], ['Eb5'], ['D5']])
    ]
  },
  'hypnotize-soad': {
    bpm: 76,
    sections: [
      sec('Intro', [['F#5'], ['F#5'], ['F#5'], ['F#5'], ['F#5'], ['F#5'], ['F#5'], ['F#5']]),
      sec('Verse 1', [['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5']]),
      sec('Chorus 1', [['F#5'], ['D5'], ['E5'], ['A5'], ['C#5']], { repeat: 3 }),
      sec('Verse 2', [['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['D5'], ['F#5'], ['F#5']]),
      sec('Chorus 2', [['F#5'], ['D5'], ['E5'], ['A5'], ['C#5']], { repeat: 3 }),
      sec('Interlude', [['F#5'], ['F#5'], ['F#5'], ['F#5']]),
      sec('Outro', [['F#5'], ['F#5'], ['F#5'], ['F#5']])
    ]
  },
  'atwa': {
    bpm: 88,
    sections: [
      sec('Intro', [['F5'], ['Eb5'], ['G5'], ['Ab5'], ['Bb5'], ['F5'], ['Eb5'], ['G5'], ['Ab5'], ['Bb5']]),
      sec('Chorus 1', [['F5'], ['F5'], ['F5'], ['F5']], { repeat: 2 }),
      sec('Verse 1', [['F5'], ['Eb5'], ['G5'], ['Ab5'], ['Bb5'], ['F5'], ['Eb5'], ['G5'], ['Ab5'], ['Bb5']]),
      sec('Verse 2', [['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['Gb5']]),
      sec('Bridge', [['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5'], ['F5']]),
      sec('Solo', [['F5'], ['Eb5'], ['G5'], ['Ab5'], ['Bb5'], ['F5'], ['Eb5'], ['G5']]),
      sec('Outro', [['F5'], ['Eb5'], ['G5'], ['Ab5'], ['Bb5'], ['Ab5'], ['G5'], ['F5'], ['F5'], ['Eb5'], ['G5'], ['Ab5'], ['Bb5'], ['F5'], ['G5'], ['F5']])
    ]
  },
  'minerva': {
    bpm: 124,
    sections: [
      sec('Intro', [['Db5'], ['Db5'], ['Db5'], ['Db5']]),
      sec('Riff 1', [['Db5'], ['Db5'], ['Db5'], ['Db5'], ['Db5'], ['Db5'], ['Db5'], ['Db5']]),
      sec('Verse 1', [['Db5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 1', [['Gb5'], ['Eb5'], ['Db5']], { repeat: 4 }),
      sec('Riff 2', [['Db5'], ['Db5'], ['Db5'], ['Db5'], ['Db5'], ['Db5'], ['Db5'], ['Db5']]),
      sec('Verse 2', [['Db5'], ['Gb5'], ['Db5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 2', [['Gb5'], ['Eb5'], ['Db5']], { repeat: 4 }),
      sec('Clean Riff', [['Db5'], ['Gb5'], ['Db5'], ['Gb5'], ['Db5'], ['Gb5'], ['Db5'], ['Gb5']]),
      sec('Riff 3', [['Db5'], ['Db5'], ['Db5'], ['Db5']], { repeat: 4 }),
      sec('Chorus 3', [['Gb5'], ['Eb5'], ['Db5']], { repeat: 4 }),
      sec('Outro', [['Db5'], ['Db5'], ['Db5'], ['Db5']], { repeat: 3 })
    ]
  },
  '7-words': {
    bpm: 125,
    sections: [
      sec('Intro', [['E5'], ['F5'], ['E5'], ['F5'], ['E5'], ['F5'], ['E5'], ['F5']]),
      sec('Verse 1', [['E5'], ['F5'], ['E5'], ['F5']], { repeat: 4 }),
      sec('Chorus 1', [['E5'], ['F5'], ['E5'], ['Bb5']], { repeat: 4 }),
      sec('Verse 2', [['E5'], ['F5'], ['E5'], ['F5']], { repeat: 4 }),
      sec('Chorus 2', [['E5'], ['F5'], ['E5'], ['Bb5']], { repeat: 4 }),
      sec('Bridge', [['F5'], ['F5'], ['F5'], ['F5']]),
      sec('Slide', [['D5'], ['E5'], ['Bb5'], ['A5'], ['D5'], ['E5'], ['Bb5'], ['A5']]),
      sec('Outro', [['E5'], ['F5'], ['E5'], ['Bb5'], ['E5'], ['F5'], ['E5'], ['Bb5']]),
      sec('Ending', [['F#5'], ['Db5'], ['F5']])
    ]
  },
  'its-a-long-way-to-the-top': {
    bpm: 136,
    note: 'Original guitars are tuned down half a step. This chart is written in standard tuning.',
    sections: [
      sec('Intro', [['Bb5'], ['Bb5'], ['Bb5'], ['Bb5'], ['Bb5'], ['Bb5'], ['Bb5'], ['Bb5']]),
      sec('Verse 1', [['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5']], { repeat: 2 }),
      sec('Pre-Chorus', [['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5']]),
      sec('Chorus 1', [['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Ab5'], ['Eb5'], ['Bb5']], { repeat: 2 }),
      sec('Solo', [['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5']], { repeat: 2 }),
      sec('Verse 2', [['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5']], { repeat: 2 }),
      sec('Chorus 2', [['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Ab5'], ['Eb5'], ['Bb5'], ['Eb5'], ['Ab5'], ['Eb5'], ['Bb5']]),
      sec('Outro', [['Bb5'], ['Bb5'], ['Bb5'], ['Bb5'], ['Bb5'], ['Bb5'], ['Bb5'], ['Bb5']])
    ]
  },
  'gone-away-ffdp': {
    bpm: 76,
    sections: [
      sec('Intro', [['Cm'], ['Bb5'], ['Fm'], ['Cm'], ['Cm'], ['Bb5'], ['Fm'], ['Cm']]),
      sec('Verse 1', [['Cm'], ['Bb5'], ['Fm'], ['Cm']], { repeat: 4 }),
      sec('Chorus 1', [['Cm'], ['Eb5'], ['Bb5'], ['Fm'], ['Cm'], ['Eb5'], ['Bb5'], ['Fm']]),
      sec('Verse 2', [['Cm'], ['Bb5'], ['Fm'], ['Cm']], { repeat: 4 }),
      sec('Chorus 2', [['Cm'], ['Eb5'], ['Bb5'], ['Fm'], ['Cm'], ['Eb5'], ['Bb5'], ['Fm']]),
      sec('Bridge', [['Cm'], ['Ab5'], ['Bb5'], ['Cm'], ['Cm'], ['Ab5'], ['Bb5'], ['Cm']]),
      sec('Chorus 3', [['Cm'], ['Eb5'], ['Bb5'], ['Fm'], ['Cm'], ['Eb5'], ['Bb5'], ['Fm']]),
      sec('Outro', [['Cm'], ['Bb5'], ['Fm'], ['Cm'], ['Cm'], ['Bb5'], ['Fm'], ['Cm']])
    ]
  },
  'house-of-the-rising-sun-ffdp': {
    bpm: 77,
    sections: [
      sec('Intro', [['Em'], ['G'], ['A'], ['C'], ['Em'], ['G'], ['B7'], ['Em'], ['G'], ['A'], ['C'], ['Em'], ['B7'], ['Em']], { repeat: 2 }),
      sec('Verse 1', [['Em'], ['G'], ['A'], ['C'], ['Em'], ['G'], ['B7'], ['Em'], ['G'], ['A'], ['C'], ['Em'], ['B7'], ['Em']]),
      sec('Solo', [['Em'], ['G'], ['A'], ['C'], ['Em'], ['G'], ['B7'], ['Em'], ['G'], ['A'], ['C'], ['Em'], ['B7'], ['Em']]),
      sec('Verse 2', [['Em'], ['G'], ['A'], ['C'], ['Em'], ['G'], ['B7'], ['Em'], ['G'], ['A'], ['C'], ['Em'], ['B7'], ['Em']]),
      sec('Chorus', [['Em'], ['G'], ['A'], ['C'], ['Em'], ['G'], ['B7'], ['Em'], ['G'], ['A'], ['C'], ['Em'], ['B7'], ['Em']]),
      sec('Outro', [['Em'], ['G'], ['A'], ['C'], ['Em'], ['G'], ['B7'], ['Em'], ['G'], ['A'], ['C'], ['Em'], ['B7'], ['Em']])
    ]
  },
  'a-little-bit-off': {
    bpm: 104,
    sections: [
      sec('Intro', [['Dm'], ['F'], ['C'], ['G'], ['Dm'], ['F'], ['C'], ['G']]),
      sec('Verse 1', [['Dm'], ['F'], ['C'], ['G']], { repeat: 4 }),
      sec('Pre-Chorus', [['Dm'], ['F'], ['C'], ['G'], ['Dm'], ['F'], ['C'], ['Dm']]),
      sec('Chorus 1', [['Dm'], ['F'], ['C'], ['G'], ['Dm'], ['F'], ['C'], ['Dm']]),
      sec('Verse 2', [['Dm'], ['F'], ['C'], ['G']], { repeat: 4 }),
      sec('Chorus 2', [['Dm'], ['F'], ['C'], ['G'], ['Dm'], ['F'], ['C'], ['Dm']]),
      sec('Bridge', [['Dm'], ['F'], ['C'], ['G'], ['Dm'], ['F'], ['C'], ['Dm']]),
      sec('Chorus 3', [['Dm'], ['F'], ['C'], ['G'], ['Dm'], ['F'], ['C'], ['Dm']], { repeat: 2 }),
      sec('Outro', [['Dm'], ['F'], ['C'], ['G'], ['Dm'], ['F'], ['C']])
    ]
  },
  'take-a-look-around': {
    bpm: 101,
    sections: [
      sec('Intro', [['D#5'], ['D#5'], ['D#5'], ['D#5'], ['D#5'], ['F#5'], ['B5'], ['C#5']]),
      sec('Riff', [['D#5'], ['F#5'], ['B5'], ['C#5']], { repeat: 4 }),
      sec('Verse 1', [['D#5'], ['F#5'], ['B5'], ['C#5']], { repeat: 4 }),
      sec('Chorus 1', [['D#5'], ['F#5'], ['G#5'], ['D#5'], ['C#5'], ['D5']], { repeat: 2 }),
      sec('Verse 2', [['D#5'], ['F#5'], ['B5'], ['C#5']], { repeat: 4 }),
      sec('Post-Chorus', [['D#5'], ['F#5'], ['B5'], ['C#5']], { repeat: 4 }),
      sec('Chorus 2', [['D#5'], ['F#5'], ['G#5'], ['D#5'], ['C#5'], ['D5']], { repeat: 2 }),
      sec('Instrumental', [['D#5'], ['F#5'], ['G#5'], ['D#5'], ['C#5'], ['D5']], { repeat: 4 }),
      sec('Bridge', [['D#5'], ['F#5'], ['B5'], ['C#5']], { repeat: 2 }),
      sec('Chorus 3', [['D#5'], ['F#5'], ['G#5'], ['D#5'], ['C#5'], ['D5']], { repeat: 2 }),
      sec('Outro', [['D#5'], ['F#5'], ['B5'], ['C#5']], { repeat: 2 })
    ]
  },
  're-arranged': {
    bpm: 104,
    sections: [
      sec('Intro', [['C#5'], ['B5'], ['A#5'], ['F#5']], { repeat: 4 }),
      sec('Verse 1', [['C#5'], ['B5'], ['A#5'], ['F#5']], { repeat: 4 }),
      sec('Pre-Chorus', [['C#5'], ['B5'], ['A#5'], ['F#5']], { repeat: 2 }),
      sec('Chorus 1', [['C#5'], ['B5'], ['D#5'], ['F#5'], ['E5'], ['F#5'], ['C#5'], ['B5'], ['A#5'], ['F#5']]),
      sec('Verse 2', [['C#5'], ['B5'], ['A#5'], ['F#5']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['C#5'], ['B5'], ['A#5'], ['F#5']], { repeat: 2 }),
      sec('Chorus 2', [['C#5'], ['B5'], ['D#5'], ['F#5'], ['E5'], ['F#5'], ['C#5'], ['B5'], ['A#5'], ['F#5']]),
      sec('Bridge', [['C#5'], ['B5'], ['D#5'], ['C#5'], ['B5'], ['D#5'], ['C#5'], ['B5'], ['D#5'], ['C#5'], ['B5'], ['D#5']]),
      sec('Outro', [['C#5'], ['B5'], ['A#5'], ['F#5']], { repeat: 4 })
    ]
  },
  'my-way-limp-bizkit': {
    bpm: 97,
    note: 'Original uses low C# tuning. This chart is written in standard tuning.',
    sections: [
      sec('Intro', [['C#5'], ['A5'], ['E5'], ['C#5'], ['A5'], ['E5'], ['C#5'], ['A5'], ['E5'], ['C#5'], ['A5'], ['E5']]),
      sec('Verse 1', [['C#5'], ['A5'], ['E5'], ['C#5']], { repeat: 4 }),
      sec('Chorus 1', [['C#5'], ['E5'], ['C#5'], ['E5']], { repeat: 4 }),
      sec('Verse 2', [['C#5'], ['A5'], ['E5'], ['C#5']], { repeat: 4 }),
      sec('Chorus 2', [['C#5'], ['E5'], ['C#5'], ['E5']], { repeat: 4 }),
      sec('Breakdown', [['C#5'], ['A5'], ['C#5'], ['A5'], ['C#5'], ['A5'], ['C#5'], ['A5']]),
      sec('Chorus 3', [['C#5'], ['E5'], ['C#5'], ['E5']], { repeat: 4 }),
      sec('Outro', [['C#5'], ['C#5'], ['C#5'], ['C#5']])
    ]
  },
  'buddy-holly': {
    bpm: 122,
    sections: [
      sec('Intro', [['F5'], ['F5'], ['Eb5'], ['Ab5'], ['Ab5'], ['F5'], ['F5'], ['Eb5'], ['Ab5'], ['Ab5']]),
      sec('Verse 1', [['F5'], ['F5'], ['Eb5'], ['Ab5'], ['Ab5'], ['F5'], ['F5'], ['Eb5'], ['Ab5'], ['Ab5']]),
      sec('Pre-Chorus 1', [['Db5'], ['C5'], ['F5'], ['Db5'], ['C5'], ['F5'], ['Db5'], ['Db5']]),
      sec('Chorus 1', [['Ab5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5'], ['F5'], ['Db5'], ['Eb5'], ['Ab5'], ['Ab5'], ['Db5'], ['Eb5'], ['Ab5']]),
      sec('Verse 2', [['F5'], ['F5'], ['Eb5'], ['Ab5'], ['Ab5'], ['F5'], ['F5'], ['Eb5'], ['Ab5'], ['Ab5']]),
      sec('Pre-Chorus 2', [['Db5'], ['C5'], ['F5'], ['Db5'], ['C5'], ['F5'], ['Db5'], ['Db5']]),
      sec('Chorus 2', [['Ab5'], ['Db5'], ['Eb5'], ['Ab5'], ['Db5'], ['Eb5'], ['F5'], ['Db5'], ['Eb5'], ['Ab5'], ['Ab5'], ['Db5'], ['Eb5'], ['Ab5']]),
      sec('Outro', [['F5'], ['F5'], ['Eb5'], ['Ab5'], ['Ab5'], ['F5'], ['F5'], ['Eb5'], ['Ab5'], ['Ab5']])
    ]
  },
  'the-red': {
    bpm: 140,
    sections: [
      sec('Intro', [['C#5'], ['E5'], ['C#5'], ['A5']], { repeat: 4 }),
      sec('Verse 1', [['C#5'], ['E5'], ['C#5'], ['A5']], { repeat: 4 }),
      sec('Chorus 1', [['C#5'], ['E5'], ['B5'], ['C#5'], ['E5'], ['B5'], ['G#5']]),
      sec('Seeing Red', [['C#5'], ['E5'], ['C#5'], ['A5']], { repeat: 4 }),
      sec('Verse 2', [['C#5'], ['E5'], ['C#5'], ['A5']], { repeat: 4 }),
      sec('Chorus 2', [['C#5'], ['E5'], ['B5'], ['C#5'], ['E5'], ['B5'], ['G#5']]),
      sec('Chorus 3', [['C#5'], ['E5'], ['B5'], ['C#5'], ['E5'], ['B5'], ['G#5']], { repeat: 2 }),
      sec('Outro', [['C#5'], ['E5'], ['C#5'], ['A5']], { repeat: 5 })
    ]
  },
  'send-the-pain-below': {
    bpm: 92,
    sections: [
      sec('Intro', [['B5'], ['B5'], ['B5'], ['B5'], ['B5'], ['B5'], ['E5'], ['B5']]),
      sec('Verse 1', [['B5'], ['B5'], ['B5'], ['B5']], { repeat: 4 }),
      sec('Chorus 1', [['B5'], ['G#5'], ['E5']], { repeat: 4 }),
      sec('Verse 2', [['B5'], ['B5'], ['B5'], ['B5']], { repeat: 4 }),
      sec('Chorus 2', [['B5'], ['G#5'], ['E5']], { repeat: 4 }),
      sec('Bridge', [['F#5'], ['B5'], ['F#5'], ['B5'], ['B5'], ['C#5'], ['E5'], ['B5']]),
      sec('Outro', [['B5'], ['C#5'], ['E5'], ['B5'], ['B5'], ['B5'], ['B5'], ['B5']])
    ]
  },
  'keep-away': {
    bpm: 99,
    sections: [
      sec('Intro', [['D5'], ['F5'], ['G5'], ['Ab5']], { repeat: 4 }),
      sec('Verse 1', [['D5'], ['F5'], ['G5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 1', [['D5'], ['C5'], ['A5'], ['Bb5'], ['D5'], ['C5'], ['A5'], ['Bb5']]),
      sec('Verse 2', [['D5'], ['F5'], ['G5'], ['Ab5']], { repeat: 4 }),
      sec('Chorus 2', [['D5'], ['C5'], ['A5'], ['Bb5'], ['D5'], ['C5'], ['A5'], ['Bb5']]),
      sec('Bridge', [['E5'], ['D5'], ['E5'], ['D5'], ['D5'], ['F5'], ['G5'], ['D5'], ['F5'], ['G5']]),
      sec('Outro', [['D5'], ['C5'], ['A5'], ['Bb5'], ['D5'], ['C5'], ['A5'], ['Bb5']])
    ]
  },
  'fall-into-sleep': {
    bpm: 74,
    sections: [
      sec('Intro', [['C5'], ['C5'], ['Bb5'], ['C5'], ['C5'], ['C5'], ['Bb5'], ['C5']]),
      sec('Verse 1', [['C5'], ['C5'], ['C5'], ['C5']], { repeat: 4 }),
      sec('Pre-Chorus', [['C5'], ['C5'], ['C5'], ['C5']]),
      sec('Chorus 1', [['C5'], ['Ab5'], ['Eb5'], ['Bb5'], ['C5'], ['Ab5'], ['Eb5'], ['Bb5']]),
      sec('Verse 2', [['C5'], ['C5'], ['C5'], ['C5']], { repeat: 4 }),
      sec('Chorus 2', [['C5'], ['Ab5'], ['Eb5'], ['Bb5'], ['C5'], ['Ab5'], ['Eb5'], ['Bb5']]),
      sec('Bridge', [['Ab5'], ['Bb5'], ['Ab5'], ['Bb5'], ['Ab5'], ['Bb5'], ['Ab5'], ['Bb5']]),
      sec('Outro', [['C5'], ['C5'], ['Bb5'], ['C5'], ['C5'], ['C5'], ['Bb5'], ['C5']])
    ]
  },
  'happy-mudvayne': {
    bpm: 100,
    sections: [
      sec('Intro', [['F5'], ['Ab5'], ['Eb5'], ['Db5'], ['C5'], ['F5'], ['Ab5'], ['Eb5'], ['Db5'], ['C5'], ['F5'], ['Ab5'], ['Eb5'], ['Db5'], ['C5']]),
      sec('Verse 1', [['F5'], ['F5'], ['Ab5'], ['Ab5'], ['Eb5'], ['Eb5'], ['Db5'], ['Db5'], ['F5'], ['F5'], ['Ab5'], ['Ab5'], ['Eb5'], ['Eb5'], ['Db5'], ['Db5']]),
      sec('Chorus 1', [['F5'], ['Ab5'], ['Eb5'], ['Db5'], ['C5']], { repeat: 3 }),
      sec('Verse 2', [['F5'], ['F5'], ['Ab5'], ['Ab5'], ['Eb5'], ['Eb5'], ['Db5'], ['Db5'], ['F5'], ['F5'], ['Ab5'], ['Ab5'], ['Eb5'], ['Eb5'], ['Db5'], ['Db5']]),
      sec('Chorus 2', [['F5'], ['Ab5'], ['Eb5'], ['Db5'], ['C5']], { repeat: 3 }),
      sec('Bridge', [['C5'], ['Db5'], ['C5'], ['Db5'], ['C5'], ['Db5'], ['C5'], ['Db5']]),
      sec('Outro', [['F5'], ['Ab5'], ['F5'], ['C5'], ['F5'], ['Ab5'], ['F5'], ['C5'], ['F5'], ['Ab5'], ['F5'], ['C5']])
    ]
  },
  'until-the-end': {
    bpm: 134,
    note: 'The recording uses Drop Bb tuning. This chart is a standard-tuning version with a capo on fret 1.',
    sections: [
      sec('Intro', [['Am'], ['Am'], ['Am'], ['Am'], ['Am'], ['Am'], ['Am'], ['Am']], { repeat: 2 }),
      sec('Verse 1', [['Am'], ['Em'], ['F'], ['G'], ['F'], ['Am'], ['Em'], ['F'], ['G'], ['F']], { repeat: 2 }),
      sec('Chorus 1', [['C'], ['G'], ['Am'], ['Em'], ['F'], ['G'], ['F'], ['C'], ['G'], ['Am'], ['Em'], ['F'], ['G']]),
      sec('Verse 2', [['Am'], ['Em'], ['F'], ['G'], ['F'], ['Am'], ['Em'], ['F'], ['G'], ['F']], { repeat: 2 }),
      sec('Chorus 2', [['C'], ['G'], ['Am'], ['Em'], ['F'], ['G'], ['F'], ['C'], ['G'], ['Am'], ['Em'], ['F'], ['G']]),
      sec('Bridge', [['Am'], ['Em'], ['F'], ['G'], ['Am'], ['Em'], ['F'], ['G']]),
      sec('Solo', [['Am'], ['Em'], ['F'], ['G']], { repeat: 4 }),
      sec('Chorus 3', [['C'], ['G'], ['Am'], ['Em'], ['F'], ['G'], ['F'], ['C'], ['G'], ['Am'], ['Em'], ['F'], ['G']]),
      sec('Outro', [['C'], ['G'], ['Am'], ['Em'], ['F'], ['G'], ['C']], { repeat: 2 })
    ]
  },
  'so-cold': {
    bpm: 77,
    sections: [
      sec('Intro', [['C5'], ['F5'], ['C5'], ['F5'], ['C5'], ['F5'], ['C5'], ['F5']]),
      sec('Intro 2', [['C5'], ['C5'], ['C5'], ['C5'], ['C5'], ['C5'], ['C5'], ['C5']]),
      sec('Verse 1', [['C5'], ['Eb5'], ['C5'], ['Eb5'], ['C5'], ['Eb5'], ['C5'], ['Eb5']]),
      sec('Chorus 1', [['Ab5'], ['C5'], ['Bb5'], ['Ab5'], ['C5'], ['Ab5'], ['Bb5'], ['G5'], ['Ab5'], ['C5'], ['Ab5'], ['Bb5']]),
      sec('Verse 2', [['C5'], ['Eb5'], ['C5'], ['Eb5'], ['C5'], ['Eb5'], ['C5'], ['Eb5']]),
      sec('Chorus 2', [['Ab5'], ['C5'], ['Bb5'], ['Ab5'], ['C5'], ['Ab5'], ['Bb5'], ['G5'], ['Ab5'], ['C5'], ['Ab5'], ['Bb5']]),
      sec('Solo', [['C5'], ['C5'], ['C5'], ['C5'], ['C5'], ['C5'], ['C5'], ['C5']]),
      sec('Chorus 3', [['Ab5'], ['C5'], ['Bb5'], ['Ab5'], ['C5'], ['Ab5'], ['Bb5'], ['G5'], ['Ab5'], ['C5'], ['Ab5'], ['Bb5']]),
      sec('Bridge', [['C5'], ['Eb5'], ['Ab5'], ['Bb5'], ['C5'], ['Eb5'], ['Ab5'], ['Bb5']]),
      sec('Outro', [['Ab5'], ['C5'], ['F5'], ['Ab5'], ['C5'], ['F5']])
    ]
  },
  'dude-looks-like-a-lady': {
    bpm: 126,
    sections: [
      sec('Intro', [['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D']]),
      sec('Chorus 1', [['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D']]),
      sec('Verse 1', [['A'], ['G'], ['A'], ['D'], ['Em'], ['G'], ['A'], ['A']], { repeat: 2 }),
      sec('Interlude', [['A'], ['G'], ['A'], ['D'], ['Em'], ['G'], ['A'], ['G']]),
      sec('Verse 2', [['A'], ['G'], ['A'], ['D'], ['Em'], ['G'], ['A'], ['A']], { repeat: 2 }),
      sec('Chorus 2', [['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D']]),
      sec('Verse 3', [['A'], ['G'], ['A'], ['D'], ['Em'], ['G'], ['A'], ['A']]),
      sec('Bridge', [['A'], ['G'], ['A'], ['F'], ['A'], ['G'], ['A'], ['F']]),
      sec('Solo', [['D5'], ['C5'], ['D5'], ['E5'], ['D5'], ['C5'], ['D5'], ['E5'], ['D5'], ['C5'], ['D5'], ['E5']]),
      sec('Bridge 2', [['E5'], ['D5'], ['E5'], ['D5'], ['E5'], ['D5'], ['E5'], ['E5']]),
      sec('Chorus 3', [['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D']]),
      sec('Outro', [['A'], ['G'], ['A'], ['D'], ['A'], ['G'], ['A'], ['D']])
    ]
  },
  'free-bird': {
    bpm: 66,
    sections: [
      sec('Intro', [['G'], ['D'], ['Em'], ['F'], ['C'], ['D'], ['G'], ['D']], { repeat: 2 }),
      sec('Verse 1', [['G'], ['D'], ['Em'], ['F'], ['C'], ['D'], ['G'], ['D']], { repeat: 4 }),
      sec('Chorus 1', [['F'], ['C'], ['D'], ['F'], ['C'], ['D'], ['F'], ['C'], ['D']]),
      sec('Interlude', [['G'], ['D'], ['Em'], ['F'], ['C'], ['D'], ['G'], ['D']]),
      sec('Verse 2', [['G'], ['D'], ['Em'], ['F'], ['C'], ['D'], ['G'], ['D']], { repeat: 4 }),
      sec('Chorus 2', [['F'], ['C'], ['D'], ['F'], ['C'], ['D'], ['F'], ['C'], ['D'], ['F'], ['C'], ['D']]),
      sec('Slow Outro', [['G'], ['Bb'], ['C'], ['G'], ['Bb'], ['C']], { repeat: 2 }),
      sec('Fast Solo', [['G'], ['Bb'], ['C']], { repeat: 8, bpm: 125 }),
      sec('Ending', [['G']])
    ]
  },
  'world-so-cold': {
    bpm: 70,
    sections: [
      sec('Intro', [['C5'], ['Ab5'], ['G5'], ['C5'], ['C5'], ['Ab5'], ['G5'], ['C5'], ['C5'], ['Ab5'], ['G5'], ['C5']]),
      sec('Verse 1', [['C5'], ['Db5'], ['C5'], ['Db5'], ['C5'], ['Db5'], ['C5'], ['Db5']]),
      sec('Pre-Chorus', [['Ab5'], ['C5'], ['F5'], ['Ab5'], ['C5'], ['F5']]),
      sec('Chorus 1', [['C5'], ['Bb5'], ['Ab5'], ['C5'], ['Bb5'], ['Ab5'], ['C5'], ['G5'], ['Bb5'], ['F5'], ['Ab5'], ['Bb5']]),
      sec('Verse 2', [['C5'], ['Db5'], ['C5'], ['Db5'], ['C5'], ['Db5'], ['C5'], ['Db5']]),
      sec('Pre-Chorus 2', [['Ab5'], ['C5'], ['F5'], ['Ab5'], ['C5'], ['F5']]),
      sec('Chorus 2', [['C5'], ['Bb5'], ['Ab5'], ['C5'], ['Bb5'], ['Ab5'], ['C5'], ['G5'], ['Bb5'], ['F5'], ['Ab5'], ['Bb5']]),
      sec('Bridge', [['F5'], ['C5'], ['F5'], ['C5'], ['Bb5'], ['F5'], ['C5'], ['Ab5'], ['C5'], ['Bb5']]),
      sec('Chorus 3', [['C5'], ['Bb5'], ['Ab5'], ['C5'], ['Bb5'], ['Ab5'], ['C5'], ['G5'], ['Bb5'], ['F5'], ['Ab5'], ['Bb5']]),
      sec('Outro', [['C5'], ['Ab5'], ['Bb5'], ['C5'], ['Ab5'], ['Bb5'], ['C5'], ['C5']])
    ]
  },
  'semi-charmed-life': {
    bpm: 90,
    sections: [
      sec('Intro', [['G'], ['D'], ['C'], ['G'], ['G'], ['D'], ['C'], ['G']]),
      sec('Verse 1', [['G'], ['D'], ['C'], ['G']], { repeat: 4 }),
      sec('Pre-Chorus', [['G'], ['D'], ['C'], ['G'], ['D'], ['C']]),
      sec('Chorus 1', [['G'], ['D'], ['C'], ['G']], { repeat: 4 }),
      sec('Verse 2', [['G'], ['D'], ['C'], ['G']], { repeat: 4 }),
      sec('Chorus 2', [['G'], ['D'], ['C'], ['G']], { repeat: 4 }),
      sec('Bridge', [['G'], ['D'], ['C'], ['G'], ['G'], ['D'], ['C'], ['G']]),
      sec('Chorus 3', [['G'], ['D'], ['C'], ['G']], { repeat: 4 }),
      sec('Outro', [['G'], ['D'], ['C'], ['G'], ['G'], ['D'], ['C'], ['G']])
    ]
  },
  'crown-of-thorns-mlb': {
    bpm: 70,
    sections: [
      sec('Intro', [['A'], ['G'], ['A'], ['G'], ['D'], ['A'], ['A'], ['G'], ['A'], ['G'], ['D'], ['A']]),
      sec('Verse 1', [['A'], ['G'], ['A'], ['G'], ['D'], ['A'], ['G']], { repeat: 4 }),
      sec('Chorus 1', [['A'], ['G'], ['D'], ['A'], ['G'], ['D'], ['Em'], ['C']], { repeat: 2 }),
      sec('Verse 2', [['A'], ['G'], ['A'], ['G'], ['D'], ['A'], ['G']], { repeat: 4 }),
      sec('Chorus 2', [['A'], ['G'], ['D'], ['A'], ['G'], ['D'], ['Em'], ['C']], { repeat: 2 }),
      sec('Solo', [['A'], ['G'], ['A'], ['G'], ['D'], ['A'], ['G']], { repeat: 2 }),
      sec('Outro', [['A'], ['G'], ['D'], ['A'], ['G'], ['D'], ['Em'], ['C']])
    ]
  },
  'scream-chris-cornell': {
    bpm: 104,
    sections: [
      sec('Intro', [['F#5'], ['D5'], ['A5'], ['E5']], { repeat: 4 }),
      sec('Verse 1', [['F#5'], ['D5'], ['A5'], ['E5']], { repeat: 4 }),
      sec('Chorus 1', [['F#5'], ['E5'], ['D5'], ['A5']], { repeat: 4 }),
      sec('Verse 2', [['F#5'], ['D5'], ['A5'], ['E5']], { repeat: 4 }),
      sec('Chorus 2', [['F#5'], ['E5'], ['D5'], ['A5']], { repeat: 4 }),
      sec('Bridge', [['F#5'], ['D5'], ['F#5'], ['E5'], ['D5'], ['A5'], ['E5'], ['E5']]),
      sec('Outro', [['F#5'], ['D5'], ['A5'], ['E5'], ['F#5'], ['D5'], ['A5'], ['E5']])
    ]
  },
  'second-chance': {
    bpm: 84,
    sections: [
      sec('Intro', [['Am'], ['C'], ['F'], ['F'], ['Am'], ['C'], ['F'], ['F']]),
      sec('Verse 1', [['Am'], ['C'], ['F'], ['F']], { repeat: 4 }),
      sec('Pre-Chorus 1', [['G'], ['Am'], ['F'], ['C'], ['G'], ['G'], ['Am'], ['D'], ['D']], { repeat: 2 }),
      sec('Chorus 1', [['Am'], ['C'], ['D'], ['F'], ['Am'], ['C'], ['D'], ['F']], { repeat: 2 }),
      sec('Verse 2', [['Am'], ['C'], ['F'], ['F']], { repeat: 4 }),
      sec('Pre-Chorus 2', [['G'], ['Am'], ['F'], ['C'], ['G'], ['G'], ['Am'], ['D'], ['D']], { repeat: 2 }),
      sec('Chorus 2', [['Am'], ['C'], ['D'], ['F'], ['Am'], ['C'], ['D'], ['F']], { repeat: 2 }),
      sec('Outro', [['Am'], ['C'], ['F'], ['F'], ['Am'], ['C'], ['F'], ['F']])
    ]
  },
  'no-more-tears': {
    bpm: 104,
    sections: [
      sec('Intro', [['C#5'], ['G5'], ['C#5'], ['G5'], ['C#5'], ['G5'], ['C#5'], ['G5'], ['C#5'], ['G5'], ['C#5'], ['G5'], ['C#5'], ['G5'], ['C#5'], ['G5']]),
      sec('Verse 1', [['C#m'], ['B'], ['F#m'], ['A']], { repeat: 4 }),
      sec('Chorus 1', [['C#m'], ['B'], ['F#m'], ['A']], { repeat: 4 }),
      sec('Verse 2', [['C#m'], ['B'], ['F#m'], ['A']], { repeat: 4 }),
      sec('Chorus 2', [['C#m'], ['B'], ['F#m'], ['A']], { repeat: 4 }),
      sec('Bridge', [['C#m'], ['B'], ['F#m'], ['A'], ['E'], ['F#m'], ['C#m'], ['B']], { repeat: 2 }),
      sec('Solo', [['C#m'], ['B'], ['F#m'], ['A'], ['E'], ['F#m'], ['C#m'], ['B']], { repeat: 2 }),
      sec('Chorus 3', [['C#m'], ['B'], ['F#m'], ['A']], { repeat: 4 }),
      sec('Outro', [['C#m'], ['B'], ['F#m'], ['A']], { repeat: 4 })
    ]
  },
  // v396: two real chord-only songs for the early Beginner Path steps.
  // Both use the standard 11-section chart and only chords already in the library.
  'eleanor-rigby': {
    bpm: 90,
    note: 'Standard tuning, no capo. Chords only: Em and C. The original has no separate pre-chorus or guitar solo; the repeated C and Em refrain and string break fill those standard chart sections.',
    sections: [
      sec('Intro', [['C'], ['C'], ['Em'], ['Em']], { repeat: 2 }),
      sec('Verse 1', [['Em'], ['Em'], ['Em'], ['C'], ['C'], ['Em']], { repeat: 2 }),
      sec('Pre-Chorus 1', [['C'], ['C'], ['Em'], ['Em']], { repeat: 2 }),
      sec('Chorus 1', [['Em'], ['C'], ['Em']], { repeat: 2 }),
      sec('Verse 2', [['Em'], ['Em'], ['Em'], ['C'], ['C'], ['Em']], { repeat: 2 }),
      sec('Pre-Chorus 2', [['C'], ['C'], ['Em'], ['Em']], { repeat: 2 }),
      sec('Chorus 2', [['Em'], ['C'], ['Em']], { repeat: 2 }),
      sec('Bridge', [['C'], ['C'], ['Em'], ['Em']], { repeat: 2 }),
      sec('Solo', [['Em'], ['C'], ['Em']], { repeat: 2 }),
      sec('Chorus 3', [['Em'], ['C'], ['Em']], { repeat: 2 }),
      sec('Outro', [['C'], ['C'], ['Em'], ['Em']], { repeat: 2 })
    ]
  },
  'bellyache': {
    bpm: 100,
    note: 'Standard tuning, no capo. Chords only: C, Am and Em. The recording adds passing bass notes and a brief C chord with an added seventh; this chart stays on the three open shapes and repeats the C, Am and Em loop where the song holds the pattern.',
    sections: [
      sec('Intro', [['C'], ['Am'], ['Em'], ['Em']], { repeat: 2 }),
      sec('Verse 1', [['C'], ['Am'], ['Em'], ['C'], ['Am'], ['Em']], { repeat: 2 }),
      sec('Pre-Chorus 1', [['C'], ['Am'], ['Em'], ['Em'], ['C'], ['Am'], ['Em'], ['Em']]),
      sec('Chorus 1', [['C'], ['Am'], ['Em'], ['C'], ['Am'], ['Em']]),
      sec('Verse 2', [['C'], ['Am'], ['Em'], ['C'], ['Am'], ['Em']], { repeat: 2 }),
      sec('Pre-Chorus 2', [['C'], ['Am'], ['Em'], ['Em'], ['C'], ['Am'], ['Em'], ['Em']]),
      sec('Chorus 2', [['C'], ['Am'], ['Em'], ['C'], ['Am'], ['Em']]),
      sec('Bridge', [['C'], ['Am'], ['Em'], ['C'], ['Am'], ['Em']], { repeat: 2 }),
      sec('Solo', [['C'], ['Am'], ['Em'], ['C'], ['Am'], ['Em']], { repeat: 2 }),
      sec('Chorus 3', [['C'], ['Am'], ['Em'], ['C'], ['Am'], ['Em']]),
      sec('Outro', [['C'], ['Am'], ['Em'], ['Em']], { repeat: 2 })
    ]
  }
};

Object.assign(FULL_CHARTS, COMING_SOON_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION2_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION3_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION4_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION5_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION6_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION7_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION8_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION9_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION10_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION11_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION12_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION13_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION14_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION15_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION16_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION17_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION18_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION19_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION20_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION21_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION22_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION23_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION24_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION25_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION26_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION27_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION28_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION29_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION30_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION31_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION32_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION33_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION34_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION35_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION36_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION37_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION38_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION39_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION40_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION41_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION42_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION43_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION44_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION45_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION46_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION47_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION48_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION49_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION50_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION51_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION52_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION53_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION54_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION55_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION56_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION57_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION58_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION59_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION60_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION61_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION62_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION63_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION64_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION65_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION66_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION67_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION68_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION69_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION70_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION71_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION72_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION73_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION74_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION75_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION76_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION77_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION78_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION79_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION80_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION81_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION82_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION83_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION84_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION85_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION86_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION87_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION88_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION89_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION90_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION91_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION92_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION93_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION94_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION95_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION96_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION97_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION98_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION99_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION100_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION101_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION102_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION103_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION104_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION105_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION106_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION107_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION108_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION109_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION110_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION111_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION112_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION113_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION114_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION115_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION116_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION117_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION118_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION119_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION120_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION121_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION122_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION123_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION124_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION125_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION126_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION127_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION128_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION129_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION130_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION131_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION132_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION133_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION134_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION135_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION136_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION137_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION138_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION139_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION140_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION141_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION142_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION143_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION144_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION191_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION200_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION225_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION224_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION223_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION222_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION221_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION220_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION219_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION218_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION217_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION216_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION215_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION214_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION213_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION212_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION211_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION210_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION209_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION208_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION207_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION206_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION205_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION204_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION203_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION202_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION201_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION199_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION198_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION197_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION196_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION195_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION194_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION193_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION192_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION190_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION189_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION188_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION187_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION186_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION185_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION184_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION183_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION182_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION181_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION180_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION179_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION178_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION177_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION176_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION175_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION174_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION173_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION172_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION171_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION170_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION169_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION168_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION167_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION166_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION165_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION164_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION163_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION162_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION161_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION160_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION159_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION158_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION157_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION156_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION155_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION154_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION153_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION152_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION151_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION150_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION149_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION148_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION147_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION146_CHARTS);
Object.assign(FULL_CHARTS, EXPANSION145_CHARTS);
Object.assign(FULL_CHARTS, SING_EXTRA_CHARTS);
