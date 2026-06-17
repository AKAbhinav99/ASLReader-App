import * as fp from 'fingerpose';

// Define the ASL letters we are supporting as a proof of concept

// Letter A
const letterA = new fp.GestureDescription('A');
letterA.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterA.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);
letterA.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 0.9);
letterA.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 0.9);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterA.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Letter B
const letterB = new fp.GestureDescription('B');
letterB.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
letterB.addCurl(fp.Finger.Thumb, fp.FingerCurl.FullCurl, 1.0);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterB.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
    letterB.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
}

// Letter C
const letterC = new fp.GestureDescription('C');
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterC.addCurl(finger, fp.FingerCurl.HalfCurl, 1.0);
}

// Letter I
const letterI = new fp.GestureDescription('I');
letterI.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
letterI.addDirection(fp.Finger.Pinky, fp.FingerDirection.VerticalUp, 1.0);
for(let finger of [fp.Finger.Thumb, fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
    letterI.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
    letterI.addCurl(finger, fp.FingerCurl.HalfCurl, 0.9);
}

// Letter L
const letterL = new fp.GestureDescription('L');
letterL.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterL.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterL.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
letterL.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalLeft, 1.0);
letterL.addDirection(fp.Finger.Thumb, fp.FingerDirection.HorizontalRight, 1.0);
for(let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterL.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Letter V
const letterV = new fp.GestureDescription('V');
letterV.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
letterV.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Thumb, fp.Finger.Ring, fp.Finger.Pinky]) {
    letterV.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

// Letter Y
const letterY = new fp.GestureDescription('Y');
letterY.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
letterY.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for(let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
    letterY.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

export const aslGestures = [
    letterA, letterB, letterC, letterI, letterL, letterV, letterY,
    fp.Gestures.ThumbsUpGesture
];
