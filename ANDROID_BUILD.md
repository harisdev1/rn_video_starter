# Android build – Java 17 required

React Native / Expo Android build ko **JDK 17** chahiye. Android Studio ka bundled JBR (jbr) kabhi Java 21 hota hai, isliye build fail ho sakta hai.

## Fix: JDK 17 install karein

### Option 1: Winget (sabse aasaan)

PowerShell mein run karein:

```powershell
winget install EclipseAdoptium.Temurin.17.JDK
```

Install ke baad path aisa hota hai:  
`C:\Program Files\Eclipse Adoptium\jdk-17.x.x`  
(version number alag ho sakta hai, e.g. 17.0.13)

### Option 2: Manual download

- https://adoptium.net/temurin/releases/?os=windows&arch=x64&package=jdk&version=17  
- MSI download karke install karein.

---

## Path set karein

**1.** Install ke baad JDK 17 ka folder confirm karein, e.g.:

```powershell
dir "C:\Program Files\Eclipse Adoptium\"
```

**2.** `android/gradle.properties` open karein aur ye line **update** karein (jbr wali hata ke JDK 17 wali lagayein):

```properties
# JDK 17 path (Eclipse Adoptium install ke baad)
org.gradle.java.home=C:/Program Files/Eclipse Adoptium/jdk-17.0.13
```

Apne version ke hisaab se path change karein (e.g. `jdk-17.0.14`).

**3.** Build chalaayein:

```powershell
npm run run:android
```

---

## Agar JAVA_HOME use karna ho

Agar aap system / script mein `JAVA_HOME` set karte hain, to JDK 17 wahi pe point karein, phir bina `org.gradle.java.home` ke bhi build chal sakta hai:

```powershell
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.0.13"
npm run run:android
```
