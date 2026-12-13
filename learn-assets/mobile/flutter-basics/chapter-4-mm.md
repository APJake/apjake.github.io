---
title: "Form Validation နဲ့ Screen တစ်ခုမှ Result ပြန်ယူမယ်"
---

User က စာရင်းထဲ `Tea bags` ဆိုတဲ့ order draft ကို ထည့်ချင်တယ်ဆိုပါစို့။ `Add draft` နှိပ်ရင် form screen ဖွင့်မယ်။ Name ရိုက်ပြီး Save နှိပ်တဲ့အခါ စာသားကို list screen ဆီ ပြန်ပို့မယ်။ ဒီ app မှာ **draft** က ကိုယ့်စက်က UI ပေါ် ခဏပေါ်နေမယ့် စမ်းသပ် data ပါ။ App process ပြန်စရင် draft ပြန်ပျောက်မယ်။

![Order List က form route ကို ဖွင့်တယ်။ Form valid ဖြစ်ရင် name ပြန်ပေးပြီး list ထဲ draft ထည့်တယ်။ Back နှိပ်ရင် null ပြန်လာတယ်။](form-result.png)

## Form က ဘာကို တာဝန်ယူမလဲ

`Form` က fields တွေကို စုပေးပါတယ်။ **Validation** က input ကို လက်ခံနိုင်မနိုင် စစ်တာပါ။ `TextFormField` ရဲ့ `validator` က valid ဖြစ်ရင် `null`၊ မဖြစ်ရင် field အောက်မှာ ပြမယ့် စာသား ပြန်ပေးတယ်။ `GlobalKey<FormState>` ကို State ထဲတစ်ခါ ဖန်တီးထားလို့ Save callback က `validate()` ကို ခေါ်နိုင်ပါတယ်။

`lib/order_form_screen.dart` ကို ဖန်တီးပါ။

```dart
import 'package:flutter/material.dart';

class OrderFormScreen extends StatefulWidget {
  const OrderFormScreen({super.key});

  @override
  State<OrderFormScreen> createState() => _OrderFormScreenState();
}

class _OrderFormScreenState extends State<OrderFormScreen> {
  final _formKey = GlobalKey<FormState>();
  final _name = TextEditingController();

  void _save() {
    if (_formKey.currentState?.validate() != true) return;
    Navigator.of(context).pop(_name.text.trim());
  }

  @override
  void dispose() {
    _name.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('New order draft')),
      body: SafeArea(
        child: Form(
          key: _formKey,
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              TextFormField(
                controller: _name,
                decoration: const InputDecoration(labelText: 'Order name'),
                validator: (value) {
                  if (value == null || value.trim().isEmpty) {
                    return 'Enter an order name';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 16),
              FilledButton(onPressed: _save, child: const Text('Save')),
            ],
          ),
        ),
      ),
    );
  }
}
```

`TextEditingController` က field ထဲက စာကို ဖတ်ဖို့နဲ့ programmatically ပြောင်းဖို့ သုံးနိုင်ပါတယ်။ Screen ဖယ်လိုက်ချိန် `dispose()` မှာ controller ကိုလည်း ရှင်းပေးပါတယ်။ `trim()` က အစနဲ့ အဆုံးက spaces ကို ဖြုတ်တယ်။ Space တွေချည်း ရိုက်ထားရင် validation fail မယ်။ Form က order တစ်ခုလုံး မဆောက်ဘဲ အတည်ပြုပြီးသား name ကို list screen ဆီ ပြန်ပေးပါတယ်။

## List screen မှာ draft ထည့်မယ်

`lib/order_list_screen.dart` ထိပ်က imports ထဲ `import 'order_form_screen.dart';` ထည့်ပါ။ `_OrderListScreenState` ထဲမှာ `_orders` declaration အောက်ကနေ အောက်ပါ field နဲ့ method ကို ထည့်ပါ။

```dart
  int _nextDraftId = 1;

  Future<void> _addDraft() async {
    final name = await Navigator.of(context).push<String>(
      MaterialPageRoute<String>(builder: (_) => const OrderFormScreen()),
    );
    if (!mounted || name == null) return;

    setState(() {
      _orders.insert(
        0,
        Order(id: 'DRAFT-${_nextDraftId++}', title: name, status: 'Draft'),
      );
      _showDeliveredOnly = false;
    });
  }
```

အဲဒီ file ရဲ့ `Scaffold` ထဲ `appBar` နဲ့ `body` ကြားမှာ ဒီ field ထည့်ပါ။

```dart
      floatingActionButton: FloatingActionButton.extended(
        onPressed: _addDraft,
        label: const Text('Add draft'),
        icon: const Icon(Icons.add),
      ),
```

`push<String>()` ရဲ့ result က နောက်မှ ပြန်ရလို့ `Future<String?>` ဖြစ်ပါတယ်။ `await` က result ရတဲ့အထိ ဒီ function ရဲ့ နောက်အပိုင်းကို စောင့်စေတယ်။ User က Back နှိပ်ရင် result က `null` ဖြစ်လို့ draft မထည့်ပါဘူး။ `mounted` က ဒီ State က widget tree ထဲမှာ ရှိနေသေးလား ပြောပါတယ်။ `await` ကနေ ပြန်ရောက်ချိန် screen ပိတ်သွားနိုင်လို့ `setState()` မခေါ်ခင် စစ်ထားတယ်။ Draft အသစ်က `Delivered` မဟုတ်သေးလို့ filter ကို ပိတ်ပြီး အသစ်ထည့်တာ တန်းမြင်အောင် ပြထားပါတယ်။

**မျှော်လင့်ရမယ့် ရလဒ်။** `Add draft` ဖွင့်ပြီး အလွတ် Save နှိပ်ရင် `Enter an order name` ပေါ်မယ်။ `Tea bags` ထည့်ပြီး Save လုပ်ရင် `DRAFT-1 · Draft` ကို list ရဲ့ အပေါ်ဆုံးမှာ မြင်ရမယ်။ Form ဖွင့်ပြီး Back ပြန်ရင် item မတိုးရပါဘူး။

**စမ်းကြည့်ပါ။** `setState()` မပါဘဲ `_orders.insert()` လုပ်ရင် ဘာဖြစ်နိုင်လဲ။ List object ထဲက data က ပြောင်းနိုင်ပေမယ့် Flutter ကို ဒီ widget ပြန်ဆောက်ဖို့ မပြောရသေးတာကြောင့် row အသစ် ချက်ချင်း မပေါ်နိုင်ပါဘူး။

[Form validation](https://docs.flutter.dev/cookbook/forms/validation) · [Return data from a screen](https://docs.flutter.dev/cookbook/navigation/returning-data)
