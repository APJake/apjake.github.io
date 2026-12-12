---
title: "၂။ Components၊ Intent နဲ့ SystemLab App ဆောက်မယ်"
---

Home screen မှာ `Open details` နှိပ်လိုက်တဲ့အခါ lab မှာ `DetailsActivity` ကို တိတိကျကျ ဖွင့်ချင်ပါတယ်။ Details ရောက်ရင် note စာသားတစ်ကြောင်းကို share လုပ်နိုင်မယ့် apps တွေ ပြချင်တယ်။ ဖွင့်မယ့် component ကို သိထားတဲ့ ပထမဖြစ်ရပ်နဲ့ လုပ်စေချင်တဲ့ action ကိုပဲ သိထားတဲ့ ဒုတိယဖြစ်ရပ်အတွက် Intent ပုံစံ နှစ်မျိုး သုံးပါမယ်။

## Project နဲ့ Manifest ပြင်ပါ

Android Studio မှာ `New Project` → `Empty Views Activity` ရွေးပါ။ Name ကို `SystemLab`၊ Package name ကို `com.example.systemlab`၊ Language ကို `Kotlin`၊ Minimum SDK ကို `API 30` ထားပါ။ Project sync အောင်ပြီးမှ ဖိုင်နှစ်ဖိုင် ပြောင်းပါမယ်။ `Empty Activity` အမည်တူ template တချို့က Compose နဲ့ စတတ်လို့ ဒီ lab အတွက် `Empty Views Activity` ကို ရွေးပါ။ View XML အဟောင်းက project ထဲ ကျန်နိုင်ပြီး Kotlin က programmatically views ဖန်တီးတာမို့ ဒီ lab မှာ သုံးစရာ မလိုပါဘူး။ [Create an Android project](https://developer.android.com/studio/projects/create-project)

`app/src/main/AndroidManifest.xml` ကို ဒီ lab manifest နဲ့ အစားထိုးပါ။ **Manifest** က app က ဖွင့်ပေးထားတဲ့ components၊ launcher entry နဲ့ permissions စတဲ့ metadata ကို Android ဆီ ကြေညာပေးပါတယ်။

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <application
        android:label="SystemLab"
        android:theme="@android:style/Theme.Material.Light.NoActionBar">
        <activity android:name=".DetailsActivity" android:exported="false" />
        <activity android:name=".MainActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

Launcher က app အပြင်ဘက်က component ဖြစ်လို့ `MainActivity` ကို `exported="true"` ထားတယ်။ `DetailsActivity` က app အတွင်းပဲ ဖွင့်မယ့် screen ဖြစ်လို့ `false` ထားပါတယ်။ `intent-filter` က component လက်ခံနိုင်တဲ့ action နဲ့ category ကို Android ဆီ ပြောပေးတယ်။ `android:exported` က အခြား apps က component ကို ဖွင့်လို့ရမရ သတ်မှတ်ပါတယ်။

## Kotlin file ထည့်ပါ

`app/src/main/java/com/example/systemlab/MainActivity.kt` ကို အောက်က code နဲ့ အစားထိုးပါ။ ဖိုင်တစ်ဖိုင်ထဲမှာ Activities နှစ်ခု ပါပါတယ်။ `viewColumn()` က System bars ထိတွေ့မနေအောင် insets ရသလောက် padding ထည့်ပေးပါတယ်။ App label တွေကို terminal output နဲ့ တိုက်ဖတ်ရလွယ်ဖို့ English ထားပါတယ်။

```kotlin
package com.example.systemlab

import android.app.Activity
import android.content.Intent
import android.os.Bundle
import android.os.Process
import android.util.Log
import android.view.WindowInsets
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import kotlin.math.roundToInt

private const val TAG = "SystemLab"
private const val DRAFT = "draft_count"
private const val DURABLE = "saved_count"
private const val PREFS = "lab_preferences"
private const val NOTE = "com.example.systemlab.NOTE"

abstract class LoggedActivity : Activity() {
    private val instance = Integer.toHexString(System.identityHashCode(this))

    private fun record(event: String) {
        Log.d(TAG, "${javaClass.simpleName} $event pid=${Process.myPid()} task=$taskId instance=$instance")
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        record("onCreate restored=${savedInstanceState != null}")
    }

    override fun onStart() {
        super.onStart()
        record("onStart")
    }

    override fun onResume() {
        super.onResume()
        record("onResume")
    }

    override fun onPause() {
        super.onPause()
        record("onPause")
    }

    override fun onStop() {
        super.onStop()
        record("onStop")
    }

    override fun onRestart() {
        super.onRestart()
        record("onRestart")
    }

    override fun onDestroy() {
        record("onDestroy")
        super.onDestroy()
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        record("onSaveInstanceState")
    }

    protected fun viewColumn(): LinearLayout = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        val gap = (16 * resources.displayMetrics.density).roundToInt()
        setOnApplyWindowInsetsListener { view, insets ->
            val bars = insets.getInsets(WindowInsets.Type.systemBars())
            view.setPadding(bars.left + gap, bars.top + gap, bars.right + gap, bars.bottom + gap)
            insets
        }
    }

    protected fun LinearLayout.label(value: String): TextView =
        TextView(this@LoggedActivity).apply {
            text = value
            textSize = 18f
            this@label.addView(this)
        }

    protected fun LinearLayout.button(title: String, action: () -> Unit) {
        addView(Button(this@LoggedActivity).apply {
            text = title
            setOnClickListener { action() }
        })
    }
}

class MainActivity : LoggedActivity() {
    private var draftCount = 0

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        draftCount = savedInstanceState?.getInt(DRAFT) ?: 0
        val prefs = getSharedPreferences(PREFS, MODE_PRIVATE)

        val column = viewColumn()
        column.label("Home")
        val counter = column.label("")
        fun updateLabel() {
            counter.text = "Draft: $draftCount · Saved: ${prefs.getInt(DURABLE, 0)}"
        }
        updateLabel()
        column.button("Add draft") {
            draftCount++
            updateLabel()
        }
        column.button("Save count locally") {
            prefs.edit().putInt(DURABLE, draftCount).apply()
            updateLabel()
        }
        column.button("Open details") {
            val intent = Intent(this, DetailsActivity::class.java)
            intent.putExtra(NOTE, "Sample delivery note")
            startActivity(intent)
        }
        setContentView(column)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        outState.putInt(DRAFT, draftCount)
        super.onSaveInstanceState(outState)
    }
}

class DetailsActivity : LoggedActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val note = intent.getStringExtra(NOTE) ?: "No note provided"
        val column = viewColumn()
        column.label("Details")
        column.label(note)
        column.button("Open another detail") {
            startActivity(Intent(this, DetailsActivity::class.java).putExtra(NOTE, "Second detail"))
        }
        column.button("Share note") {
            val share = Intent(Intent.ACTION_SEND).apply {
                type = "text/plain"
                putExtra(Intent.EXTRA_TEXT, note)
            }
            startActivity(Intent.createChooser(share, "Share note"))
        }
        column.button("Close details") { finish() }
        setContentView(column)
    }
}
```

`Intent(this, DetailsActivity::class.java)` က target class အတိအကျ ထည့်ထားတဲ့ **explicit intent** ပါ။ `putExtra()` နဲ့ `getStringExtra()` က message နဲ့အတူ string တစ်ခု ပို့/ဖတ်တာပါ။ `ACTION_SEND` က class name မသတ်မှတ်ထားတဲ့ **implicit intent** ဖြစ်ပါတယ်။ MIME type `text/plain` က ပို့မယ့် data အမျိုးအစား ပြောတယ်။ `createChooser()` က user ကို လက်ခံမယ့် app ရွေးခိုင်းပါတယ်။ Lab မှာ chooser ရောက်တာကို စစ်ပြီး Back ပြန်ထွက်ရုံနဲ့ လုံလောက်ပါတယ်။

## Components လေးမျိုးကို ဥပမာနဲ့ ခွဲပါ

| Component | Android က ဘာအတွက် သုံးသလဲ |
| --- | --- |
| Activity | `Home`၊ `Details` လို user သုံးမယ့် UI entry point |
| Service | UI မပါဘဲ လုပ်ငန်းတစ်ခု ဆောင်ရွက်ဖို့ component။ Long-running playback လို အလုပ်အတွက် foreground service သုံးနိုင်တယ် |
| BroadcastReceiver | Android သို့ app တစ်ခုက ပို့တဲ့ event ကို ခဏလက်ခံဖို့ component |
| ContentProvider | URI နဲ့ data access ပေးမယ့် component။ ဥပမာ app တချို့က file ကို share ဖို့ `FileProvider` သုံးတယ် |

Service က component ဖြစ်ပြီး background thread ကို အလိုအလျောက် ဖန်တီးပေးတာ မဟုတ်ပါဘူး။ Broadcast receiver မှာ အချိန်ကြာမယ့် အလုပ်ကို တန်းထည့်ရင် lifecycle မကိုက်နိုင်ပါဘူး။ ဒီ lab က UI lifecycle ကို ကြည့်ဖို့ Activities နှစ်ခုသာ သုံးပါတယ်။

Android Studio မှာ `Run` နှိပ်ပါ။ `Home` နဲ့ `Draft: 0 · Saved: 0` ပေါ်ပြီး `Open details` နှိပ်ရင် `Sample delivery note` မြင်ရမယ်။ Activity မတွေ့ဘူးဆို Gradle ရဲ့ `namespace`၊ `applicationId` နဲ့ Kotlin `package` က `com.example.systemlab` ဖြစ်လား၊ manifest မှာ Activities နှစ်ခု ပါလား စစ်ပါ။

**နားလည်မှုစစ်ဆေးချက်။** `DetailsActivity` ကို `exported="false"` ထားလည်း ဘာကြောင့် `Open details` အလုပ်လုပ်သလဲ။ **အဖြေ။** Caller နဲ့ target က app တစ်ခုတည်းထဲမှာ ရှိပြီး explicit intent က target class ကို အတိအကျ ညွှန်ထားလို့ပါ။

[Components overview](https://developer.android.com/guide/components/fundamentals) · [Intents and intent filters](https://developer.android.com/guide/components/intents-filters) · [Window insets](https://developer.android.com/develop/ui/views/layout/edge-to-edge)
