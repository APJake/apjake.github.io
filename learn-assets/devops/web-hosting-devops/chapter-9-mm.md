---
title: "Security၊ Backup နဲ့ Monitoring"
---

Delivery API ကို တင်ပြီး နောက်နေ့မှာ service down တယ်ဆိုပါစို့။ သိနိုင်ဖို့ alert၊ ရှာနိုင်ဖို့ logs၊ data ပျက်ရင် ပြန်ယူဖို့ backup လိုပါတယ်။ VPS သုံးတဲ့အခါ ဒီအပိုင်းတွေကို ကိုယ်စီမံရပါတယ်။

![VPS ထဲက database နဲ့ uploads ကို VPS အပြင်မှာ backup သိမ်းပြီး test environment ထဲ restore လုပ်ကာ data ပြန်ဖတ်နိုင်လား စစ်တယ်။](backup-restore.png)

## Security နဲ့ Secrets

- **Least privilege** ဆိုတာ အလုပ်လုပ်ဖို့ လိုသလောက်ပဲ access ပေးတာပါ။ App ကို root နဲ့ run တာရှောင်ပြီး admin access နဲ့ app access ကို ခွဲပါ။ DB ကို private network သို့မဟုတ် loopback မှာ ထားပါ။
- SSH key နဲ့ non-root login အဆင်ပြေတာ စစ်ပြီးမှ root/password login ကို ပိတ်ဖို့ စီစဉ်ပါ။ SSH config ပြောင်းရင် `sudo sshd -t` နဲ့ စစ်ပြီး ဒုတိယ SSH session နဲ့ ပြန်ဝင်စမ်းပါ။ OS နဲ့ app dependencies ကို update လုပ်ပြီး လိုအပ်တဲ့ reboot အချိန်ကို စီစဉ်ပါ။
- **Secret** ဆိုတာ DB password၊ signing key၊ private API token လို ပေါက်ကြားရင် တခြားသူ သုံးနိုင်တဲ့ value ပါ။ Production မှာ secret manager သို့မဟုတ် service အတွက် access ကန့်သတ်ထားတဲ့ credential file သုံးပါ။ App binary သို့မဟုတ် web build ထဲ ထည့်ထားတဲ့ value ကို user ထုတ်ကြည့်နိုင်ပါတယ်။
- API မှာ login token စစ်ပြီး user က ကိုယ့် order ကိုပဲ မြင်ခွင့်ရကြောင်း **authorization** စစ်ပါ။ HTTPS က connection ကို ကာကွယ်ပေးတယ်။ API endpoint ရဲ့ access ကို app code က သတ်မှတ်ပါတယ်။ Access log မှာ password၊ token၊ sensitive query string တွေ မကျန်အောင် စစ်ပါ။

## Backup နဲ့ Restore

| သိမ်းမယ့်အရာ | ဘယ်လိုပြန်ထူထောင်မလဲ |
| --- | --- |
| Database | PostgreSQL ဆို `pg_dump` လို DB backup tool သုံးပြီး သီးသန့် test database ထဲ restore စမ်းပါ |
| User uploads | သီးခြား storage ထဲ copy ထားပြီး sample files ပြန်ယူနိုင်ကြောင်း စစ်ပါ |
| Config / deployment | Caddyfile၊ service unit၊ release version နဲ့ secret ဘယ်မှာယူရမလဲဆိုတာ မှတ်ထားပါ |

Backup ကို VPS ပြင်ပမှာ encrypt လုပ်ပြီး ထားပါ။ **Snapshot** က disk သို့မဟုတ် VM ရဲ့ တစ်ချိန်တည်းအခြေအနေကို သိမ်းတာပါ။ Restore စမ်းတဲ့အခါ test database သီးသန့်ထဲ ပြန်ထည့်ပြီး sample order နဲ့ upload file တွေ ဖတ်လို့ရလား စစ်ပါ။

**RPO (Recovery Point Objective)** က နောက်ဆုံး ဘယ်လောက်ကြာအတွင်းက data ဆုံးရှုံးမှုကို လက်ခံနိုင်လဲ ဆိုတဲ့ target ပါ။ ဥပမာ `09:00` က backup ကို `09:40` မှာ ဖြစ်တဲ့ incident အတွက် ပြန်သုံးရင် မိနစ် ၄၀ အတွင်း ဝင်လာတဲ့ order တွေ ဆုံးရှုံးနိုင်တယ်။ **RTO (Recovery Time Objective)** က service ကို ဘယ်လောက်မြန်မြန် ပြန်ပေးနိုင်ရမလဲ ဆိုတဲ့ target ပါ။ `09:40` မှာ service ပျက်ပြီး `10:10` မှာ ပြန်တက်ရင် recovery ကြာချိန် မိနစ် ၃၀ ပါ။

## Monitoring လုပ်မယ်

**Logs** က request သို့မဟုတ် error တစ်ခုချင်းစီရဲ့ မှတ်တမ်းပါ။ **Metrics** က error rate၊ response အချိန်၊ CPU၊ memory နဲ့ disk usage လို တိုင်းတာလို့ရတဲ့ ကိန်းဂဏန်းတွေပါ။ **Alert** က တိုင်းတာထားတဲ့ တန်ဖိုး သတ်မှတ်ချက်ကျော်ရင် အသိပေးတာပါ။ Public HTTPS endpoint ကို အပြင်ကနေ စစ်ပြီး service down၊ `5xx` များလာတာ၊ disk ပြည့်ခါနီးတာနဲ့ certificate သက်တမ်းကုန်ခါနီးတာကို alert လုပ်ထားပါ။

```bash
sudo journalctl -u caddy -n 50 --no-pager
sudo journalctl -u delivery-api -n 50 --no-pager
df -h
free -h
```

**Alert ဝင်တာနဲ့ ဘာကို အရင်ကြည့်မလဲ။** ဥပမာ uptime monitor က `502` တွေ့ရင် Caddy logs မှာ `connection refused` လို upstream error ရှိလား ကြည့်ပါ။ ပြီးမှ အချိန်တူ `delivery-api` logs ထဲ API process ဘာကြောင့် ရပ်သွားလဲ ရှာပါ။ `df -h` က disk ပြည့်နေလား၊ `free -h` က memory အခြေအနေကို ကြည့်ဖို့ပါ။

[Ubuntu OpenSSH](https://ubuntu.com/server/docs/service-openssh/) · [PostgreSQL Backup and Restore](https://www.postgresql.org/docs/current/backup.html) · [Caddy Logging](https://caddyserver.com/docs/logging)
